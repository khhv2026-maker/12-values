import fs from 'node:fs';
import path from 'node:path';
import { randomInt, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import type {
  DebateJudgement,
  DebateMessage,
  DebatePlayer,
  DebateRoom,
  DebateTeam
} from '../src/types';
import {
  DEBATE_SCENARIO_BANK,
  type DebateScenario,
  type DebateScenarioCategory
} from './debateScenarios';

export type DebateChannel = 'public' | 'team1' | 'team2';

interface RoomRow {
  id: string;
  code: string;
  scenario_id: string | null;
  scenario_category: string | null;
  title: string;
  situation: string;
  team1_stance: string;
  team2_stance: string;
  current_round: number;
  round_duration_seconds: number;
  round_started_at: number | null;
  is_running: number;
  judgement_json: string | null;
  created_at: number;
}

interface GeneratedScenarioRow {
  id: string;
  category: DebateScenarioCategory;
  title: string;
  situation: string;
  team1_stance: string;
  team2_stance: string;
  values_json: string;
  created_at: number;
}

interface MemberRow {
  room_id: string;
  player_id: string;
  name: string;
  team: DebateTeam;
  is_host: number;
  joined_at: number;
}

interface MessageRow {
  id: string;
  room_id: string;
  sender_id: string;
  sender_name: string;
  team: DebateTeam;
  channel: DebateChannel;
  text: string;
  timestamp_label: string;
  is_team_only: number;
  round: number;
  created_at: number;
}

export class DebateStoreError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function formatViTime(epochMs: number): string {
  try {
    return new Date(epochMs).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Ho_Chi_Minh'
    });
  } catch {
    return new Date(epochMs).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

export class DebateStore {
  private db: DatabaseSync;

  constructor(dbFilePath?: string) {
    const resolvedPath =
      dbFilePath || path.join(process.cwd(), '.data', 'debate.sqlite');

    if (resolvedPath !== ':memory:') {
      fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
    }

    this.db = new DatabaseSync(resolvedPath);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec('PRAGMA foreign_keys = ON;');
    this.initSchema();
  }

  private initSchema(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS debate_rooms (
        id TEXT PRIMARY KEY,
        code TEXT UNIQUE NOT NULL,
        scenario_id TEXT,
        scenario_category TEXT,
        title TEXT NOT NULL,
        situation TEXT NOT NULL,
        team1_stance TEXT NOT NULL,
        team2_stance TEXT NOT NULL,
        current_round INTEGER NOT NULL DEFAULT 1,
        round_duration_seconds INTEGER NOT NULL DEFAULT 180,
        round_started_at INTEGER,
        is_running INTEGER NOT NULL DEFAULT 1,
        judgement_json TEXT,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS debate_members (
        room_id TEXT NOT NULL,
        player_id TEXT NOT NULL,
        name TEXT NOT NULL,
        team TEXT NOT NULL CHECK(team IN ('team1', 'team2')),
        is_host INTEGER NOT NULL DEFAULT 0,
        joined_at INTEGER NOT NULL,
        PRIMARY KEY (room_id, player_id),
        FOREIGN KEY (room_id) REFERENCES debate_rooms(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS debate_messages (
        id TEXT PRIMARY KEY,
        room_id TEXT NOT NULL,
        sender_id TEXT NOT NULL,
        sender_name TEXT NOT NULL,
        team TEXT NOT NULL CHECK(team IN ('team1', 'team2')),
        channel TEXT NOT NULL CHECK(channel IN ('public', 'team1', 'team2')),
        text TEXT NOT NULL,
        timestamp_label TEXT NOT NULL,
        is_team_only INTEGER NOT NULL DEFAULT 0,
        round INTEGER NOT NULL DEFAULT 1,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (room_id) REFERENCES debate_rooms(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS debate_scenario_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        scenario_id TEXT NOT NULL,
        room_id TEXT NOT NULL,
        player_id TEXT NOT NULL,
        used_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS debate_generated_scenarios (
        id TEXT PRIMARY KEY,
        category TEXT NOT NULL,
        title TEXT NOT NULL,
        situation TEXT NOT NULL,
        team1_stance TEXT NOT NULL,
        team2_stance TEXT NOT NULL,
        values_json TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_debate_rooms_code
        ON debate_rooms(code);

      CREATE INDEX IF NOT EXISTS idx_debate_messages_room_channel_time
        ON debate_messages(room_id, channel, created_at);

      CREATE INDEX IF NOT EXISTS idx_scenario_history_player
        ON debate_scenario_history(player_id, used_at DESC);

      CREATE INDEX IF NOT EXISTS idx_scenario_history_global
        ON debate_scenario_history(used_at DESC);
    `);

    // Safe migration for pre-existing debate_rooms tables
    const roomCols = this.db
      .prepare('PRAGMA table_info(debate_rooms)')
      .all() as unknown as { name: string }[];
    const colNames = new Set(roomCols.map((c) => c.name));
    if (!colNames.has('scenario_id')) {
      this.db.exec('ALTER TABLE debate_rooms ADD COLUMN scenario_id TEXT;');
    }
    if (!colNames.has('scenario_category')) {
      this.db.exec('ALTER TABLE debate_rooms ADD COLUMN scenario_category TEXT;');
    }
  }

  public getAllScenarios(): DebateScenario[] {
    const generatedRows = this.db
      .prepare('SELECT * FROM debate_generated_scenarios ORDER BY created_at ASC')
      .all() as unknown as GeneratedScenarioRow[];

    const generated: DebateScenario[] = generatedRows.map((row) => {
      let values: string[] = [];
      try {
        values = JSON.parse(row.values_json);
      } catch {
        values = [];
      }
      return {
        id: row.id,
        category: row.category,
        title: row.title,
        situation: row.situation,
        team1Stance: row.team1_stance,
        team2Stance: row.team2_stance,
        values
      };
    });

    return [...DEBATE_SCENARIO_BANK, ...generated];
  }

  public saveGeneratedScenario(scenario: DebateScenario): void {
    this.db
      .prepare(
        `INSERT OR REPLACE INTO debate_generated_scenarios (
          id, category, title, situation, team1_stance, team2_stance, values_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        scenario.id,
        scenario.category,
        scenario.title,
        scenario.situation,
        scenario.team1Stance,
        scenario.team2Stance,
        JSON.stringify(scenario.values || []),
        Date.now()
      );
  }

  public getScenarioHistoryForPlayer(playerId: string): {
    scenarioId: string;
    roomId: string;
    usedAt: number;
  }[] {
    const rows = this.db
      .prepare(
        `SELECT scenario_id, room_id, used_at
         FROM debate_scenario_history
         WHERE player_id = ?
         ORDER BY used_at DESC, id DESC`
      )
      .all(playerId) as unknown as {
      scenario_id: string;
      room_id: string;
      used_at: number;
    }[];

    return rows.map((r) => ({
      scenarioId: r.scenario_id,
      roomId: r.room_id,
      usedAt: r.used_at
    }));
  }

  public pickNextScenarioForPlayer(playerId: string): {
    scenario: DebateScenario | null;
    bankExhausted: boolean;
    usedTitles: string[];
  } {
    const allScenarios = this.getAllScenarios();
    const playerHistory = this.getScenarioHistoryForPlayer(playerId);
    const playerUsedSet = new Set(playerHistory.map((h) => h.scenarioId));

    const recentGlobalRows = this.db
      .prepare(
        `SELECT scenario_id FROM debate_rooms
         WHERE scenario_id IS NOT NULL
         ORDER BY created_at DESC
         LIMIT 5`
      )
      .all() as unknown as { scenario_id: string }[];
    const recentGlobalSet = new Set(recentGlobalRows.map((r) => r.scenario_id));

    const unseenByPlayer = allScenarios.filter((s) => !playerUsedSet.has(s.id));
    if (unseenByPlayer.length === 0) {
      return {
        scenario: null,
        bankExhausted: true,
        usedTitles: allScenarios.map((s) => s.title)
      };
    }

    const preferredPool = unseenByPlayer.filter((s) => !recentGlobalSet.has(s.id));
    const pool = preferredPool.length > 0 ? preferredPool : unseenByPlayer;
    const chosen = pool[randomInt(0, pool.length)];

    return {
      scenario: chosen,
      bankExhausted: false,
      usedTitles: []
    };
  }

  public pickLeastRecentlyUsedScenario(playerId: string): DebateScenario {
    const allScenarios = this.getAllScenarios();
    const playerHistory = this.getScenarioHistoryForPlayer(playerId);
    const recentOrderedUnique: string[] = [];
    const seen = new Set<string>();
    for (const item of playerHistory) {
      if (!seen.has(item.scenarioId)) {
        seen.add(item.scenarioId);
        recentOrderedUnique.push(item.scenarioId);
      }
    }

    const recentGlobalRows = this.db
      .prepare(
        `SELECT scenario_id FROM debate_rooms
         WHERE scenario_id IS NOT NULL
         ORDER BY created_at DESC
         LIMIT 3`
      )
      .all() as unknown as { scenario_id: string }[];
    const recentGlobalSet = new Set(recentGlobalRows.map((r) => r.scenario_id));

    // Exclude the most recent few scenarios used by this player and globally
    const excludeCount = Math.min(Math.max(1, allScenarios.length - 3), 5);
    const excludedForPlayer = new Set(recentOrderedUnique.slice(0, excludeCount));

    let candidates = allScenarios.filter(
      (s) => !excludedForPlayer.has(s.id) && !recentGlobalSet.has(s.id)
    );
    if (candidates.length === 0) {
      candidates = allScenarios.filter((s) => !excludedForPlayer.has(s.id));
    }
    if (candidates.length === 0) {
      candidates = allScenarios;
    }

    return candidates[randomInt(0, candidates.length)];
  }

  private recordScenarioUsage(
    scenarioId: string | null | undefined,
    roomId: string,
    playerId: string,
    usedAt: number
  ): void {
    if (!scenarioId) return;
    const existing = this.db
      .prepare(
        'SELECT id FROM debate_scenario_history WHERE room_id = ? AND player_id = ? LIMIT 1'
      )
      .get(roomId, playerId);
    if (existing) return;

    this.db
      .prepare(
        `INSERT INTO debate_scenario_history (scenario_id, room_id, player_id, used_at)
         VALUES (?, ?, ?, ?)`
      )
      .run(scenarioId, roomId, playerId, usedAt);
  }

  private generateUniqueRoomCode(): string {
    for (let attempt = 0; attempt < 25; attempt++) {
      const candidate = 'VAL-' + Math.floor(1000 + Math.random() * 9000);
      const existing = this.db
        .prepare('SELECT id FROM debate_rooms WHERE code = ?')
        .get(candidate);
      if (!existing) {
        return candidate;
      }
    }
    return 'VAL-' + randomUUID().slice(0, 6).toUpperCase();
  }

  private syncAndComputeTimer(room: RoomRow): {
    currentRound: 1 | 2 | 3 | 4;
    isRunning: boolean;
    timeRemaining: number;
  } {
    let currentRound = room.current_round as 1 | 2 | 3 | 4;
    let isRunning = room.is_running === 1;
    let roundStartedAt = room.round_started_at;
    const durationSec = room.round_duration_seconds || 180;

    if (!isRunning || !roundStartedAt || currentRound >= 4) {
      return {
        currentRound,
        isRunning: false,
        timeRemaining: 0
      };
    }

    const now = Date.now();
    const elapsedSec = Math.floor((now - roundStartedAt) / 1000);
    if (elapsedSec >= durationSec) {
      const roundsPassed = Math.floor(elapsedSec / durationSec);
      const nextRoundNum = currentRound + roundsPassed;
      if (nextRoundNum > 3) {
        currentRound = 4;
        isRunning = false;
        roundStartedAt = null;
        this.db
          .prepare(
            'UPDATE debate_rooms SET current_round = 4, is_running = 0, round_started_at = NULL WHERE id = ?'
          )
          .run(room.id);
        return { currentRound: 4, isRunning: false, timeRemaining: 0 };
      } else {
        currentRound = nextRoundNum as 1 | 2 | 3;
        const remainderSec = elapsedSec % durationSec;
        roundStartedAt = now - remainderSec * 1000;
        this.db
          .prepare(
            'UPDATE debate_rooms SET current_round = ?, round_started_at = ? WHERE id = ?'
          )
          .run(currentRound, roundStartedAt, room.id);
        return {
          currentRound,
          isRunning: true,
          timeRemaining: Math.max(0, durationSec - remainderSec)
        };
      }
    }

    return {
      currentRound,
      isRunning: true,
      timeRemaining: Math.max(0, durationSec - elapsedSec)
    };
  }

  private mapMessageRow(row: MessageRow): DebateMessage {
    return {
      id: row.id,
      senderId: row.sender_id,
      senderName: row.sender_name,
      team: row.team,
      text: row.text,
      timestamp: row.timestamp_label,
      isTeamOnly: row.is_team_only === 1,
      round: row.round,
      channel: row.channel,
      createdAt: row.created_at
    };
  }

  public createRoom(params: {
    playerId: string;
    playerName: string;
    team?: DebateTeam;
    scenario?: DebateScenario;
    title?: string;
    situation?: string;
    team1Stance?: string;
    team2Stance?: string;
  }): DebateRoom {
    const playerId = params.playerId.trim();
    const playerName = params.playerName.trim() || 'Thành viên';
    if (!playerId) {
      throw new DebateStoreError(400, 'INVALID_PLAYER', 'Thiếu định danh người chơi.');
    }

    let resolvedScenario = params.scenario;
    if (!resolvedScenario && (!params.title || !params.situation)) {
      const picked = this.pickNextScenarioForPlayer(playerId);
      resolvedScenario =
        picked.scenario || this.pickLeastRecentlyUsedScenario(playerId);
    }

    const scenarioId = resolvedScenario?.id || `custom_${randomUUID().slice(0, 8)}`;
    const scenarioCategory = resolvedScenario?.category || 'Đạo đức & Lựa chọn cá nhân';
    const title = (params.title || resolvedScenario?.title || '').trim();
    const situation = (params.situation || resolvedScenario?.situation || '').trim();
    const team1Stance = (
      params.team1Stance ||
      resolvedScenario?.team1Stance ||
      'Bảo vệ quan điểm thứ nhất'
    ).trim();
    const team2Stance = (
      params.team2Stance ||
      resolvedScenario?.team2Stance ||
      'Bảo vệ quan điểm thứ hai'
    ).trim();

    if (!title || !situation) {
      throw new DebateStoreError(400, 'INVALID_ROOM', 'Thiếu thông tin tình huống tranh biện.');
    }

    const team: DebateTeam = params.team === 'team2' ? 'team2' : 'team1';
    const roomId = 'room_' + randomUUID();
    const code = this.generateUniqueRoomCode();
    const now = Date.now();

    this.db.exec('BEGIN');
    try {
      this.db
        .prepare(
          `INSERT INTO debate_rooms (
            id, code, scenario_id, scenario_category, title, situation, team1_stance, team2_stance,
            current_round, round_duration_seconds, round_started_at, is_running, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 180, ?, 1, ?)`
        )
        .run(
          roomId,
          code,
          scenarioId,
          scenarioCategory,
          title,
          situation,
          team1Stance,
          team2Stance,
          now,
          now
        );

      this.db
        .prepare(
          `INSERT INTO debate_members (room_id, player_id, name, team, is_host, joined_at)
           VALUES (?, ?, ?, ?, 1, ?)`
        )
        .run(roomId, playerId, playerName, team, now);

      this.recordScenarioUsage(scenarioId, roomId, playerId, now);

      this.db
        .prepare(
          `INSERT INTO debate_messages (
            id, room_id, sender_id, sender_name, team, channel, text,
            timestamp_label, is_team_only, round, created_at
          ) VALUES (?, ?, 'sys', 'Hệ thống', 'team1', 'public', ?, ?, 0, 1, ?)`
        )
        .run(
          'msg_' + randomUUID(),
          roomId,
          `Hiệp 1 bắt đầu — Chủ đề "${title}": Đội 1 bảo vệ lập trường "${team1Stance}"; Đội 2 bảo vệ lập trường "${team2Stance}". Hãy đưa ra luận điểm mở đầu.`,
          formatViTime(now),
          now
        );

      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }

    return this.getRoomSnapshotForPlayer(roomId, playerId);
  }

  public joinRoomByCode(params: {
    code: string;
    playerId: string;
    playerName: string;
    preferredTeam?: DebateTeam;
  }): { room: DebateRoom; newlyJoined: boolean } {
    const rawCode = params.code.trim().toUpperCase();
    const playerId = params.playerId.trim();
    const playerName = params.playerName.trim() || 'Thành viên';

    if (!rawCode) {
      throw new DebateStoreError(400, 'EMPTY_CODE', 'Vui lòng nhập mã phòng.');
    }
    if (!playerId) {
      throw new DebateStoreError(400, 'INVALID_PLAYER', 'Thiếu định danh người chơi.');
    }

    let roomRow = this.db
      .prepare('SELECT * FROM debate_rooms WHERE code = ?')
      .get(rawCode) as RoomRow | undefined;

    if (!roomRow && !rawCode.startsWith('VAL-')) {
      roomRow = this.db
        .prepare('SELECT * FROM debate_rooms WHERE code = ?')
        .get(`VAL-${rawCode}`) as RoomRow | undefined;
    }

    if (!roomRow) {
      throw new DebateStoreError(
        404,
        'ROOM_NOT_FOUND',
        `Không tìm thấy phòng với mã "${rawCode}". Vui lòng kiểm tra lại mã phòng.`
      );
    }

    const existingMember = this.db
      .prepare('SELECT * FROM debate_members WHERE room_id = ? AND player_id = ?')
      .get(roomRow.id, playerId) as MemberRow | undefined;

    const now = Date.now();
    let newlyJoined = false;

    if (existingMember) {
      const targetTeam =
        params.preferredTeam === 'team1' || params.preferredTeam === 'team2'
          ? params.preferredTeam
          : existingMember.team;

      this.db
        .prepare(
          'UPDATE debate_members SET name = ?, team = ? WHERE room_id = ? AND player_id = ?'
        )
        .run(playerName, targetTeam, roomRow.id, playerId);
    } else {
      const assignedTeam: DebateTeam =
        params.preferredTeam === 'team2' ? 'team2' : 'team1';

      this.db.exec('BEGIN');
      try {
        this.db
          .prepare(
            `INSERT INTO debate_members (room_id, player_id, name, team, is_host, joined_at)
             VALUES (?, ?, ?, ?, 0, ?)`
          )
          .run(roomRow.id, playerId, playerName, assignedTeam, now);

        const teamLabel = assignedTeam === 'team1' ? 'Đội 1' : 'Đội 2';
        this.db
          .prepare(
            `INSERT INTO debate_messages (
              id, room_id, sender_id, sender_name, team, channel, text,
              timestamp_label, is_team_only, round, created_at
            ) VALUES (?, ?, 'sys', 'Hệ thống', ?, 'public', ?, ?, 0, ?, ?)`
          )
          .run(
            'msg_' + randomUUID(),
            roomRow.id,
            assignedTeam,
            `${playerName} đã tham gia phòng vào ${teamLabel}.`,
            formatViTime(now),
            roomRow.current_round,
            now
          );

        this.recordScenarioUsage(roomRow.scenario_id, roomRow.id, playerId, now);

        this.db.exec('COMMIT');
        newlyJoined = true;
      } catch (err) {
        this.db.exec('ROLLBACK');
        throw err;
      }
    }

    return {
      room: this.getRoomSnapshotForPlayer(roomRow.id, playerId),
      newlyJoined
    };
  }

  public switchTeam(params: {
    roomId: string;
    playerId: string;
    targetTeam: DebateTeam;
  }): DebateRoom {
    const member = this.getPlayerMembership(params.roomId, params.playerId);
    if (!member) {
      throw new DebateStoreError(
        403,
        'NOT_ROOM_MEMBER',
        'Bạn không phải thành viên của phòng tranh biện này.'
      );
    }

    if (member.team !== params.targetTeam) {
      const now = Date.now();
      const roomRow = this.db
        .prepare('SELECT current_round FROM debate_rooms WHERE id = ?')
        .get(params.roomId) as { current_round: number } | undefined;

      this.db.exec('BEGIN');
      try {
        this.db
          .prepare(
            'UPDATE debate_members SET team = ? WHERE room_id = ? AND player_id = ?'
          )
          .run(params.targetTeam, params.roomId, params.playerId);

        const teamLabel = params.targetTeam === 'team1' ? 'Đội 1' : 'Đội 2';
        this.db
          .prepare(
            `INSERT INTO debate_messages (
              id, room_id, sender_id, sender_name, team, channel, text,
              timestamp_label, is_team_only, round, created_at
            ) VALUES (?, ?, 'sys', 'Hệ thống', ?, 'public', ?, ?, 0, ?, ?)`
          )
          .run(
            'msg_' + randomUUID(),
            params.roomId,
            params.targetTeam,
            `${member.name} đã chuyển sang ${teamLabel}.`,
            formatViTime(now),
            roomRow?.current_round || 1,
            now
          );

        this.db.exec('COMMIT');
      } catch (err) {
        this.db.exec('ROLLBACK');
        throw err;
      }
    }

    return this.getRoomSnapshotForPlayer(params.roomId, params.playerId);
  }

  public getPlayerMembership(roomId: string, playerId: string): DebatePlayer | null {
    const row = this.db
      .prepare('SELECT * FROM debate_members WHERE room_id = ? AND player_id = ?')
      .get(roomId, playerId) as MemberRow | undefined;

    if (!row) return null;
    return {
      id: row.player_id,
      name: row.name,
      team: row.team,
      isHost: row.is_host === 1
    };
  }

  public getRoomSnapshotForPlayer(roomId: string, playerId: string): DebateRoom {
    const roomRow = this.db
      .prepare('SELECT * FROM debate_rooms WHERE id = ?')
      .get(roomId) as RoomRow | undefined;

    if (!roomRow) {
      throw new DebateStoreError(404, 'ROOM_NOT_FOUND', 'Phòng tranh biện không tồn tại.');
    }

    const currentMember = this.getPlayerMembership(roomId, playerId);
    if (!currentMember) {
      throw new DebateStoreError(
        403,
        'NOT_ROOM_MEMBER',
        'Bạn chưa tham gia phòng tranh biện này nên không có quyền truy cập tin nhắn.'
      );
    }

    const timer = this.syncAndComputeTimer(roomRow);

    const memberRows = this.db
      .prepare('SELECT * FROM debate_members WHERE room_id = ? ORDER BY joined_at ASC')
      .all(roomId) as unknown as MemberRow[];

    const players: DebatePlayer[] = memberRows.map((m) => ({
      id: m.player_id,
      name: m.name,
      team: m.team,
      isHost: m.is_host === 1
    }));

    // STRICT CHANNEL ISOLATION: Only public messages + this member's own team channel
    const messageRows = this.db
      .prepare(
        `SELECT * FROM debate_messages
         WHERE room_id = ? AND (channel = 'public' OR channel = ?)
         ORDER BY created_at ASC, rowid ASC`
      )
      .all(roomId, currentMember.team) as unknown as MessageRow[];

    let judgement: DebateJudgement | undefined;
    if (roomRow.judgement_json) {
      try {
        judgement = JSON.parse(roomRow.judgement_json);
      } catch {
        judgement = undefined;
      }
    }

    return {
      id: roomRow.id,
      code: roomRow.code,
      scenarioId: roomRow.scenario_id || undefined,
      scenarioCategory: roomRow.scenario_category || undefined,
      title: roomRow.title,
      situation: roomRow.situation,
      currentRound: timer.currentRound,
      timeRemaining: timer.timeRemaining,
      isRunning: timer.isRunning,
      team1Stance: roomRow.team1_stance,
      team2Stance: roomRow.team2_stance,
      players,
      messages: messageRows.map((m) => this.mapMessageRow(m)),
      judgement,
      currentPlayerTeam: currentMember.team
    };
  }

  public addMessage(params: {
    roomId: string;
    playerId: string;
    text: string;
    isTeamOnly: boolean;
  }): DebateMessage {
    const cleanText = (params.text || '').trim();
    if (!cleanText) {
      throw new DebateStoreError(400, 'EMPTY_MESSAGE', 'Nội dung tin nhắn không được để trống.');
    }
    if (cleanText.length > 2000) {
      throw new DebateStoreError(400, 'MESSAGE_TOO_LONG', 'Tin nhắn vượt quá 2000 ký tự.');
    }

    const roomRow = this.db
      .prepare('SELECT * FROM debate_rooms WHERE id = ?')
      .get(params.roomId) as RoomRow | undefined;

    if (!roomRow) {
      throw new DebateStoreError(404, 'ROOM_NOT_FOUND', 'Phòng tranh biện không tồn tại.');
    }

    const member = this.getPlayerMembership(params.roomId, params.playerId);
    if (!member) {
      throw new DebateStoreError(
        403,
        'NOT_ROOM_MEMBER',
        'Bạn không có quyền gửi tin nhắn trong phòng này.'
      );
    }

    const timer = this.syncAndComputeTimer(roomRow);
    const channel: DebateChannel = params.isTeamOnly ? member.team : 'public';
    const now = Date.now();
    const id = 'msg_' + randomUUID();
    const timestampLabel = formatViTime(now);

    this.db
      .prepare(
        `INSERT INTO debate_messages (
          id, room_id, sender_id, sender_name, team, channel, text,
          timestamp_label, is_team_only, round, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        params.roomId,
        member.id,
        member.name,
        member.team,
        channel,
        cleanText,
        timestampLabel,
        params.isTeamOnly ? 1 : 0,
        timer.currentRound,
        now
      );

    return {
      id,
      senderId: member.id,
      senderName: member.name,
      team: member.team,
      text: cleanText,
      timestamp: timestampLabel,
      isTeamOnly: params.isTeamOnly,
      round: timer.currentRound,
      channel,
      createdAt: now
    };
  }

  public getPublicArgumentsForJudgement(roomId: string, playerId: string): {
    title: string;
    situation: string;
    team1Stance: string;
    team2Stance: string;
    team1Arguments: string[];
    team2Arguments: string[];
    transcript: {
      round: number;
      team: DebateTeam;
      speaker: string;
      text: string;
    }[];
  } {
    const member = this.getPlayerMembership(roomId, playerId);
    if (!member) {
      throw new DebateStoreError(403, 'NOT_ROOM_MEMBER', 'Bạn không phải thành viên của phòng.');
    }

    const roomRow = this.db
      .prepare('SELECT * FROM debate_rooms WHERE id = ?')
      .get(roomId) as RoomRow | undefined;
    if (!roomRow) {
      throw new DebateStoreError(404, 'ROOM_NOT_FOUND', 'Phòng tranh biện không tồn tại.');
    }

    const rows = this.db
      .prepare(
        `SELECT team, sender_name, round, text FROM debate_messages
         WHERE room_id = ? AND channel = 'public' AND sender_id != 'sys'
         ORDER BY created_at ASC, rowid ASC`
      )
      .all(roomId) as unknown as {
      team: DebateTeam;
      sender_name: string;
      round: number;
      text: string;
    }[];

    const team1Arguments = rows.filter((r) => r.team === 'team1').map((r) => r.text);
    const team2Arguments = rows.filter((r) => r.team === 'team2').map((r) => r.text);
    const transcript = rows.map((r) => ({
      round: r.round,
      team: r.team,
      speaker: r.sender_name,
      text: r.text
    }));

    return {
      title: roomRow.title,
      situation: roomRow.situation,
      team1Stance: roomRow.team1_stance,
      team2Stance: roomRow.team2_stance,
      team1Arguments,
      team2Arguments,
      transcript
    };
  }

  public saveJudgement(roomId: string, judgement: DebateJudgement): void {
    this.db
      .prepare(
        `UPDATE debate_rooms
         SET judgement_json = ?, current_round = 4, is_running = 0, round_started_at = NULL
         WHERE id = ?`
      )
      .run(JSON.stringify(judgement), roomId);
  }

  public advanceRound(roomId: string, playerId: string): DebateRoom {
    const member = this.getPlayerMembership(roomId, playerId);
    if (!member) {
      throw new DebateStoreError(403, 'NOT_ROOM_MEMBER', 'Bạn không phải thành viên của phòng.');
    }
    const roomRow = this.db
      .prepare('SELECT * FROM debate_rooms WHERE id = ?')
      .get(roomId) as RoomRow | undefined;
    if (!roomRow) {
      throw new DebateStoreError(404, 'ROOM_NOT_FOUND', 'Phòng tranh biện không tồn tại.');
    }

    const timer = this.syncAndComputeTimer(roomRow);
    const nextRound = Math.min(3, timer.currentRound + 1);
    const now = Date.now();
    this.db
      .prepare(
        'UPDATE debate_rooms SET current_round = ?, is_running = 1, round_started_at = ? WHERE id = ?'
      )
      .run(nextRound, now, roomId);

    return this.getRoomSnapshotForPlayer(roomId, playerId);
  }
}

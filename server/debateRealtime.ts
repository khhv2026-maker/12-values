import type { Server as HttpServer, IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';
import { WebSocket, WebSocketServer } from 'ws';
import type { DebateMessage, DebateTeam } from '../src/types';
import { DebateStore } from './debateStore';

interface SocketClientMeta {
  roomId: string;
  playerId: string;
  team: DebateTeam;
}

export class DebateRealtimeHub {
  private wss: WebSocketServer;
  private store: DebateStore;
  private socketMeta = new Map<WebSocket, SocketClientMeta>();
  private roomSockets = new Map<string, Set<WebSocket>>();

  constructor(store: DebateStore) {
    this.store = store;
    this.wss = new WebSocketServer({ noServer: true });

    this.wss.on('connection', (ws: WebSocket, meta: SocketClientMeta) => {
      this.registerSocket(ws, meta);

      try {
        const snapshot = this.store.getRoomSnapshotForPlayer(meta.roomId, meta.playerId);
        this.sendJson(ws, { type: 'room:snapshot', room: snapshot });
      } catch (err: any) {
        this.sendJson(ws, {
          type: 'error',
          message: err?.message || 'Không thể đồng bộ dữ liệu phòng.'
        });
        ws.close(4003, 'Unauthorized');
        return;
      }

      ws.on('message', (raw) => {
        try {
          const parsed = JSON.parse(String(raw));
          if (parsed?.type === 'ping') {
            this.sendJson(ws, { type: 'pong', ts: Date.now() });
            return;
          }

          if (parsed?.type === 'chat:send') {
            const text = typeof parsed.text === 'string' ? parsed.text : '';
            const isTeamOnly = Boolean(parsed.isTeamOnly);
            const created = this.store.addMessage({
              roomId: meta.roomId,
              playerId: meta.playerId,
              text,
              isTeamOnly
            });
            this.broadcastMessage(meta.roomId, created);
          }
        } catch (err: any) {
          this.sendJson(ws, {
            type: 'error',
            message: err?.message || 'Không thể xử lý yêu cầu WebSocket.'
          });
        }
      });

      ws.on('close', () => {
        this.unregisterSocket(ws);
      });

      ws.on('error', () => {
        this.unregisterSocket(ws);
      });
    });
  }

  public attachToHttpServer(httpServer: HttpServer): void {
    httpServer.on('upgrade', (request: IncomingMessage, socket: Duplex, head: Buffer) => {
      const reqUrl = new URL(request.url || '/', 'http://localhost');
      if (reqUrl.pathname !== '/ws/debate') {
        // Leave other upgrade paths (if any) untouched
        return;
      }

      const roomId = (reqUrl.searchParams.get('roomId') || '').trim();
      const playerId = (reqUrl.searchParams.get('playerId') || '').trim();

      if (!roomId || !playerId) {
        socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
        socket.destroy();
        return;
      }

      const member = this.store.getPlayerMembership(roomId, playerId);
      if (!member) {
        socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
        socket.destroy();
        return;
      }

      this.wss.handleUpgrade(request, socket, head, (ws) => {
        this.wss.emit('connection', ws, {
          roomId,
          playerId,
          team: member.team
        });
      });
    });
  }

  private registerSocket(ws: WebSocket, meta: SocketClientMeta): void {
    this.socketMeta.set(ws, meta);
    let peers = this.roomSockets.get(meta.roomId);
    if (!peers) {
      peers = new Set();
      this.roomSockets.set(meta.roomId, peers);
    }
    peers.add(ws);
  }

  private unregisterSocket(ws: WebSocket): void {
    const meta = this.socketMeta.get(ws);
    if (meta) {
      const peers = this.roomSockets.get(meta.roomId);
      if (peers) {
        peers.delete(ws);
        if (peers.size === 0) {
          this.roomSockets.delete(meta.roomId);
        }
      }
      this.socketMeta.delete(ws);
    }
  }

  private sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  public broadcastMessage(roomId: string, message: DebateMessage): void {
    const peers = this.roomSockets.get(roomId);
    if (!peers || peers.size === 0) return;

    const msgChannel = message.channel || (message.isTeamOnly ? message.team : 'public');

    for (const client of peers) {
      if (client.readyState !== WebSocket.OPEN) continue;
      const meta = this.socketMeta.get(client);
      if (!meta) continue;

      // Authoritative membership check so a team switch immediately isolates channels
      const currentMember = this.store.getPlayerMembership(roomId, meta.playerId);
      if (!currentMember) continue;
      meta.team = currentMember.team;

      if (msgChannel === 'public' || msgChannel === currentMember.team) {
        this.sendJson(client, { type: 'message:new', message });
      }
    }
  }

  public broadcastRoomSnapshot(roomId: string): void {
    const peers = this.roomSockets.get(roomId);
    if (!peers || peers.size === 0) return;

    for (const client of peers) {
      if (client.readyState !== WebSocket.OPEN) continue;
      const meta = this.socketMeta.get(client);
      if (!meta) continue;

      try {
        const snapshot = this.store.getRoomSnapshotForPlayer(roomId, meta.playerId);
        if (snapshot.currentPlayerTeam) {
          meta.team = snapshot.currentPlayerTeam;
        }
        this.sendJson(client, { type: 'room:snapshot', room: snapshot });
      } catch {
        // Member removed or room unavailable
      }
    }
  }

  public close(): void {
    this.wss.close();
  }
}

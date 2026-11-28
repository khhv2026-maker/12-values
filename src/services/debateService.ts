import { DebateJudgement, DebateMessage, DebateRoom, DebateTeam } from '../types';

export type DebateConnectionStatus =
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'disconnected';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      },
      ...options
    });
  } catch {
    throw new Error('Không thể kết nối tới máy chủ. Vui lòng kiểm tra kết nối mạng.');
  }

  let data: any = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || `Lỗi máy chủ (${response.status}). Vui lòng thử lại.`
    );
  }

  return data as T;
}

export const debateService = {
  async createRoom(params: {
    playerId: string;
    playerName: string;
    team?: DebateTeam;
    title?: string;
    situation?: string;
    team1Stance?: string;
    team2Stance?: string;
  }): Promise<DebateRoom> {
    const res = await requestJson<{ room: DebateRoom }>('/api/debate/rooms', {
      method: 'POST',
      body: JSON.stringify(params)
    });
    return res.room;
  },

  async joinRoom(params: {
    code: string;
    playerId: string;
    playerName: string;
    preferredTeam?: DebateTeam;
  }): Promise<{ room: DebateRoom; newlyJoined: boolean }> {
    return requestJson<{ room: DebateRoom; newlyJoined: boolean }>('/api/debate/rooms/join', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  },

  async fetchRoom(roomId: string, playerId: string): Promise<DebateRoom> {
    const res = await requestJson<{ room: DebateRoom }>(
      `/api/debate/rooms/${encodeURIComponent(roomId)}?playerId=${encodeURIComponent(playerId)}`
    );
    return res.room;
  },

  async sendMessage(params: {
    roomId: string;
    playerId: string;
    text: string;
    isTeamOnly: boolean;
  }): Promise<DebateMessage> {
    const res = await requestJson<{ message: DebateMessage }>(
      `/api/debate/rooms/${encodeURIComponent(params.roomId)}/messages`,
      {
        method: 'POST',
        body: JSON.stringify({
          playerId: params.playerId,
          text: params.text,
          isTeamOnly: params.isTeamOnly
        })
      }
    );
    return res.message;
  },

  async switchTeam(params: {
    roomId: string;
    playerId: string;
    targetTeam: DebateTeam;
  }): Promise<DebateRoom> {
    const res = await requestJson<{ room: DebateRoom }>(
      `/api/debate/rooms/${encodeURIComponent(params.roomId)}/switch-team`,
      {
        method: 'POST',
        body: JSON.stringify({
          playerId: params.playerId,
          targetTeam: params.targetTeam
        })
      }
    );
    return res.room;
  },

  async judgeRoom(roomId: string, playerId: string): Promise<{ judgement: DebateJudgement; room: DebateRoom }> {
    return requestJson<{ judgement: DebateJudgement; room: DebateRoom }>(
      `/api/debate/rooms/${encodeURIComponent(roomId)}/judge`,
      {
        method: 'POST',
        body: JSON.stringify({ playerId })
      }
    );
  },

  connectSocket(params: {
    roomId: string;
    playerId: string;
    onSnapshot: (room: DebateRoom) => void;
    onNewMessage: (message: DebateMessage) => void;
    onStatusChange: (status: DebateConnectionStatus) => void;
    onError?: (message: string) => void;
  }): { close: () => void } {
    let ws: WebSocket | null = null;
    let isDisposed = false;
    let reconnectAttempt = 0;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let pingTimer: ReturnType<typeof setInterval> | null = null;

    const clearTimers = () => {
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      if (pingTimer) {
        clearInterval(pingTimer);
        pingTimer = null;
      }
    };

    const connect = () => {
      if (isDisposed) return;

      params.onStatusChange(reconnectAttempt === 0 ? 'connecting' : 'reconnecting');
      const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${wsProtocol}//${window.location.host}/ws/debate?roomId=${encodeURIComponent(
        params.roomId
      )}&playerId=${encodeURIComponent(params.playerId)}`;

      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        if (isDisposed) {
          ws?.close();
          return;
        }
        reconnectAttempt = 0;
        params.onStatusChange('connected');

        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, 25000);
      };

      ws.onmessage = (event) => {
        if (isDisposed) return;
        try {
          const payload = JSON.parse(String(event.data));
          if (payload?.type === 'room:snapshot' && payload.room) {
            params.onSnapshot(payload.room as DebateRoom);
          } else if (payload?.type === 'message:new' && payload.message) {
            params.onNewMessage(payload.message as DebateMessage);
          } else if (payload?.type === 'error' && payload.message) {
            params.onError?.(String(payload.message));
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onerror = () => {
        // Error triggers onclose which handles reconnect
      };

      ws.onclose = (ev) => {
        clearTimers();
        if (isDisposed) {
          params.onStatusChange('disconnected');
          return;
        }

        // 4003 means explicit unauthorized room membership -> do not spin reconnect loop
        if (ev.code === 4003) {
          params.onStatusChange('disconnected');
          params.onError?.('Phiên thành viên phòng tranh biện không hợp lệ.');
          return;
        }

        reconnectAttempt += 1;
        params.onStatusChange('reconnecting');
        const delayMs = Math.min(8000, 1000 * Math.pow(2, Math.min(reconnectAttempt - 1, 3)));
        reconnectTimer = setTimeout(() => {
          connect();
        }, delayMs);
      };
    };

    connect();

    return {
      close: () => {
        isDisposed = true;
        clearTimers();
        if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
          ws.close();
        }
        ws = null;
      }
    };
  }
};

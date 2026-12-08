import { io, type Socket } from "socket.io-client";

const socket: Socket = io(import.meta.env.VITE_SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
});


export const connectSocket = (accessToken: string): Socket => {
  
  socket.auth = { token: accessToken };

  if (!socket.connected) {
    socket.connect();
  }

  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
  }
};

export const getSocket = (): Socket | null => socket;
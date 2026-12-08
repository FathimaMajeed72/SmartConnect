import { SocketUser } from "./socket.types";

declare module "socket.io" {
  interface SocketData {
    user: SocketUser;
  }
}
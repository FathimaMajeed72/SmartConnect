import { Role } from "../../../modules/auth/domain/enums/role.enum";

export interface SocketUser {
  userId: string;
  role: Role;
}
import { Roles } from "./roles";

export class UserWithRoles {
  id?: number;
  lastname?: string;
  firstname?: string;
  email?: string;
  telephone?: string;
  localisation?: string;
  photoProfile?: string;
  userType?: string;
  roles?: Roles[];
}
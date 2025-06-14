import { Roles } from "./roles";

export class UserUpdateRequest {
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
export interface LoginResponse {
  token?: string;
  firstLogin?: boolean;
  email?: string;
  role?: string;
}
export interface User {
  userId: number;
  username: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  userId: number;
  username: string;
}
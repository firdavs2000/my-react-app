
import { apiRequest } from "./client";

// REGISTER TYPES
export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

// LOGIN TYPES
export type LoginPayload = {
  email: string;
  password: string;
};

// LOGIN RESPONSE
export type LoginResponse = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  user: {
    id: string;
    email: string;
    name: string;
    emailVerifiedAt: string | null;
    createdAt: string;
  };
};

// GENERAL RESPONSE
export type AuthResponse = {
  message: string;
};

// AUTH API
export const authApi = {
  // REGISTER
  register: (data: RegisterPayload) =>
    apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // LOGIN
  login: (data: LoginPayload) =>
    apiRequest<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // VERIFY EMAIL
  // verifyEmail: (token: string) =>
  //   apiRequest<AuthResponse>("/auth/verify-email", {
  //     method: "POST",
  //     body: JSON.stringify({ token }),
  //   }),

  // RESEND VERIFICATION EMAIL
  resendVerification: (email: string) =>
    apiRequest<AuthResponse>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  // CURRENT USER
  me: () => apiRequest("/auth/me"),
};

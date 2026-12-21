export interface RegisterPayload {
  email: string;
  name: string;
  password: string;
}

export interface MessageResponse {
  message: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

export async function registerUser(payload: RegisterPayload): Promise<MessageResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.message || data?.detail || 'Registration failed. Please try again.';
    throw new Error(errorMessage);
  }

  return data as MessageResponse;
}
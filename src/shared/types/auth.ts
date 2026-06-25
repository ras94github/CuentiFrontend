export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

/** Respuesta de /auth/login y /auth/register — sin objeto user */
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

/** Respuesta de GET /auth/me */
export interface UserProfile {
  id: string
  email: string
  name: string
  avatarUrl?: string
  currency: string
  language: string
}

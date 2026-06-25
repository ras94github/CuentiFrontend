import { apiClient } from './client'
import type { LoginRequest, RegisterRequest, AuthResponse, UserProfile } from '../shared/types/auth'

export interface UpdateProfileRequest {
  name?: string
  avatarUrl?: string
  currency?: string
  language?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', data).then((r) => r.data),

  register: (data: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  me: () => apiClient.get<UserProfile>('/auth/me').then((r) => r.data),

  updateProfile: (data: UpdateProfileRequest) =>
    apiClient.put<UserProfile>('/auth/me', data).then((r) => r.data),

  changePassword: (data: ChangePasswordRequest) =>
    apiClient.put('/auth/me/password', data),

  refresh: (refreshToken: string) =>
    apiClient.post<AuthResponse>('/auth/refresh', { refreshToken }).then((r) => r.data),

  logout: (refreshToken: string) => apiClient.post('/auth/logout', { refreshToken }),
}

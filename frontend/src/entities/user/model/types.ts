export interface User {
  id: string
  name: string
  email: string
  phone?: string
}

export interface Credentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface Session {
  user: User
  accessToken: string
  refreshToken: string
}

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

export interface Session {
  user: User
  token: string
}

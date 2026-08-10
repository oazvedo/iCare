/** Trocar bcrypt por argon2 é trocar o adaptador — o service não muda. */
export interface PasswordHasher {
  hash(plain: string): Promise<string>
  compare(plain: string, hash: string): Promise<boolean>
}

export const PASSWORD_HASHER = Symbol('PasswordHasher')

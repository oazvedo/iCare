import { Injectable } from '@nestjs/common'
import * as bcrypt from 'bcryptjs'

import type { PasswordHasher } from '../../domain/auth/ports'

const SALT_ROUNDS = 10

/** bcryptjs é JS puro: sem build nativo, sem dor de cabeça no Windows. */
@Injectable()
export class BcryptPasswordHasher implements PasswordHasher {
  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, SALT_ROUNDS)
  }

  compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash)
  }
}

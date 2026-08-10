import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common'

import { LoginUseCase } from '../../application/login.use-case'
import type { Session } from '../../domain/auth/user'
import { LoginDto } from './login.dto'
import { JwtAuthGuard } from './jwt-auth.guard'

@Controller('auth')
export class AuthController {
  constructor(private readonly login: LoginUseCase) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  signIn(@Body() dto: LoginDto): Promise<Session> {
    return this.login.execute(dto.email, dto.password)
  }

  /**
   * Com JWT sem lista de revogação, o logout é do lado do cliente: ele descarta
   * o token. O endpoint existe para o frontend ter um ponto único e para
   * receber invalidação de refresh token quando isso entrar.
   */
  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  signOut(): void {}
}

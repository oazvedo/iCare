import { Body, Controller, HttpCode, HttpStatus, Inject, Post, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'

import { LOGIN_SERVICE, type LoginService } from '../../application/interfaces/auth/login-service.interface'
import type { Session } from '../../domain/entities/auth/user'
import { LoginDto } from './login.dto'
import { JwtAuthGuard } from './jwt-auth.guard'
import { SessionResponseDto } from './session-response.dto'

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(@Inject(LOGIN_SERVICE) private readonly login: LoginService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Autentica com e-mail e senha' })
  @ApiOkResponse({ type: SessionResponseDto })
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
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Encerra a sessão (invalidação fica a cargo do cliente)' })
  signOut(): void {}
}

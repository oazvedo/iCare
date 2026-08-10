import { Body, Controller, HttpCode, HttpStatus, Inject, Post, UseGuards } from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger'

import { LOGIN_SERVICE, type LoginService } from '../../application/interfaces/auth/login-service.interface'
import { REGISTER_SERVICE, type RegisterService } from '../../application/interfaces/auth/register-service.interface'
import { REFRESH_SERVICE, type RefreshService } from '../../application/interfaces/auth/refresh-service.interface'
import type { Session } from '../../domain/entities/auth/user'
import { LoginDto } from './login.dto'
import { RegisterDto } from './register.dto'
import { RefreshDto } from './refresh.dto'
import { JwtAuthGuard } from './jwt-auth.guard'
import { SessionResponseDto } from './session-response.dto'

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    @Inject(LOGIN_SERVICE) private readonly login: LoginService,
    @Inject(REGISTER_SERVICE) private readonly register: RegisterService,
    @Inject(REFRESH_SERVICE) private readonly refreshService: RefreshService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Autentica com e-mail e senha' })
  @ApiOkResponse({ type: SessionResponseDto })
  signIn(@Body() dto: LoginDto): Promise<Session> {
    return this.login.execute(dto.email, dto.password)
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastra um novo usuário' })
  @ApiOkResponse({ type: SessionResponseDto })
  @ApiConflictResponse({ description: 'E-mail já cadastrado' })
  signUp(@Body() dto: RegisterDto): Promise<Session> {
    return this.register.execute(dto.name, dto.email, dto.password)
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Renova o access token usando o refresh token' })
  @ApiOkResponse({ type: SessionResponseDto })
  @ApiUnauthorizedResponse({ description: 'Refresh token inválido ou expirado' })
  refresh(@Body() dto: RefreshDto): Promise<Session> {
    return this.refreshService.execute(dto.refreshToken)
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

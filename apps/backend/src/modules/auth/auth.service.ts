import {
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcrypt'
import { Repository } from 'typeorm'
import { User } from '@/database/entities'
import { LoginDto, TokensResponseDto } from './dto/auth.dto'
import { JwtPayload } from './strategies/jwt.strategy'

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name)

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(dto: LoginDto): Promise<TokensResponseDto & { user: Omit<User, 'passwordHash' | 'refreshToken'> }> {
    const user = await this.userRepo.findOne({ where: { email: dto.email } })

    if (!user) throw new UnauthorizedException('Неверный email или пароль')

    const passwordValid = await bcrypt.compare(dto.password, user.passwordHash)
    if (!passwordValid) throw new UnauthorizedException('Неверный email или пароль')

    const tokens = await this.generateTokens(user)
    await this.saveRefreshToken(user.id, tokens.refreshToken)

    this.logger.log(`User ${user.email} logged in`)

    const { passwordHash, refreshToken, ...safeUser } = user
    return { ...tokens, user: safeUser }
  }

  async refresh(user: User): Promise<TokensResponseDto> {
    const tokens = await this.generateTokens(user)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    return tokens
  }

  async logout(userId: number): Promise<void> {
    await this.userRepo.update(userId, { refreshToken: null })
  }

  async getMe(userId: number): Promise<User> {
    const user = await this.userRepo.findOneOrFail({ where: { id: userId } })
    return user
  }

  private async generateTokens(user: User): Promise<TokensResponseDto> {
    const payload: JwtPayload = { sub: user.id, email: user.email, role: user.role }

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('jwt.accessSecret'),
        expiresIn: this.configService.get<string>('jwt.accessExpires'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('jwt.refreshSecret'),
        expiresIn: this.configService.get<string>('jwt.refreshExpires'),
      }),
    ])

    return { accessToken, refreshToken }
  }

  private async saveRefreshToken(userId: number, token: string): Promise<void> {
    const hashed = await bcrypt.hash(token, 10)
    await this.userRepo.update(userId, { refreshToken: hashed })
  }
}

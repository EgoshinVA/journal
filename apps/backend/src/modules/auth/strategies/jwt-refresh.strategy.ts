import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { InjectRepository } from '@nestjs/typeorm'
import { Request } from 'express'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { User } from '@/database/entities'
import { JwtPayload } from './jwt.strategy'

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor(
    configService: ConfigService,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromBodyField('refreshToken'),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('jwt.refreshSecret'),
      passReqToCallback: true,
    })
  }

  async validate(req: Request, payload: JwtPayload): Promise<User> {
    const { refreshToken } = req.body as { refreshToken: string }
    const user = await this.userRepo.findOne({ where: { id: payload.sub } })

    if (!user || !user.refreshToken) throw new UnauthorizedException()

    const tokenMatches = await bcrypt.compare(refreshToken, user.refreshToken)
    if (!tokenMatches) throw new UnauthorizedException()

    return user
  }
}

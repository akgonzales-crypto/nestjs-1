import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config'; // <--- 1. Import this

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  // 2. Inject ConfigService
  constructor(private configService: ConfigService) {
    const secret = configService.get<string>('JWT_ACCESS_TOKEN_SECRET');
    if (!secret) {
      throw new Error("Missing JWT_ACCESS_TOKEN_SECRET in configuration");
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // 3. Use the retrieved secret (guaranteed to be a string)
      secretOrKey: secret,
    });
  }

  async validate(payload: any) {
    return { sub: payload.sub, username: payload.username, role: payload.role };
  }
}
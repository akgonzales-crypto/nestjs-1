import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'mySuperSecretKey123', // 👈 MUST MATCH AUTH MODULE EXACTLY
    });
  }

  async validate(payload: any) {
    // This adds the user info to the Request object (req.user)
    return { 
        id: payload.sub, 
        username: payload.username, 
        role: payload.role 
    };
  }
}
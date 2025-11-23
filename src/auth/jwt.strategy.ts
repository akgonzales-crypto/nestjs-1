import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
<<<<<<< HEAD
      secretOrKey: process.env.JWT_ACCESS_TOKEN_SECRET || 'access_secret',
=======
      secretOrKey: 'mySuperSecretKey123', // 👈 MUST MATCH AUTH MODULE EXACTLY
>>>>>>> 5d7923ab (Fix build script to use tsc)
    });
  }

  async validate(payload: any) {
<<<<<<< HEAD
    return { sub: payload.sub, username: payload.username, role: payload.role };
=======
    // This adds the user info to the Request object (req.user)
    return { 
        id: payload.sub, 
        username: payload.username, 
        role: payload.role 
    };
>>>>>>> 5d7923ab (Fix build script to use tsc)
  }
}
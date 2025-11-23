import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
<<<<<<< HEAD
export class JwtAuthGuard extends AuthGuard('jwt') {}
=======
export class JwtAuthGuard extends AuthGuard('jwt') {}
>>>>>>> 5d7923ab (Fix build script to use tsc)

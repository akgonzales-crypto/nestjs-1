import { Module, Global } from '@nestjs/common';
import { DatabaseService } from './database.service';

<<<<<<< HEAD
@Global()
@Module({
    providers: [DatabaseService],
    exports: [DatabaseService],
=======
@Global() // Makes the DB available everywhere
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
>>>>>>> 5d7923ab (Fix build script to use tsc)
})
export class DatabaseModule {}
import { Injectable } from '@nestjs/common';
import { createPool, Pool } from 'mysql2/promise';

@Injectable()
export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,   // <-- MUST HAVE
      database: process.env.DB_DATABASE,
      port: Number(process.env.DB_PORT),
      ssl: { rejectUnauthorized: false },  // <-- required for Aiven
    });
  }

  getPool(): Pool {
    return this.pool;
  }
}

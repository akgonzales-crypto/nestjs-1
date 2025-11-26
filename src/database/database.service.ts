import { Injectable } from "@nestjs/common";
import { Pool, createPool } from "mysql2";

@Injectable()
export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = createPool({
      host: process.env.DB_HOST,           // No hardcoding
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,   // No hardcoding
      database: process.env.DB_NAME,
      port: Number(process.env.DB_PORT),
      ssl: { rejectUnauthorized: false },  // Keep this for Aiven
      waitForConnections: true,
      connectionLimit: 10,
    });
  }

  getPool(): Pool {
    return this.pool;
  }
}
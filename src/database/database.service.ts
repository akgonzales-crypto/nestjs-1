import { Injectable, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config"; // 1. Import ConfigService
import { Pool, createPool } from "mysql2/promise"; 

@Injectable()
export class DatabaseService implements OnModuleInit {
  private pool: Pool | undefined;

  // 2. Inject ConfigService in the constructor
  constructor(private configService: ConfigService) {}

  // 3. Move the connection logic to onModuleInit
  // This guarantees that the .env file is fully loaded before we connect
  async onModuleInit() {
    this.pool = createPool({
      host: this.configService.get<string>('DB_HOST'),
      user: this.configService.get<string>('DB_USER'),
      password: this.configService.get<string>('DB_PASS'),
      database: this.configService.get<string>('DB_NAME'),
      port: this.configService.get<number>('DB_PORT'),
      ssl: { rejectUnauthorized: false },
      waitForConnections: true,
      connectionLimit: 10,
    });
    
    // Debug log to confirm it worked
    console.log("Database Service: Connected as user ->", this.configService.get<string>('DB_USER'));
  }

  getPool(): Pool {
    if (!this.pool) {
        throw new Error("Database pool has not been initialized yet.");
    }
    return this.pool;
  }
}
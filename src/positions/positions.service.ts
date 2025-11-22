import { Injectable, OnModuleInit } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

// ❌ MAKE SURE THERE IS NO IMPORT FOR PositionsService HERE

@Injectable()
export class PositionsService implements OnModuleInit {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async onModuleInit() {
    console.log('🚀 CHECKING POSITIONS TABLE...');
    const createPositionsTable = `
      CREATE TABLE IF NOT EXISTS positions (
        position_id INT AUTO_INCREMENT PRIMARY KEY,
        position_code VARCHAR(100) NOT NULL,
        position_name VARCHAR(300) NOT NULL,
        user_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `;
    try {
      await this.pool().execute(createPositionsTable);
      console.log('✅ TABLE "positions" IS READY.');
    } catch (err) {
      console.error('❌ ERROR CREATING POSITIONS TABLE:', err);
    }
  }

  async findAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT * FROM positions'
    );
    return rows;
  }

  async create(userId: number, code: string, name: string) {
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO positions (user_id, position_code, position_name) VALUES (?, ?, ?)',
      [userId, code, name]
    );
    return { id: result.insertId, position_code: code, position_name: name, user_id: userId };
  }
}
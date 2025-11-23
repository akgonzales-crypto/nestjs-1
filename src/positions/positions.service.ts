<<<<<<< HEAD
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { OkPacket } from 'mysql2';

@Injectable()
export class PositionsService {
=======
import { Injectable, OnModuleInit } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

// ❌ MAKE SURE THERE IS NO IMPORT FOR PositionsService HERE

@Injectable()
export class PositionsService implements OnModuleInit {
>>>>>>> 5d7923ab (Fix build script to use tsc)
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

<<<<<<< HEAD
  async create(position_code: string, position_name: string, userId: number) {
    if (!userId) {
      throw new Error('User ID is missing');
    }

    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO positions (position_code, position_name, id) VALUES (?, ?, ?)',
      [position_code, position_name, userId],
    );

    return { position_id: result.insertId, position_code, position_name, userId };
  }

  async getAll() {
    const [rows] = await this.pool().execute('SELECT * FROM positions');
    return rows;
  }

  async getOne(id: number) {
    const [rows] = await this.pool().execute('SELECT * FROM positions WHERE position_id = ?', [id]);
    return (rows as any)[0];
  }

  async update(id: number, body: any) {
    const fields = [];
    const values = [];
    if (body.position_code) {
      fields.push('position_code = ?');
      values.push(body.position_code);
    }
    if (body.position_name) {
      fields.push('position_name = ?');
      values.push(body.position_name);
    }
    if (!fields.length) return this.getOne(id);

    values.push(id);
    const sql = `UPDATE positions SET ${fields.join(', ')} WHERE position_id = ?`;
    await this.pool().execute(sql, values);
    return this.getOne(id);
  }

  async delete(id: number) {
    const [res] = await this.pool().execute('DELETE FROM positions WHERE position_id = ?', [id]);
    return (res as any).affectedRows > 0;
  }
}
=======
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
>>>>>>> 5d7923ab (Fix build script to use tsc)

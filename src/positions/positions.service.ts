import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { ResultSetHeader } from 'mysql2';

@Injectable()
export class PositionsService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async create(position_code: string, position_name: string, userId: number) {
    if (!userId) throw new Error('User ID is missing');

    const now = new Date();

    // 1. We insert into 'created_by' in the database to keep it safe
    const query = `
      INSERT INTO positions 
      (position_code, position_name, created_by, created_at, updated_at) 
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await this.pool().promise().execute<ResultSetHeader>(query, [
      position_code, 
      position_name, 
      userId, 
      now, 
      now
    ]);

    // 2. BUT we return 'id' to the frontend as you requested
    return { 
      position_id: result.insertId,
      position_code, 
      position_name, 
      id: userId, // <--- MAPPED HERE (Database: created_by -> JSON: id)
      created_at: now,
      updated_at: now
    };
  }

  async getAll() {
    // If you want 'id' here too, we use an alias in SQL
    const [rows] = await this.pool().promise().execute(`
      SELECT 
        position_id, 
        position_code, 
        position_name, 
        created_by AS id, 
        created_at, 
        updated_at 
      FROM positions
    `);
    return rows;
  }

  async getOne(id: number) {
    const [rows] = await this.pool().promise().execute(`
      SELECT 
        position_id, 
        position_code, 
        position_name, 
        created_by AS id, 
        created_at, 
        updated_at 
      FROM positions 
      WHERE position_id = ?
    `, [id]);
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

    fields.push('updated_at = ?');
    values.push(new Date());

    values.push(id);

    const sql = `UPDATE positions SET ${fields.join(', ')} WHERE position_id = ?`;
    
    await this.pool().promise().execute(sql, values);
    return this.getOne(id);
  }

  async delete(id: number) {
    const [res] = await this.pool().promise().execute<ResultSetHeader>('DELETE FROM positions WHERE position_id = ?', [id]);
    return res.affectedRows > 0;
  }
}
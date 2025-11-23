<<<<<<< HEAD
import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket, OkPacketParams } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
    constructor(private db: DatabaseService) {}

    private pool = () => this.db.getPool();

    async createUser(username: string, password: string, email: string, role = 'user') {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await this.pool().execute<OkPacket>(
        'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)',
        [username, hashed, email, role],
    );
    return { id: result.insertId, username, email, role };
}

    async findByUsername(username: string) {
        const [rows] = await this.pool().execute<RowDataPacket[]>(
            'SELECT id, username, password, email, role, refresh_token FROM users WHERE username = ?',
        [username],
        );
        return rows[0];
    }

    async findById(id: number) {
        const [rows] = await this.pool().execute<RowDataPacket[]>(
            'SELECT id, username, role, created_at FROM users WHERE id = ?',
            [id],
        );
        return rows[0];
    }

    async getAll(){
        const [rows] = await this.pool().execute<RowDataPacket[]>(
            'SELECT id, username, role, created_at FROM users',
        );
        return rows;
    }
    
    async updateUser(id: number, partial: { username?: string; password?: string; role?: string }) {
        const fields: string[] = [];
        const values: any[] = [];
        if (partial.username) {
            fields.push('username = ?');
            values.push(partial.username);
        }
        if (partial.password) {
            const hashed = await bcrypt.hash(partial.password, 10);
            fields.push('password = ?');
            values.push(hashed);
        }
        if (partial.role) {
            fields.push('role = ?');
            values.push(partial.role);
        }
        if (fields.length === 0) return await this.findById(id);
        values.push(id);
        const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
        await this.pool().execute(sql, values);
        return this.findById(id);
    }
        
    async deleteUser(id: number) {
        const [res] = await this.pool().execute<OkPacket>('DELETE FROM users WHERE id = ?', [id]);
        return res.affectedRows > 0;
    }

    async setRefreshToken(id: number, refreshToken: string | null){
        await this.pool().execute('UPDATE users SET refresh_token = ? WHERE id = ?', [refreshToken, id])
    }

    async findByRefreshToken(refreshToken: string) {
        const [rows] = await this.pool().execute<RowDataPacket[]>(
            'SELECT id, username, role FROM users WHERE refresh_TOKEN = ?',
            [refreshToken],
        );
        return rows[0];
    }
}
=======
import { Injectable, OnModuleInit } from '@nestjs/common'; // 1. Imported OnModuleInit
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService implements OnModuleInit { // 2. Implemented the interface
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  // 👇 3. THIS FUNCTION RUNS AUTOMATICALLY WHEN THE APP STARTS
  async onModuleInit() {
    console.log('-----------------------------------------');
    console.log('🚀 CHECKING DATABASE TABLES...');
    
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        full_name VARCHAR(255),
        phone_number VARCHAR(50),
        role VARCHAR(50) DEFAULT 'user',
        refresh_token TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_username (username),
        UNIQUE KEY unique_email (email)
      );
    `;

    try {
      await this.pool().execute(createUsersTable);
      console.log('✅ TABLE "users" IS READY.');
    } catch (err) {
      console.error('❌ ERROR CREATING TABLE:', err);
    }
    console.log('-----------------------------------------');
  }
  // 👆 END OF AUTOMATIC SETUP

  async createUser(
    username: string,
    password: string,
    phone_number: string,
    full_name: string,
    email: string,
    role = 'user'
  ) {
    const hashed = await bcrypt.hash(password, 10);
    
    const [result] = await this.pool().execute<OkPacket>(
      `INSERT INTO users 
      (username, password, phone_number, full_name, email, role) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        username, 
        hashed, 
        phone_number ?? null, 
        full_name ?? null, 
        email ?? null, 
        role ?? 'user'
      ]
    );
    return { id: result.insertId, username, full_name, email, role };
  }

  async findByUsername(username: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      `SELECT id, username, full_name, email, password, role, refresh_token 
       FROM users WHERE username = ?`,
      [username]
    );
    return rows[0];
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      `SELECT id, username, full_name, email, role, created_at 
       FROM users WHERE id = ?`,
      [id]
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      `SELECT id, username, full_name, email, role, created_at FROM users`
    );
    return rows;
  }

  async updateUser(
    id: number,
    partial: {
      username?: string;
      password?: string;
      phone_number?: string;
      full_name?: string;
      email?: string;
      role?: string;
    }
  ) {
    const fields: string[] = [];
    const values: any[] = [];

    if (partial.username) {
      fields.push('username = ?');
      values.push(partial.username);
    }
    if (partial.password) {
      const hashed = await bcrypt.hash(partial.password, 10);
      fields.push('password = ?');
      values.push(hashed);
    }
    if (partial.phone_number) {
      fields.push('phone_number = ?');
      values.push(partial.phone_number);
    }
    if (partial.full_name) {
      fields.push('full_name = ?');
      values.push(partial.full_name);
    }
    if (partial.email) {
      fields.push('email = ?');
      values.push(partial.email);
    }
    if (partial.role) {
      fields.push('role = ?');
      values.push(partial.role);
    }

    if (fields.length === 0) return await this.findById(id);
    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteUser(id: number) {
    const [res] = await this.pool().execute<OkPacket>(
      'DELETE FROM users WHERE id = ?',
      [id]
    );
    return res.affectedRows > 0;
  }

  async setRefreshToken(id: number, refreshToken: string | null) {
    await this.pool().execute(
      'UPDATE users SET refresh_token = ? WHERE id = ?',
      [refreshToken, id]
    );
  }

  async findByRefreshToken(refreshToken: string) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      `SELECT id, username, full_name, email, role 
       FROM users WHERE refresh_token = ?`,
      [refreshToken]
    );
    return rows[0];
  }
}
>>>>>>> 5d7923ab (Fix build script to use tsc)

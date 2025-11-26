import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  // Create a new user
  async createUser(
    username: string,
    password: string,
    email: string,
    role = 'user',
  ) {
    if (!username || !password || !email) {
      throw new BadRequestException('Username, password, and email are required');
    }

    try {
      const hashed = await bcrypt.hash(password, 10);

      const [result] = await this.pool().execute<OkPacket>(
        'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)',
        [username, hashed, email, role],
      );

      return { id: result.insertId, username, email, role };
    } catch (err: any) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username or email already exists');
      }
      console.error('Database error in createUser:', err);
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  // Find user by username
  async findByUsername(username: string) {
    try {
      const [rows] = await this.pool().execute<RowDataPacket[]>(
        'SELECT id, username, password, email, role, refresh_token FROM users WHERE username = ?',
        [username],
      );
      return rows[0] || null;
    } catch (err) {
      console.error('Database error in findByUsername:', err);
      throw new InternalServerErrorException('Failed to fetch user by username');
    }
  }

  // Find user by ID
  async findById(id: number) {
    try {
      const [rows] = await this.pool().execute<RowDataPacket[]>(
        'SELECT id, username, email, role, refresh_token, created_at FROM users WHERE id = ?',
        [id],
      );
      return rows[0] || null;
    } catch (err) {
      console.error('Database error in findById:', err);
      throw new InternalServerErrorException('Failed to fetch user by ID');
    }
  }

  // Get all users
  async getAll() {
    try {
      const [rows] = await this.pool().execute<RowDataPacket[]>(
        'SELECT id, username, email, role, created_at FROM users',
      );
      return rows;
    } catch (err) {
      console.error('Database error in getAll:', err);
      throw new InternalServerErrorException('Failed to fetch users');
    }
  }

  // Update user
  async updateUser(
    id: number,
    partial: { username?: string; password?: string; role?: string },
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

    if (partial.role) {
      fields.push('role = ?');
      values.push(partial.role);
    }

    if (!fields.length) return this.findById(id);

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;

    try {
      await this.pool().execute(sql, values);
      return this.findById(id);
    } catch (err: any) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username already exists');
      }
      console.error('Database error in updateUser:', err);
      throw new InternalServerErrorException('Failed to update user');
    }
  }

  // Delete user
  async deleteUser(id: number) {
    try {
      const [res] = await this.pool().execute<OkPacket>(
        'DELETE FROM users WHERE id = ?',
        [id],
      );
      if (res.affectedRows === 0) {
        throw new NotFoundException('User not found');
      }
      return true;
    } catch (err) {
      console.error('Database error in deleteUser:', err);
      throw new InternalServerErrorException('Failed to delete user');
    }
  }

  // Set refresh token
  async setRefreshToken(id: number, refreshToken: string | null) {
    try {
      await this.pool().execute(
        'UPDATE users SET refresh_token = ? WHERE id = ?',
        [refreshToken, id],
      );
    } catch (err) {
      console.error('Database error in setRefreshToken:', err);
      throw new InternalServerErrorException('Failed to set refresh token');
    }
  }

  // Find user by refresh token
  async findByRefreshToken(refreshToken: string) {
    try {
      const [rows] = await this.pool().execute<RowDataPacket[]>(
        'SELECT id, username, role FROM users WHERE refresh_token = ?',
        [refreshToken],
      );
      return rows[0] || null;
    } catch (err) {
      console.error('Database error in findByRefreshToken:', err);
      throw new InternalServerErrorException('Failed to fetch user by refresh token');
    }
  }
}

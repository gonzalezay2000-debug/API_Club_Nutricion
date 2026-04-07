// 1. Configuración y Estructura del Proyecto: Servicio centralizado para lógica compartida de autenticación
// 3. Seguridad y Validaciones: Implementa hashing de contraseñas y validación de tokens
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, users } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  static generateToken(user: User): string {
    return jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
  }

  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  static findUserByUsername(username: string): User | undefined {
    return users.find(u => u.username.toLowerCase() === username.toLowerCase());
  }

  static addUser(user: User): void {
    users.push(user);
  }
}
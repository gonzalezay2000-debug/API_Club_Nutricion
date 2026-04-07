// 2. Endpoints de la API: Implementa la lógica de los endpoints de usuarios
import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { User } from '../models/User';

export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required.' });
    }
    const existingUser = AuthService.findUserByUsername(username);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists.' });
    }
    const hashedPassword = await AuthService.hashPassword(password);
    const newUser: User = {
      id: Date.now(), // simple ID
      username,
      email,
      password: hashedPassword
    };
    AuthService.addUser(newUser);
    res.status(201).json({ message: 'User registered successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const user = AuthService.findUserByUsername(username);
    if (!user || !(await AuthService.comparePassword(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const token = AuthService.generateToken(user);
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Login failed.' });
  }
};
// 1. Configuración y Estructura del Proyecto: Define los endpoints de usuarios
import { Router } from 'express';
import { register, login } from '../controllers/userController';

const router = Router();

router.post('/register', register);
router.post('/login', login);

export default router;
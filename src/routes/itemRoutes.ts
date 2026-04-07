// 1. Configuración y Estructura del Proyecto: Define los endpoints de artículos
import { Router } from 'express';
import { getItems, addItem, updateItem, deleteItem } from '../controllers/itemController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', getItems);
router.post('/', authenticate, addItem);
router.put('/:id', authenticate, updateItem);
router.delete('/:id', authenticate, deleteItem);

export default router;
// 2. Endpoints de la API: Implementa la lógica de los endpoints de artículos
import { Request, Response } from 'express';
import { ItemService } from '../services/itemService';

export const getItems = (req: Request, res: Response) => {
  try {
    const { search } = req.query;
    let items = ItemService.getAllItems();
    if (search) {
      items = ItemService.searchItems(search as string);
    }
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items.' });
  }
};

export const addItem = (req: Request, res: Response) => {
  try {
    const { name, category, price, description } = req.body;
    if (!name || !category || price == null) {
      return res.status(400).json({ error: 'Name, category, and price are required.' });
    }
    const newItem = ItemService.addItem({ name, category, price, description });
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item.' });
  }
};

export const updateItem = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedItem = ItemService.updateItem(Number(id), updates);
    if (!updatedItem) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update item.' });
  }
};

export const deleteItem = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = ItemService.deleteItem(Number(id));
    if (!deleted) {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.json({ message: 'Item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item.' });
  }
};
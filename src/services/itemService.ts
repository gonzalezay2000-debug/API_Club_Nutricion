// 1. Configuración y Estructura del Proyecto: Servicio centralizado para lógica compartida de artículos
// 3. Seguridad y Validaciones: Consultas case insensitive
import { Item, items } from '../models/Item';

export class ItemService {
  static getAllItems(): Item[] {
    return items;
  }

  static getItemById(id: number): Item | undefined {
    return items.find(item => item.id === id);
  }

  static addItem(item: Omit<Item, 'id'>): Item {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    const newItem: Item = { id: newId, ...item };
    items.push(newItem);
    return newItem;
  }

  static updateItem(id: number, updates: Partial<Omit<Item, 'id'>>): Item | null {
    const item = items.find(i => i.id === id);
    if (!item) return null;
    Object.assign(item, updates);
    return item;
  }

  static deleteItem(id: number): boolean {
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return false;
    items.splice(index, 1);
    return true;
  }

  static searchItems(query: string): Item[] {
    const lowerQuery = query.toLowerCase();
    return items.filter(item =>
      item.name.toLowerCase().includes(lowerQuery) ||
      item.category.toLowerCase().includes(lowerQuery) ||
      (item.description && item.description.toLowerCase().includes(lowerQuery))
    );
  }
}
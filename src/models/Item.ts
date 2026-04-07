// 1. Configuración y Estructura del Proyecto: Modelo para gestionar la interacción con datos de artículos
export interface Item {
  id: number;
  name: string;
  category: string; // e.g., shake, tea, aloe, vitamin, waffle, cupcake, energy drink
  price: number;
  description?: string;
}

export const items: Item[] = [
  { id: 1, name: 'Protein Shake', category: 'shake', price: 25.00, description: 'Delicious protein shake' },
  { id: 2, name: 'Green Tea', category: 'tea', price: 15.00 },
  { id: 3, name: 'Aloe Vera Drink', category: 'aloe', price: 20.00 },
  { id: 4, name: 'Multivitamin', category: 'vitamin', price: 30.00 },
  { id: 5, name: 'Protein Waffle', category: 'waffle', price: 10.00 },
  { id: 6, name: 'Cupcake', category: 'cupcake', price: 5.00 },
  { id: 7, name: 'Energy Drink', category: 'energy drink', price: 18.00 }
];
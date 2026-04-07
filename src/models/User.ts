// 1. Configuración y Estructura del Proyecto: Modelo para gestionar la interacción con datos de usuarios
export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

export const users: User[] = [];
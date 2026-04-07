# API del Club de Nutrición Herbalife

Una API RESTful para gestionar un club de nutrición Herbalife, construida con TypeScript y Express.js.

## Características

- Registro y autenticación de usuarios con JWT
- Gestión de artículos (productos como batidos, té, aloe, vitaminas, etc.)
- Arquitectura modular con rutas, controladores, modelos y servicios
- Interfaz básica para interacción

## Estructura del Proyecto

```
PROYECTO_PRACTICO/
├── .env                    # Variables de entorno
├── .github/               # Configuración de GitHub Copilot
├── .gitignore            # Archivos ignorados por Git
├── backend/              # Archivos compilados (JavaScript)
│   ├── controllers/      # Controladores compilados
│   ├── middleware/       # Middleware compilado
│   ├── models/          # Modelos compilados
│   ├── routes/          # Rutas compiladas
│   ├── services/        # Servicios compilados
│   └── index.js         # Punto de entrada compilado
├── node_modules/        # Dependencias de Node.js
├── public/              # Archivos estáticos del frontend
│   └── index.html       # Interfaz de usuario
├── src/                 # Código fuente TypeScript
│   ├── controllers/     # Lógica de controladores
│   │   ├── itemController.ts
│   │   └── userController.ts
│   ├── middleware/      # Middleware de autenticación y errores
│   │   ├── auth.ts
│   │   └── errorHandler.ts
│   ├── models/          # Modelos de datos
│   │   ├── Item.ts
│   │   └── User.ts
│   ├── routes/          # Definición de rutas
│   │   ├── itemRoutes.ts
│   │   └── userRoutes.ts
│   ├── services/        # Servicios compartidos
│   │   ├── AuthService.ts
│   │   └── itemService.ts
│   └── index.ts         # Punto de entrada principal
├── package.json         # Configuración del proyecto
├── package-lock.json    # Lock de dependencias
├── README.md           # Documentación del proyecto
└── tsconfig.json       # Configuración de TypeScript
```

## Instalación

1. Clona el repositorio
2. Ejecuta `npm install`
3. Crea un archivo `.env` con:
   ```
   PORT=3000
   JWT_SECRET=tu_clave_secreta
   ```
4. Ejecuta `npm run build` para compilar TypeScript
5. Ejecuta `npm start` para iniciar el servidor

Para desarrollo: `npm run dev`

## Endpoints de la API

### Usuarios
- `POST /users/register` - Registra un nuevo usuario
- `POST /users/login` - Inicia sesión y obtiene token JWT

### Artículos
- `GET /items` - Obtiene todos los artículos (consulta opcional: ?search=termino)
- `POST /items` - Agrega un nuevo artículo (requiere autenticación)
- `PUT /items/:id` - Actualiza un artículo (requiere autenticación)
- `DELETE /items/:id` - Elimina un artículo (requiere autenticación)

## Despliegue

Despliega en Render con:
- Comando de Build: `npm install`
- Comando de Inicio: `node backend/index.js`

## Interfaz

Accede a la interfaz básica en la URL raíz después de iniciar el servidor.
http://localhost:3000
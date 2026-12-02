# GameUp 3.0 · Frontend

Aplicación React/Vite de catálogo y biblioteca personal, conectada a un backend desplegado en AWS EC2.

## Requisitos
- Node.js 22.12 o superior.
- npm.
- Conexión a Internet.
- Instancia EC2 en funcionamiento.

## Ejecución

```bash
npm ci
npm run dev
```

Abrir http://localhost:5173.

El frontend se conecta automáticamente al backend mediante HTTPS en https://23.23.191.229. No requiere Docker, Maven, MySQL ni túneles SSH en el computador local.

## Funcionalidades
- Catálogo de videojuegos con búsqueda y filtros.
- Registro e inicio de sesión.
- Autenticación mediante JWT y renovación de sesión con cookie HttpOnly.
- Biblioteca personal de videojuegos.
- Panel administrativo con operaciones CRUD.
- Restricciones de acceso según roles.
- Diseño responsivo.

## Arquitectura

React/Vite → HTTPS → Caddy → API Gateway → Microservicios Spring Boot → MySQL.

## Pruebas automatizadas

```bash
npm test
```

El repositorio incluye 11 pruebas automatizadas vigentes: 3 del cliente REST y 8 de filtros del catálogo.

Para verificar la compilación:

```bash
npm run build
```

## Configuración alternativa

Para utilizar un backend local, configurar VITE_DEV_API_TARGET=http://127.0.0.1:8080 en .env.development.local. Para AWS no es necesario crear este archivo.

## Repositorio backend

https://github.com/Tiznado01/GameUp-Backend

Proyecto académico de Desarrollo FullStack II — Duoc UC.

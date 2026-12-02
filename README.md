# GameUp 3.0 · Frontend

Versión React/Vite derivada del proyecto GameUp 2.0. Conserva diseño, páginas y responsividad. El catálogo, biblioteca y autenticación se conectan por HTTP a la API REST.

## Requisitos
- Node.js 22 o superior.
- Backend GameUp 3.0 disponible en `http://127.0.0.1:8080` (Docker local o túnel SSH a EC2).

## Uso
```bash
npm ci
cp .env.development.example .env.development.local  # Windows: copy ... ...
npm run dev
```
Abrir http://localhost:5173. Vite reenvía `/api` al Gateway con proxy, evitando CORS en el navegador y conservando la cookie de sesión en el origen local.

## Qué cambió desde E2
- Sin credenciales ni tokens persistentes en localStorage.
- La sesión se mantiene con cookie HttpOnly de refresh, y JWT de acceso solo en memoria.
- Inicio, catálogo y detalles consumen la API de videojuegos.
- Biblioteca consulta y modifica el servicio de biblioteca; requiere sesión.
- Vista `/admin` protegida para CRUD de videojuegos y consulta de usuarios.
- Visitantes pueden consultar el catálogo, no la biblioteca.

## Pruebas
`npm test` ejecuta **11 pruebas automatizadas nuevas** con el runner de Node. Los 21 tests Jasmine originales de E2 se conservaron en `test/legacy` pero **no se declaran vigentes**. Para pruebas de integración REST se usa `scripts/smoke_api.mjs` del backend, con los contenedores funcionando.

## Seguridad
El proxy de Vite y los tokens no sustituyen HTTPS para despliegues públicos. En EC2 se recomienda túnel SSH para presentaciones locales, con Gateway enlazado solo a 127.0.0.1. Nunca subas archivos `.env` con secretos.

# Sala de Encargados: frontend

SPA en Angular 15 del TP de Desarrollo de Software (UTN FRRo). Consume la API REST del repo
[backend-tpdsw](https://github.com/facuduran31/backend-tpdsw).

- **Propuesta, alcance e instalación completa (con Docker)**: [README del backend](https://github.com/facuduran31/backend-tpdsw#readme)
- **App publicada**: <https://tpdsw.duransystems.com>
- **Documentación del front**: [docs/](docs/README.md)

## Desarrollo

Requisitos:
- Node 18: es la versión que Angular 15 soporta oficialmente. Con versiones más nuevas también compila.
- La API corriendo en `http://localhost:3180` (ver el README del backend).

```bash
npm install
npm start          # ng serve en http://localhost:4280
```

| Script | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo en el puerto 4280 |
| `npm run build` | Build de producción en `dist/frontend` (usa `environment.prod.ts`: la API en `/api`, relativa) |
| `npm test` | Tests unitarios con Karma y Jasmine (`npm test -- --watch=false --browsers=ChromeHeadless` para una sola corrida) |
| `npm run e2e` | Tests end to end con Playwright. Necesita la API en 3180 y la primera vez `npx playwright install chromium` |

## Usuarios de demo

| Rol | Email | Contraseña |
|---|---|---|
| Encargado | `encargado@demo.com` | `salademo2026` |
| Docente | `docente@demo.com` | `salademo2026` |

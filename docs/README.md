# Documentación del frontend

La documentación general (propuesta, DER, API, despliegue y seguimiento) está en el
[backend](https://github.com/facuduran31/backend-tpdsw/blob/main/docs/README.md). Acá está lo propio del
front:

| Documento | Contenido |
|---|---|
| [Arquitectura](arquitectura.md) | Estructura, rutas y guards, flujo de login, componentes, servicios, modelo y dependencias |
| [Tests](tests.md) | Tests unitarios de componentes, e2e y evidencia de ejecución |

## Requisitos de la cátedra y dónde se cumplen (frontend)

| Requisito | Dónde |
|---|---|
| Framework de frontend | Angular 15 (NgModules) |
| CSS con biblioteca de componentes | Bootstrap 5 con el tema Lux (grilla, navbar) y Angular Material (tablas, formularios, diálogos) |
| Mobile first, 3 breakpoints | Grilla `col-12 col-md-* col-lg-*`; columnas secundarias de las tablas con `d-none d-md-table-cell`; navbar que colapsa con `navbar-expand-lg`. Revisado a 390, 768 y 1440 px |
| Manejo de eventos | `(click)`, `(keyup.enter)` en el login, `(change)` en el archivo de imagen, `(selectionChange)` en el filtro de estado |
| Manejo amigable de errores | `DialogService.errorGenerico()` muestra el mensaje que manda la API en un diálogo; el interceptor maneja la sesión vencida (401) en un solo lugar |
| Reactividad a estado | `*ngIf`/`*ngFor` sobre el estado del componente; el filtro recarga el listado; `mis-requerimientos` se suscribe a los parámetros de la URL |
| `@Input` | `CardComponent`: `id`, `titulo`, `descripciones`, `imagen`, que le pasa `ver-laboratorio` |
| `@Output` | `CardComponent.eliminar`: emite el id confirmado y `ver-laboratorio` lo borra y recarga |
| Al menos un servicio | Ocho servicios en `src/app/services/` |
| Modelos con clases, interfaces y tipos | Clase `Usuario` (con `esEncargado()`), interfaces (`Requerimiento`, `Laboratorio`, …) y tipos (`EstadoRequerimiento`, `TipoUsuario`, `TipoReserva`) en `src/app/model/` |
| Patrones de diseño | Inyección de dependencias y Singleton (servicios `providedIn: 'root'`), Observer (RxJS), cadena de interceptores HTTP, Facade (`DialogService` sobre `MatDialog`) |
| Test unitario de componente y e2e | [Tests](tests.md) |
| Login y protección de rutas por nivel | `verifyTokenDocente` y `verifyTokenEncargado` en `app-routing.module.ts` |
| Ambientes | `src/environment/environment.ts` (desarrollo) y `environment.prod.ts` (producción), reemplazados en `angular.json` |

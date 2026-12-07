# Arquitectura del frontend

SPA (single page application) en Angular 15 con NgModules: el navegador carga la aplicación una vez y
después Angular cambia de pantalla sin recargar, pidiéndole datos a la API REST.

## Estructura

```
src/
  environment/            environment.ts (desarrollo: API en http://localhost:3180) y environment.prod.ts (API relativa)
  app/
    app.module.ts         declara los componentes, importa Forms, HttpClient, Material y registra el interceptor
    app-routing.module.ts rutas y qué guard protege cada una
    guards/               login.guard.ts: verifyTokenDocente y verifyTokenEncargado
    interceptors/         auth.interceptor.ts: token en cada pedido y manejo del 401
    model/                clase Usuario, interfaces de cada entidad y tipos propios
    services/             un servicio por recurso de la API, más DialogService
    components/           pantallas y piezas reutilizables
```

| Componente | Para qué | Rol |
|---|---|---|
| `login` | Formulario de acceso; redirige al panel según el rol | Público |
| `panelencargados`, `paneldocentes` | Pantalla inicial de cada rol | Encargado / Docente |
| `navbar` | Menú según el rol y cierre de sesión | Logueado |
| `laboratorios`, `add-laboratorio` | Listado y alta o edición de laboratorios | Encargado |
| `ver-laboratorio`, `add-computadora`, `card` | Computadoras de un laboratorio, en tarjetas; alta o edición con imagen | Encargado |
| `maquinas-virtuales`, `add-maquina-virtual` | CRUD de máquinas virtuales | Encargado |
| `docentes`, `add-docente` | CRUD de usuarios | Encargado |
| `ver-requerimientos` | Listado de requerimientos con filtro por estado | Encargado |
| `ver-requerimiento` | Detalle (requerimiento + docente + laboratorio) y formulario para atender | Encargado |
| `mis-requerimientos` | Requerimientos del docente (en curso o historial), editar y cancelar | Docente |
| `add-requerimiento` | Registrar o editar un requerimiento | Docente |
| `confirm-dialog` | Diálogo de Material para avisos y confirmaciones | — |

## Comunicación entre componentes: `@Input` y `@Output`

```mermaid
flowchart LR
    P[ver-laboratorio] -- "@Input: id, titulo, descripciones, imagen" --> C[card]
    C -- "@Output eliminar(id)" --> P
    P -- "eliminarComputadora(id)" --> S[ComputadorasService]
    S -- "DELETE /api/computadoras/:id" --> API[(API)]
```

- El padre le **pasa datos** a la tarjeta con `[titulo]="..."` (`@Input`).
- La tarjeta pide confirmación y, si se confirma, **emite un evento** con `this.eliminar.emit(id)` (`@Output`).
- El padre lo escucha con `(eliminar)="borrarComputadora($event)"`, llama al servicio y recarga la lista.

La tarjeta no sabe nada de la API: solo avisa. Por eso se puede reusar y testear sola.

## Login, guard e interceptor

```mermaid
sequenceDiagram
    participant L as LoginComponent
    participant S as LoginService
    participant API as API
    participant G as Guard
    participant I as AuthInterceptor

    L->>S: login(email, password)
    S->>API: POST /api/login
    API-->>L: { token, usuarioAutenticado }
    L->>L: guarda token y legajo en localStorage, navega al panel del rol
    Note over G: al entrar a una ruta protegida
    G->>S: verifyToken()
    I->>API: GET /api/login/verify con Authorization: Bearer token
    API-->>G: usuario → new Usuario(...)
    G->>G: ¿tipoUsuario es el rol de la ruta? true : UrlTree('/')
```

- **Interceptor** (`AuthInterceptor`): es un middleware del `HttpClient`.
  - Antes de que salga cada pedido, clona la request (son inmutables) y le agrega `Authorization: Bearer <token>`.
  - Si una respuesta vuelve con 401 (sesión vencida), borra el token, avisa con un diálogo y vuelve al login.
  - Está una sola vez y vale para todos los servicios.
- **Guard** (`verificarRol`): es una función que el router ejecuta antes de activar una ruta.
  - Devuelve un `Observable<true | UrlTree>`: `true` deja pasar, y un `UrlTree` redirige.
  - El router espera ese Observable, así que la decisión la toma la respuesta del backend (`/verify`), no un dato guardado en el navegador.
- **La seguridad real está en la API.** El guard solo evita mostrar pantallas que el usuario no puede usar. Si alguien lo saltea, la API igual responde 401 o 403.

## Servicios y modelo

- Cada servicio envuelve las llamadas HTTP de un recurso: `LaboratorioService`, `ComputadorasService`, `MaquinasVirtualesService`, `DocentesService`, `RequerimientosService`, `ArchivosService` y `LoginService`.
- Los métodos devuelven `Observable`, y el componente se suscribe con `subscribe({ next, error })`.
- `DialogService` es una fachada sobre `MatDialog`:
  - `alert()` y `confirm()` devuelven una `Promise`, para escribir `if (await this.dialogService.confirm(...))`;
  - `errorGenerico(err)` muestra el `mensaje` que mandó la API.
- Los servicios son `providedIn: 'root'`: Angular crea una sola instancia y la inyecta en el constructor de quien la pide (inyección de dependencias).
- **Modelo:**
  - `tipos.ts` define tipos propios (`EstadoRequerimiento`, `TipoUsuario`, `TipoReserva`), uniones de textos que restringen los valores posibles y que el compilador controla.
  - Las interfaces describen la forma de los datos que llegan de la API.
  - `Usuario` es una clase porque además tiene comportamiento: `esEncargado()`.

## Responsive

Mobile first con la grilla de Bootstrap:
- por defecto cada bloque ocupa todo el ancho (`col-12`) y desde `md` (768 px) y `lg` (992 px) se reparten en columnas;
- las tablas tienen scroll horizontal propio y en el celular ocultan las columnas secundarias (`d-none d-md-table-cell`);
- el navbar se colapsa en un botón por debajo de `lg`.

## Dependencias

| Paquete | Para qué |
|---|---|
| `@angular/*` | Framework: componentes, router, formularios (`FormsModule`, `ngModel`), `HttpClient`, animaciones |
| `@angular/material` y `@angular/cdk` | Componentes de Material: tabla, campos, select, checkbox, botón, diálogo |
| `bootstrap` | Grilla y utilidades de CSS, y el JS del menú colapsable |
| `bootswatch` | Tema Lux de Bootstrap (la identidad visual). `src/tema.scss` arma el tema de Material con los mismos colores |
| `rxjs` | Observables: respuestas HTTP, `map`, `catchError`, `firstValueFrom` |
| `zone.js`, `tslib` | Requeridos por Angular |
| `karma`, `jasmine-core` y afines (dev) | Tests unitarios en el navegador |
| `@playwright/test` (dev) | Tests end to end |

## Despliegue

`npm run build` genera archivos estáticos en `dist/frontend`. En producción y en Docker los sirve nginx,
que además deriva `/api/` y `/uploads/` a la API. Por eso en `environment.prod.ts` la URL de la API es
relativa (`''`) y no hace falta CORS.
- La configuración de nginx para Docker está en [`nginx.conf`](../nginx.conf).
- La imagen se arma en dos etapas en el [`Dockerfile`](../Dockerfile): primero se compila con Node y después se copia el resultado a nginx.

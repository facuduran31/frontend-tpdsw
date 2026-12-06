# Tests del frontend

| Tipo | Herramienta | Comando | Necesita |
|---|---|---|---|
| Unitarios de componentes y servicios | Karma + Jasmine (Angular `TestBed`) | `npm test -- --watch=false --browsers=ChromeHeadless` | Chrome |
| End to end | Playwright | `npm run e2e` | La API en `http://localhost:3180` con los datos de demo; levanta `ng serve` sola |

## Unitarios

`TestBed` arma un módulo de Angular de prueba con el componente y sus dependencias. Las dependencias que
no interesan se reemplazan por **espías** (`jasmine.createSpyObj`), que devuelven lo que el test les indica
y registran cómo se las llamó.

**`CardComponent`** (`card.component.spec.ts`) prueba el `@Output`:
- Con `DialogService.confirm` espiado para que devuelva `true`, el click en «Eliminar» emite `eliminar` con el id de la tarjeta.
- Con `confirm` en `false` no emite nada.

**`LoginComponent`** (`login.component.spec.ts`), con `LoginService`, `Router` y `DialogService` espiados:
- un login correcto guarda el token y navega al panel del rol;
- un login fallido abre el diálogo de error.

El resto de los componentes y servicios tiene su test de creación con las dependencias provistas
(`HttpClientTestingModule`, `RouterTestingModule`, espías). En total son 28 tests.

## End to end

`e2e/flujo-requerimiento.spec.ts` usa la app como una persona, en un navegador real, contra la API y la base:

1. El docente de demo inicia sesión, registra una reserva de laboratorio y cierra sesión.
2. El encargado inicia sesión, filtra los requerimientos por «Pendiente» y abre el que creó el docente.
3. Lo atiende: estado «Atendido», un laboratorio y un comentario.
4. El detalle muestra el estado «Atendido».

`e2e/login.spec.ts` comprueba que la pantalla de login muestra el formulario.

## Evidencia de ejecución

Unitarios (`npx ng test --watch=false --browsers=ChromeHeadless`):

```
Chrome Headless 158.0.0.0 (Windows 10): Executed 28 of 28 SUCCESS (0.976 secs / 0.859 secs)
```

End to end, corridos contra la aplicación levantada con Docker compose desde un clon limpio de los dos repos:

```
Running 2 tests using 2 workers

  ok 2 e2e\login.spec.ts:3:5 › la pantalla de login muestra el formulario de acceso (711ms)
  ok 1 e2e\flujo-requerimiento.spec.ts:16:5 › el docente registra un requerimiento y el encargado lo atiende (4.2s)

  2 passed (5.3s)
```

Además, todas las pantallas se revisaron con capturas automáticas a 390, 768 y 1440 px de ancho, sin
desborde horizontal ni errores de JavaScript.

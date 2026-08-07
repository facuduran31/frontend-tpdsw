# Evidencia de tests

## Unitarios / componentes (`npm test`, Karma + Jasmine)

`src/app/components/login/login.component.spec.ts` cubre `LoginComponent`: creación del componente, guardado del token y redirección según el rol cuando el login es correcto, y apertura del modal de error cuando falla.

```
Chrome Headless: Executed 1 of 3 SUCCESS
Chrome Headless: Executed 2 of 3 SUCCESS
Chrome Headless: Executed 3 of 3 SUCCESS
TOTAL: 3 SUCCESS
```

El resto de los `.spec.ts` del proyecto son el boilerplate que genera `ng generate` (solo `should create`). Varios de ellos hoy fallan al correr la suite completa por falta de providers/declaraciones en el módulo de testing (por ejemplo `HttpClient` o `app-navbar` no declarados) — es una tarea pendiente completarlos, no afecta a los tests nuevos que sí corren aislados y en verde.

## End-to-end (`npm run e2e`, Playwright)

`e2e/login.spec.ts` levanta la app con `ng serve` y verifica que la pantalla de login renderice el formulario (título, campos de email/contraseña y botón de ingreso).

```
Running 1 test using 1 worker

  ok 1 e2e\login.spec.ts:3:5 › la pantalla de login muestra el formulario de acceso (2.2s)

  1 passed (28.0s)
```

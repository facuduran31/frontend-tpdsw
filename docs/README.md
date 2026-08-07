# Documentación

Índice de la documentación del proyecto frontend.

- [Propuesta e instalación](../README.md)
- [Evidencia de tests](./tests.md)

## Seguimiento de avances

El proyecto se cursó originalmente en grupo, pero los dos compañeros abandonaron la materia durante el cuatrimestre. Al quedar como trabajo individual, el seguimiento de avances y decisiones se lleva a través del historial de commits de este repositorio (`git log`) en lugar de actas de reunión.

## Estado funcional

- Login con JWT, con guard de rutas que redirige según el rol (Docente / Encargado).
- Pantallas de gestión para Encargado: laboratorios, computadoras (dependiente de laboratorio), máquinas virtuales, atención de requerimientos.
- Pantallas para Docente: registrar, editar, cancelar y listar sus propios requerimientos, filtrados por estado.

# Requisitos

Agrega aquí **qué** debe hacer el sistema desde la perspectiva de negocio y usuario, enlazado a la especificación en `docs/spec/`.

## Subcarpetas

| Carpeta | Contenido |
|---------|-----------|
| [`features/`](./features/) | Características y épicas (agrupaciones de valor). |
| [`user-stories/`](./user-stories/) | Historias de usuario con criterios de aceptación. |
| [`non-functional/`](./non-functional/) | Rendimiento, seguridad, accesibilidad, observabilidad, etc. |

## Trazabilidad

Cada ítem debería poder referenciar:

- Fragmentos de `docs/spec/` (visión, dominio, arquitectura).
- Características agrupadas en [`features/`](./features/README.md) (`FEAT-NNN`) cuando el alcance sea una capacidad de producto completa.
- Solicitudes de cambio o implementación cuando el trabajo esté acordado formalmente.

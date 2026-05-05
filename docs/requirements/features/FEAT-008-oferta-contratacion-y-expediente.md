# FEAT-008 Oferta, contratación y expediente del empleado

## Resumen

Cierra el ciclo de selección con **oferta formal**, **firma digital** de contratos donde aplique, y **almacenamiento** del expediente mínimo del nuevo empleado. Expresa el estado **contratado** con documentos y fechas clave, alineado a las reglas de transición de **Application** y **Offer**.

## Alcance

**Incluye**

- **Offer** vinculada a la solicitud; estados (pendiente, aceptada, rechazada, etc. según definición de producto).
- Transición a **Hire** / expediente (**EmployeeRecord** o equivalente) con metadatos de documentos.
- Integración con proveedor de **firma digital** como adaptador (credenciales por organización cuando corresponda).

**No incluye**

- Paquete legal/compliance exhaustivo (RGPD, leyes laborales locales): **fase posterior** ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md)).
- Sustituir al DPO o registros de tratamiento completos.

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — fase 4 “Selección y contratación”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `Offer`, Hire/EmployeeRecord, reglas de contratación y coherencia de estados.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Oferta, Contratación, Firma digital, Expediente del empleado.

## Estado

En análisis

# FEAT-012 Internacionalización de la interfaz (ES / EN)

## Resumen

La interfaz del producto está disponible en **español e inglés** desde el inicio: cadenas externalizadas, claves de traducción estables y terminología alineada al [**glosario de dominio**](../../spec/glosario-dominio.md) en ambos idiomas. Reduce fricción para equipos y candidatos en mercados bilingües.

## Alcance

**Incluye**

- Recursos i18n (p. ej. `es` / `en`) sin texto hardcodeado en un solo idioma en componentes compartidos ([`frontend-react.md`](../../spec/architecture/frontend-react.md)).
- Conmutador de idioma o detección inicial según decisión de UX (a documentar en historias).
- Revisión de copy para gramática y concordancia (evitar concatenaciones que rompan una de las lenguas).

**No incluye**

- Localización completa de contenido generado por usuarios (descripciones de vacantes): puede seguir en el idioma de creación salvo regla explícita.

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/vision-y-alcance.md`](../../spec/vision-y-alcance.md) — i18n ES + EN en alcance.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — equivalencias y notas de UI.
- [`../../spec/architecture/frontend-react.md`](../../spec/architecture/frontend-react.md) — convenciones i18n.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — criterio 6 (ES + EN en nuevas cadenas).

## Estado

En análisis

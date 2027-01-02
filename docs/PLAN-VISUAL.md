# Plan visual del sitio (2027-01-01)

Motivo: un experto en marketing digital revisó el sitio: mucho texto y poca imagen. Medido en `main` a 390 px: 31 de 47 páginas sin ninguna imagen de contenido.

| Fase | Alcance | Estado |
|---|---|---|
| 1 | Portada, `/servicios/` y diez páginas de servicio: capturas, diagramas, retratos, texto plegado. «Más de 15 años» | PUBLICADA el 2027-01-01 (v7) |
| 2 | 12 guías y 8 artículos: un diagrama por pieza y tarjetas ilustradas. `/jonathan-osorio/` más corta. Resto de `/servicios/`. Color de acento azul | PUBLICADA el 2027-01-02 (v8) |
| 3 | Capturas reales de Software ITSM y Krystal (hoy ilustraciones) y recorridos cortos en video de los prototipos | Descartada por Jona (2027-01-02): se quedan las ilustraciones |
| 4 | Medir: clics a WhatsApp, lectura y consultas por página, contra el punto de partida | Eventos listos en el código (docs/ANALITICA.md) |

Reglas: capturas sin clientes ni datos personales y marcadas como ejemplo; diagramas sin cifras inventadas; las imágenes de Jonathan hechas con IA no van en el sitio (solo retratos reales);
la respuesta corta de cada sección queda visible y el resto en `<details>`. Datos y componentes: `src/data/visuales.ts` y docs/DISENO.md.

## Color de acento (Jona eligió AZUL, 2027-01-01)
Dorado = marca, criterio y dirección (logo, botones principales, consultoría, Jonathan). Azul (`accent-*`) = software construido. Reglas de uso en docs/DISENO.md › «Color de acento».

## Diagramas de lectura
Cada guía y cada artículo publicado tiene un diagrama en `src/data/visuales-lectura.ts` (el build falla si a un artículo publicado le falta; en guías falla `npm run check`).
El Markdown no cambia: el diagrama sustituye en pantalla el bloque `replaces` y `llms-full.txt` conserva el texto.

## Medido en la fase 2 (390 px)
`/jonathan-osorio/`: 2466 → 1624 palabras, 35 → 28 pantallas.

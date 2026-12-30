---
title: 'Deuda técnica: por qué cada cambio en tu software tarda más'
seoTitle: 'Deuda técnica explicada para gerentes'
description: 'Qué es la deuda técnica, cómo reconocerla sin saber programar, cuándo conviene pagarla y qué responder cuando tu equipo pide tiempo para «refactorizar».'
ogDescription: 'Lo que antes tomaba una semana ahora toma un mes. Qué es la deuda técnica y cómo decidir cuándo pagarla.'
summary: 'La deuda técnica es el trabajo extra que cuesta cada cambio porque el software se construyó con atajos o envejeció sin mantenimiento. Se nota cuando cambios simples tardan cada vez más. No hay que pagarla toda: se paga primero en las partes que cambian seguido, en cuotas pequeñas y junto con el trabajo normal.'
category: direccion
publishedAt: 2026-12-30
keywords:
  - deuda técnica
  - qué es deuda técnica
  - refactorizar software
  - software lento de modificar
  - mantenimiento de software
relatedServices:
  - modernizacion-de-sistemas
  - cto-externo
relatedGuides:
  - cuanto-cuesta-desarrollar-software-a-medida-en-colombia
  - como-evaluar-la-tecnologia-de-tu-empresa
relatedPosts:
  - indicadores-de-tecnologia-para-la-gerencia
  - due-diligence-tecnologica
  - por-que-sube-la-factura-de-la-nube
sources:
  - title: 'Martin Fowler: Technical Debt'
    url: https://martinfowler.com/bliki/TechnicalDebt.html
  - title: 'DORA: métricas de entrega de software'
    url: https://dora.dev/guides/dora-metrics/
whatsappMessage: 'Hola Nithios, leí el artículo sobre deuda técnica y creo que nuestro software tiene ese problema.'
---

Pides agregar un campo a un formulario. Hace dos años eso tomaba dos días. Hoy te dicen tres semanas y nadie logra explicarte por qué.

No es necesariamente pereza ni mala fe. Puede que tu software esté pagando intereses.

## Qué es la deuda técnica, en términos de dinero

La metáfora es de Ward Cunningham, un programador estadounidense, y Martin Fowler la [explica con números sencillos](https://martinfowler.com/bliki/TechnicalDebt.html). Supón que una función debería tomar cuatro días, pero por el desorden del código toma seis.

- Los **dos días extra son el interés**. Los pagas en cada cambio.
- Ordenar esa parte del código es el **capital**. Digamos, cinco días.

Con un solo cambio por delante, no vale la pena ordenar. Si vienen diez, seguir pagando intereses es el peor negocio posible. **La deuda técnica no es un asunto de pureza del código, sino una decisión financiera** que alguien está tomando por ti sin contártela.

## De dónde sale

- **Atajos a propósito.** «Lo hacemos rápido para llegar al lanzamiento y luego lo arreglamos.» Es legítimo si el «luego» tiene fecha.
- **Atajos sin saberlo.** El equipo no conocía una mejor forma.
- **El paso del tiempo.** Tecnologías que dejaron de recibir actualizaciones, aunque el código fuera bueno.
- **El negocio cambió.** El sistema se diseñó para una sede y ahora hay ocho.

La última no es culpa de nadie, y es una señal de que la empresa creció.

## Cómo reconocerla sin leer código

Estas son las señales que puede ver un gerente:

1. Cambios parecidos toman cada vez más tiempo.
2. Al arreglar algo, se daña otra cosa que no tenía relación aparente.
3. Hay partes del sistema que «es mejor no tocar».
4. Solo una persona puede modificar cierto módulo.
5. Las publicaciones se hacen de noche, con miedo y con todo el equipo despierto.
6. Una persona nueva tarda meses en ser útil.

Si quieres un dato en lugar de una sensación, pide dos. El programa de investigación DORA los usa para medir equipos de software: [cuánto tarda un cambio en llegar a producción y qué proporción de las publicaciones obliga a una corrección inmediata](https://dora.dev/guides/dora-metrics/). Lo que importa es la tendencia de tu propio equipo, no compararte con otra empresa.

## Qué deuda pagar y cuál dejar quieta

No toda la deuda merece pagarse. Un módulo feo que nadie toca desde hace años no cobra intereses. Cruza dos preguntas:

| | Cambia seguido | Casi nunca cambia |
| --- | --- | --- |
| **Está en mal estado** | Pagar primero | Dejar quieto y vigilar |
| **Está en buen estado** | Cuidar | No tocar |

Hay una excepción que salta la fila: **la deuda que también es un riesgo de seguridad**. Un componente sin soporte, expuesto a internet, se atiende aunque nadie lo modifique.

## «Hay que hacerlo todo de nuevo»: cuándo desconfiar

Tarde o temprano alguien propone reescribir el sistema desde cero. A veces tiene razón. Pero la reescritura completa tiene una trampa: el sistema viejo contiene años de reglas y excepciones que nadie documentó, y durante meses pagas dos sistemas mientras el negocio espera.

Antes de aprobarla, pregunta:

- ¿Qué parte concreta nos frena, y se puede reemplazar solo esa?
- ¿Qué recibe el negocio en los primeros tres meses?
- ¿Cómo operamos mientras tanto?
- ¿Qué vamos a hacer distinto para no llegar al mismo punto?

Reemplazar por partes, manteniendo el sistema en operación, suele ser menos vistoso y más seguro. Es el enfoque que explicamos en [modernización de sistemas](/servicios/modernizacion-de-sistemas/).

## Qué responder cuando el equipo pide tiempo

«Necesitamos un mes para refactorizar» es una petición difícil de aprobar porque no dice qué compras. Pide que la traduzcan así:

> Si invertimos **[X días]** en ordenar **[esta parte]**, los próximos cambios de **[este tipo]**, que hoy toman **[tanto]**, tomarán **[tanto]**. Sabremos si funcionó cuando **[medida]**.

Si pueden llenarlo, tienes una inversión que evaluar. Si no pueden, todavía no saben qué quieren arreglar.

Del otro lado, la gerencia también tiene una tarea: no aprobar solo lo que se ve. Un equipo que únicamente recibe presupuesto para funciones nuevas va a acumular deuda, por bueno que sea.

## La forma sana de pagarla

Fowler recomienda hacerlo **de a poco, en las partes que se modifican con frecuencia**: cada vez que se toca una zona, se deja un poco mejor. Los intereses bajan justo donde más pesaban y el negocio no se detiene.

En la práctica, tres acuerdos bastan:

1. **Una cuota fija.** Una parte de la capacidad de cada ciclo se reserva para mantenimiento, y no se negocia cada mes.
2. **Una lista visible.** Las deudas importantes, con lo que cuesta mantenerlas, en un lugar que la gerencia pueda leer.
3. **Atajos con fecha.** Se permiten, siempre que quede escrito cuándo se corrigen.

Si no tienes a nadie que traduzca entre el equipo técnico y la gerencia, ese es justamente el papel de un [CTO externo](/servicios/cto-externo/). Y si sospechas que tu software ya cobra demasiados intereses, [cuéntanos qué está pasando](/contacto/).

---
title: 'Ocho indicadores de tecnología que una gerencia sí puede usar'
seoTitle: 'Indicadores de tecnología para la gerencia'
description: 'Ocho indicadores de TI que un gerente puede entender y usar: continuidad, entrega, costo, seguridad y adopción. Qué preguntan, cómo medirlos y qué evitar.'
ogDescription: 'Menos «99,9 % de disponibilidad» y más decisiones. Ocho indicadores de tecnología para la mesa de gerencia.'
summary: 'Un buen tablero de tecnología para la gerencia cabe en una página y responde cinco preguntas: si el negocio puede operar, si los cambios llegan a tiempo, cuánto cuesta atender a cada cliente, qué tan expuestos estamos y si la gente usa lo que pagamos. Ocho indicadores bastan, siempre que cada uno tenga responsable, tendencia y una decisión asociada.'
category: direccion
publishedAt: 2026-12-30
keywords:
  - indicadores de tecnología
  - KPI de TI para gerencia
  - indicadores de gestión de TI
  - métricas DORA
  - tablero de tecnología
relatedServices:
  - cto-externo
  - consultoria-tecnologica
  - miembro-de-junta-directiva-tecnologia
relatedGuides:
  - que-es-un-cto
  - preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva
relatedPosts:
  - por-que-sube-la-factura-de-la-nube
  - deuda-tecnica-explicada-para-gerentes
  - que-hacer-si-hackean-tu-empresa
sources:
  - title: 'DORA: métricas de entrega de software'
    url: https://dora.dev/guides/dora-metrics/
  - title: 'FinOps Foundation: principios'
    url: https://www.finops.org/framework/principles/
  - title: 'CISA: guía #StopRansomware'
    url: https://www.cisa.gov/stopransomware/ransomware-guide
whatsappMessage: 'Hola Nithios, leí el artículo sobre indicadores de tecnología y quiero armar el tablero de mi empresa.'
---

El informe mensual de sistemas dice que hubo 99,9 % de disponibilidad, 412 solicitudes atendidas y 18.000 ataques bloqueados. Todos asienten. Nadie decide nada.

Esas cifras describen actividad. Un indicador útil para la gerencia hace otra cosa: **cuando se mueve, alguien cambia una decisión**.

## La prueba que debe pasar un indicador

Antes de llevar una cifra a la mesa, pásala por tres preguntas:

1. ¿La entiende alguien de ventas sin explicación?
2. ¿Se puede comparar con el mes anterior?
3. Si empeora, ¿sabemos qué haríamos?

«Ataques bloqueados» reprueba la tercera. Si el mes próximo son 25.000, ¿es bueno o malo?

## ¿Podemos operar?

**1. Horas de operación afectadas.** No la disponibilidad del servidor, sino el tiempo en que ventas, caja o despacho no pudieron trabajar por culpa de la tecnología. El 99,9 % suena perfecto y permite unos 43 minutos de caída al mes; si ocurren un sábado al mediodía en un comercio, no lo fue.

**2. Días desde la última restauración probada.** Cuántos días han pasado desde que alguien recuperó de verdad una copia de seguridad de un sistema crítico. La agencia estadounidense CISA recomienda [probar con regularidad la disponibilidad y la integridad de las copias](https://www.cisa.gov/stopransomware/ransomware-guide). Si la respuesta es «nunca», acabas de encontrar la prioridad del mes.

## ¿Entregamos a tiempo?

**3. Tiempo de un cambio, de la aprobación al uso.** Desde que la gerencia dice «sí» hasta que las personas lo usan. Incluye las esperas, que casi siempre pesan más que el trabajo.

**4. Cambios que hubo que corregir de urgencia.** Qué proporción de las publicaciones necesitó un arreglo inmediato.

Los dos se leen juntos. Son la versión para gerencia de las [métricas de DORA](https://dora.dev/guides/dora-metrics/), un programa de investigación sobre equipos de software que mide a la vez velocidad e inestabilidad. Mirar solo la velocidad premia publicar con errores; mirar solo los errores premia no publicar nada.

## ¿Gastamos bien?

**5. Costo de tecnología por unidad de negocio.** Por pedido, por estudiante, por cliente activo: la unidad que tenga sentido para ti. El gasto total no dice si eres eficiente. Uno de los [principios de FinOps](https://www.finops.org/framework/principles/), la disciplina que gestiona este gasto, es que el valor de negocio guíe las decisiones. Para la parte de infraestructura, mira [por qué sube la factura de la nube](/blog/por-que-sube-la-factura-de-la-nube/).

**6. Licencias pagadas y no usadas.** Usuarios que no entraron en el último mes sobre el total que pagas. Es el indicador que más rápido se convierte en ahorro.

## ¿Estamos expuestos?

**7. Accesos críticos sin protección.** Cuántas cuentas de administrador, correo de directivos o acceso remoto no tienen segundo factor de verificación, más las cuentas activas de personas que ya se fueron. La meta es cero, así que no requiere interpretación.

## ¿La gente usa lo que compramos?

**8. Adopción real.** Personas que hacen su trabajo en el sistema sobre las que deberían hacerlo. No cuentes inicios de sesión: cuenta pedidos creados, casos cerrados, visitas registradas. Un sistema terminado que nadie usa es un proyecto fallido con acta de entrega.

## El tablero en una página

| Indicador | Responsable | Si empeora, se decide |
| --- | --- | --- |
| Horas de operación afectadas | Tecnología | Qué sistema se refuerza primero |
| Días desde la última restauración | Tecnología | Fecha de la próxima prueba |
| Tiempo de aprobación a uso | Tecnología y negocio | Qué espera se elimina |
| Cambios corregidos de urgencia | Tecnología | Si se frena para estabilizar |
| Costo por unidad de negocio | Finanzas y tecnología | Qué se ajusta o renegocia |
| Licencias sin uso | Cada área | Cuáles se cancelan |
| Accesos sin protección | Tecnología | Quién lo corrige esta semana |
| Adopción | Área usuaria | Capacitar, simplificar o retirar |

Fíjate en la segunda columna. **La mitad de estos indicadores no depende solo de sistemas.** Un tablero de tecnología que culpa siempre a la misma área está mal diseñado.

## Tres errores que arruinan un buen tablero

- **Convertir el indicador en meta.** DORA lo advierte: si exiges cierto número de publicaciones, vas a recibir ese número, no mejores resultados.
- **Comparar equipos entre sí.** Quien mantiene un sistema de veinte años no compite con quien empezó ayer. Compara a cada uno con su propio mes anterior.
- **Medir con más esfuerzo del que ahorras.** Si el tablero toma tres días al mes, sobran indicadores. Empieza con estimaciones honestas y afina después.

## Cómo empezar sin comprar nada

Elige tres de los ocho, los que más incomodidad te generaron al leerlos. Mídelos a mano durante tres meses, en una hoja de cálculo. Si en ese tiempo ninguno provocó una decisión, cámbialos por otros.

Cuando el tablero esté estable, ocho renglones y su tendencia son suficientes para una junta directiva. Las [preguntas sobre IA y ciberseguridad](/guias/preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva/) completan esa conversación.

Definir estos indicadores, medirlos y defenderlos ante la gerencia es parte del trabajo de un [CTO externo](/servicios/cto-externo/). Si hoy nadie ocupa ese lugar en tu empresa, [conversemos](/contacto/).

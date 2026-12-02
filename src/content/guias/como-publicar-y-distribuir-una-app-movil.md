---
title: 'Cómo publicar, distribuir y gestionar una app móvil'
seoTitle: 'Cómo publicar y distribuir una app móvil'
description: 'Cómo publicar una app en App Store y Google Play, probarla antes del lanzamiento, distribuirla solo dentro de tu empresa y gestionarla después de publicada.'
ogDescription: 'Tiendas públicas, pruebas beta, distribución privada para empresas y lo que exige una app después de publicada.'
summary: 'Una app móvil se distribuye por tres caminos: las tiendas públicas App Store y Google Play, los canales de prueba antes del lanzamiento y la distribución privada para los empleados de una empresa. Cuando no hace falta una tienda, una aplicación web progresiva puede instalarse desde el navegador. Después de publicarla, la app necesita versiones, actualizaciones, monitoreo y soporte para seguir disponible.'
publishedAt: 2026-12-02
keywords:
  - distribución de aplicaciones móviles
  - gestión de aplicaciones móviles
  - cómo publicar una app en Google Play
  - cómo publicar una app en la App Store
  - distribución privada de apps para empresas
  - pruebas beta de una app
relatedServices:
  - desarrollo-de-aplicaciones-moviles
  - desarrollo-de-plataformas-web
  - modernizacion-de-sistemas
relatedGuides:
  - cuanto-cuesta-desarrollar-una-app-en-colombia
  - como-elegir-una-empresa-de-desarrollo-de-software-en-colombia
  - cuanto-cuesta-desarrollar-software-a-medida-en-colombia
faqs:
  - question: '¿Cuánto se demora la revisión de una app en las tiendas?'
    answer: 'No hay un plazo fijo que puedas dar por garantizado: depende de cada tienda, del momento y de si la app cumple a la primera sus reglas. Por eso conviene enviar la primera versión con margen antes de cualquier fecha comercial y no anunciar el lanzamiento hasta que la app esté aprobada y visible en la tienda.'
  - question: '¿Qué hago si Apple o Google rechazan mi app?'
    answer: 'Lee con cuidado el motivo y la regla que citan, corrige lo que piden y vuelve a enviarla. Revisa antes de cada envío los puntos que suelen causar problemas: información de privacidad incompleta, credenciales de prueba que no funcionan, funciones que fallan durante la revisión y descripciones que no coinciden con lo que hace la app.'
  - question: '¿Qué información de privacidad piden las tiendas para publicar una app?'
    answer: 'Ambas piden una política de privacidad y una declaración de los datos que la app recoge, para qué los usa y si los comparte, incluidos los que recogen librerías de terceros como analítica o publicidad. En Google Play es la sección de seguridad de los datos; en la App Store, los detalles de privacidad de la app. Deben coincidir con lo que la app hace en realidad.'
  - question: '¿Cada cuánto hay que actualizar una app publicada?'
    answer: 'No hay una frecuencia única. Hay que actualizarla cuando se corrigen errores, cuando se agregan mejoras y, sobre todo, cuando Apple o Google cambian sus requisitos o lanzan nuevas versiones de sus sistemas. Una app que pasa mucho tiempo sin actualizarse corre el riesgo de dejar de estar disponible para usuarios nuevos o de fallar en teléfonos recientes.'
  - question: '¿Hay que responder las reseñas de una app en las tiendas?'
    answer: 'Conviene hacerlo. Las reseñas son una fuente directa de errores y de ideas de mejora, y una respuesta clara muestra a otros usuarios que la app tiene quién la cuide. Define quién en tu empresa las revisa, cómo se registran los problemas que reportan y cuándo se avisa al usuario que el error ya se corrigió.'
whatsappMessage: 'Hola Nithios, leí la guía sobre cómo publicar una app y necesito ayuda para publicar o gestionar la de mi empresa.'
---

Terminar de programar una app no es lo mismo que tenerla en manos de sus usuarios. Entre una cosa y otra hay cuentas, pruebas, revisiones de las tiendas, declaraciones de privacidad y decisiones sobre cómo llegará la app a cada persona. Esta guía explica cómo se publica y distribuye una app móvil y qué exige gestionarla después, para que una empresa en Colombia sepa qué preguntar y qué dejar por escrito con quien la desarrolle.

## ¿Cuáles son las formas de distribuir una app móvil?

Una app móvil se distribuye por **tiendas públicas, canales de prueba, distribución privada para empresas o como aplicación web progresiva**. El canal correcto depende de quién debe instalarla, no de la tecnología con que se construyó.

| Canal | Para quién | Pasa por revisión de la tienda | Conviene cuando |
| --- | --- | --- | --- |
| App Store y Google Play | Cualquier persona | Sí | La app es para clientes o para el público |
| Pruebas beta | Un grupo invitado | Según el tipo de prueba | Quieres validar antes del lanzamiento |
| Distribución privada | Empleados de una organización | En Apple, sí; en Google, según su política vigente | La app es solo para uso interno |
| Web progresiva (PWA) | Quien abra el enlace | No | El uso es ocasional y no necesitas tiendas |

Muchas apps usan varios canales a la vez: se prueban con un grupo cerrado, se publican en las tiendas y comparten el mismo backend con una versión web.

## ¿Qué necesitas para publicar en App Store y Google Play?

Para publicar necesitas **cuentas de desarrollador a nombre de tu empresa**, una app que cumpla las reglas de cada tienda y la información que exigen sobre privacidad. Antes del primer envío, ten listo esto:

- **Las cuentas**: el [Apple Developer Program](https://developer.apple.com/programs/) para la App Store y una cuenta de Google Play Console para Android. Que queden a nombre de tu empresa, no de una persona ni del proveedor, es lo que te permite cambiar de equipo sin perder la app.
- **La ficha de la tienda**: nombre, descripción, capturas, ícono, categoría y datos de soporte. Debe describir lo que la app hace de verdad.
- **La declaración de privacidad**: Google Play exige completar la [sección de seguridad de los datos](https://support.google.com/googleplay/android-developer/answer/10787469?hl=es-419) para cada app, y la App Store pide los [detalles de privacidad de la app](https://developer.apple.com/app-store/app-privacy-details/) y una política de privacidad. Ambas incluyen los datos que recogen librerías de terceros.
- **La eliminación de cuentas**: si la app permite crear una cuenta, [Apple](https://developer.apple.com/support/offering-account-deletion-in-your-app/) y [Google Play](https://support.google.com/googleplay/android-developer/answer/13327111?hl=es-419) exigen que el usuario pueda pedir que se elimine desde la app, y Google pide además un enlace web para hacerlo.
- **Acceso para los revisores**: usuario y datos de prueba que funcionen, para que puedan recorrer la app completa.

Apple publica sus reglas en las [directrices de revisión de la App Store](https://developer.apple.com/app-store/review/guidelines/). Leerlas antes de diseñar evita rechazos por cosas que ya estaban decididas.

## ¿Cómo se prueba una app antes de lanzarla?

Una app se prueba con usuarios reales **antes de publicarla, usando los canales de prueba de cada tienda**. Así se encuentran errores en teléfonos y redes que el equipo de desarrollo no tiene.

- **En Google Play**, la consola ofrece [pruebas internas, cerradas y abiertas](https://support.google.com/googleplay/android-developer/answer/9845334?hl=es-419). Google recomienda empezar con una prueba interna y ampliarla después a un grupo cerrado; la prueba abierta llega a más personas y muestra la versión de prueba en Google Play.
- **En Apple**, [TestFlight](https://developer.apple.com/testflight/) permite invitar a probadores internos del equipo y externos por correo o enlace. Para los externos, la primera versión pasa antes por la revisión de Apple.

Una buena prueba beta tiene un objetivo claro: qué tareas deben completar los probadores, en qué equipos y cómo reportan lo que falla.

## ¿Cómo distribuir una app solo dentro de tu empresa?

Una app interna puede llegar solo a los empleados **sin aparecer en las búsquedas de las tiendas**. Es la opción para apps de inspección, inventario, ventas en campo o procesos internos.

- **En Android**, Google permite publicar [apps privadas para una organización](https://support.google.com/googleplay/work/answer/6145139?hl=es-419) a través de Google Play administrado. La empresa las instala en los equipos con su herramienta de gestión de dispositivos (EMM, la consola que administra los celulares corporativos).
- **En iOS**, Apple ofrece las [apps personalizadas](https://developer.apple.com/custom-apps/) con distribución privada: pasan por revisión, la organización las ve en Apple Business o Apple School Manager y las entrega con gestión de dispositivos (MDM) o con códigos de canje. La distribución privada se elige antes de que la app sea aprobada.

Este camino exige que tu empresa tenga sus cuentas de Apple y Google para empresas en orden, y una persona que administre quién recibe la app.

## ¿Cuándo basta una aplicación web progresiva?

Una aplicación web progresiva (PWA) basta cuando **tus usuarios entran de vez en cuando y la app no necesita funciones avanzadas del teléfono**. Se abre desde un enlace, puede instalarse en la pantalla de inicio y se actualiza sin pasar por las tiendas.

Sus límites aparecen cuando necesitas presencia en las tiendas, acceso profundo al hardware o un trabajo sin conexión exigente. Si tu operación ya vive en una [plataforma web](/servicios/desarrollo-de-plataformas-web/), hacerla cómoda en el celular puede ser el primer paso antes de invertir en una app instalable.

## ¿Cómo se gestiona una app después de publicarla?

Gestionar una app es **mantenerla disponible, segura y útil mientras cambian los teléfonos, las reglas y tu negocio**. Estas son las tareas que no se pueden dejar al azar:

1. **Versiones y lanzamientos**: cada actualización lleva un número de versión, notas de cambios y, cuando conviene, un lanzamiento gradual para detectar problemas antes de que lleguen a todos.
2. **Requisitos de las tiendas**: Google Play exige que las apps nuevas y sus actualizaciones [apunten a una versión reciente de Android](https://developer.android.com/google/play/requirements/target-sdk); las que se quedan atrás dejan de estar disponibles para usuarios nuevos con sistemas más recientes. Apple también publica sus [requisitos vigentes y próximos](https://developer.apple.com/news/upcoming-requirements/) para enviar apps.
3. **Monitoreo**: registro de errores y cierres inesperados, rendimiento del backend y alertas cuando algo falla.
4. **Soporte**: un canal claro para los usuarios, respuesta a las reseñas y un responsable de priorizar las correcciones.
5. **Accesos y renovaciones**: quién administra las cuentas, los certificados y las suscripciones de servicios de terceros, y cuándo vencen.

Estas tareas tienen costo y hay que preverlo desde el presupuesto; lo explicamos en la guía sobre [cuánto cuesta desarrollar una app en Colombia](/guias/cuanto-cuesta-desarrollar-una-app-en-colombia/).

## ¿Qué errores evitar al publicar y gestionar una app?

Estos errores son comunes y casi todos se evitan con decisiones tomadas al inicio del proyecto:

- **Publicar en la cuenta del proveedor** y descubrir, al cambiar de equipo, que la app no es de tu empresa.
- **Declarar mal los datos** que recoge la app o sus librerías, lo que provoca rechazos o retiros.
- **Lanzar sin prueba beta** y conocer los errores por las reseñas.
- **Fijar la fecha de lanzamiento** sin dejar margen para la revisión de las tiendas.
- **Dejar la app sin mantenimiento** hasta que una tienda la marca como desactualizada.
- **No tener acceso al código ni a las cuentas** cuando el desarrollador original ya no está. Si heredaste una app en esa situación, una [modernización de sistemas](/servicios/modernizacion-de-sistemas/) empieza por recuperar el control.

En Nithios acompañamos la publicación y la evolución de las apps que construimos dentro de nuestro servicio de [desarrollo de aplicaciones móviles](/servicios/desarrollo-de-aplicaciones-moviles/): cuentas a nombre de tu empresa, pruebas antes del lanzamiento y un plan de mantenimiento acordado. Si tienes una app por publicar o una que nadie está cuidando, [escríbenos](/contacto/) y revisamos por dónde empezar.

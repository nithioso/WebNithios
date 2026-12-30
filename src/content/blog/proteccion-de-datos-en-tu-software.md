---
title: 'Ley 1581 y tu software: qué debe poder hacer con los datos personales'
seoTitle: 'Ley 1581: qué debe cumplir tu software'
description: 'Qué exige la Ley 1581 de 2012 a tu software, app o CRM en Colombia: autorización, consultas, borrado, seguridad y proveedores. Lista para revisarlo.'
ogDescription: 'La política de datos no basta si el sistema no puede cumplirla. Qué debe poder hacer tu software.'
summary: 'Cumplir la Ley 1581 no es solo publicar una política. Tu software debe poder probar cuándo y para qué autorizó cada persona, encontrar todos sus datos, corregirlos o suprimirlos cuando corresponda, limitar quién los ve y dejar registro. Si responder una consulta exige buscar a mano en cinco sistemas, los plazos legales están en riesgo.'
category: seguridad
draft: true
publishedAt: 2026-12-30
keywords:
  - ley 1581 de 2012 software
  - protección de datos personales en aplicaciones
  - habeas data empresas
  - autorización de tratamiento de datos
  - requisitos de privacidad en software
relatedServices:
  - desarrollo-de-plataformas-web
  - modernizacion-de-sistemas
  - consultoria-tecnologica
relatedGuides:
  - como-evaluar-la-tecnologia-de-tu-empresa
  - como-publicar-y-distribuir-una-app-movil
relatedPosts:
  - que-hacer-si-hackean-tu-empresa
  - politica-de-uso-de-ia-en-la-empresa
  - integrar-facturacion-electronica-con-tu-software
sources:
  - title: 'Ley 1581 de 2012, texto completo'
    url: https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=49981
  - title: 'SIC: Circular Externa 002 de 2024 sobre IA y datos personales'
    url: https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=161918
  - title: 'SIC: guía para la gestión de incidentes de seguridad en datos personales (2020)'
    url: https://www.ambitojuridico.com/sites/default/files/BancoMedios/Archivos/guia_gestion_incidentes_dic21_2020.pdf
disclaimer: 'Es información general, no asesoría legal: valida tu caso con un abogado.'
whatsappMessage: 'Hola Nithios, leí el artículo sobre la Ley 1581 y quiero revisar cómo maneja los datos nuestro software.'
---

Muchas empresas tienen una política de tratamiento de datos impecable y un sistema incapaz de cumplirla. La política dice «puedes solicitar la supresión de tus datos». El sistema no tiene cómo borrarlos.

Este artículo traduce la [Ley 1581 de 2012](https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=49981) a funciones concretas que tu software, tu app o tu CRM debería tener.

## De la ley al software: la traducción

| La ley dice | Tu software debe poder |
| --- | --- |
| El tratamiento requiere consentimiento previo, expreso e informado | Guardar quién autorizó, cuándo, para qué y con qué texto |
| Los datos se usan para una finalidad legítima e informada | Marcar cada dato o contacto con su finalidad y respetarla |
| La persona puede conocer, actualizar y rectificar | Encontrar y mostrar todo lo que hay sobre alguien |
| Puede revocar la autorización o pedir la supresión | Borrar o anonimizar sin dañar el resto del sistema |
| Se deben evitar accesos no autorizados | Dar permisos por rol y registrar quién consultó qué |

Suena razonable en una tabla. Lo difícil es hacerlo cuando los datos de una misma persona están en el CRM, la facturación, una hoja de cálculo y el correo de tres vendedores.

## La autorización: una casilla no es una prueba

La ley pide autorización previa, expresa e informada, y le da a la persona el derecho a solicitar prueba de ella. Una casilla que se marca y no deja rastro no sirve para eso.

Por cada autorización conviene guardar:

- La **identidad** de la persona y el medio por el que autorizó.
- La **fecha y hora**.
- La **versión exacta del texto** que vio. Las políticas cambian; tienes que saber cuál aceptó.
- La **finalidad**: una para prestar el servicio, otra para enviar publicidad. Si van juntas, la persona no puede aceptar una sin la otra.

Las casillas ya marcadas son una mala idea. Es difícil llamar «expreso» a algo que la persona no hizo.

## Los plazos corren en días hábiles

La ley fija tiempos de respuesta: **10 días hábiles para una consulta**, con 5 adicionales si explicas el motivo de la demora, y **15 días hábiles para un reclamo**, prorrogables hasta 8 más.

Parece suficiente hasta que llega la primera solicitud real. Haz un simulacro: elige a un cliente antiguo y pide a tu equipo reunir todo lo que la empresa tiene sobre él. Cronométralo. Si toma dos días de tres personas, no tienes un problema legal todavía, pero sí un problema de arquitectura.

## Borrar es más difícil de lo que parece

No siempre se puede suprimir todo. Una factura, por ejemplo, debe conservarse por obligaciones contables y tributarias aunque la persona pida desaparecer de tu base comercial. Por eso el software necesita distinguir:

- **Suprimir** lo que ya no tiene razón para existir: el perfil de mercadeo, el historial de navegación, una hoja de vida descartada.
- **Conservar y aislar** lo que otra norma obliga a guardar, sin usarlo para nada más.
- **Anonimizar** lo que solo sirve en conjunto, como las estadísticas.

Define también qué pasa en las copias de seguridad y en las herramientas externas a las que enviaste esos datos. Un contacto borrado del CRM que reaparece en la siguiente campaña de correo es un caso muy común.

## Datos sensibles y de menores: otra categoría

La ley da protección especial a los datos que pueden generar discriminación: salud, orientación política, creencias religiosas, vida sexual y datos biométricos, entre otros. La huella del control de acceso y la foto que usa un sistema de reconocimiento facial entran ahí. Los datos de niños, niñas y adolescentes tienen además un régimen aún más estricto.

La mejor función de seguridad para estos datos es **no pedirlos**. Revisa cada formulario y pregunta de cada campo: ¿qué decisión tomamos con esto? Si nadie sabe responder, quítalo. Lo que no guardas no se filtra, no se reclama y no se tiene que proteger.

## Tus proveedores también cuentan

Si tu sistema vive en la nube, si una agencia maneja tus correos o si un desarrollador tiene acceso a la base real, hay terceros tratando datos por cuenta tuya. Revisa tres cosas:

1. Qué dice el contrato sobre seguridad, confidencialidad y devolución o borrado de los datos al terminar.
2. En qué país quedan los datos. La ley restringe la transferencia a países sin un nivel adecuado de protección, con excepciones como la autorización de la persona.
3. Con qué datos se hacen las pruebas. **Las copias de la base real en computadores de desarrollo son un riesgo innecesario**: para probar bastan datos ficticios.

Si usas inteligencia artificial con datos personales, súmale la [Circular Externa 002 de 2024](https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=161918) de la Superintendencia de Industria y Comercio, que pide un estudio de impacto de privacidad cuando es probable un alto riesgo para las personas.

## Lista de revisión para tu sistema

Responde sí o no:

- Podemos mostrar la autorización de cualquier contacto, con fecha, texto y finalidad.
- Podemos reunir todos los datos de una persona en menos de un día.
- Sabemos qué se borra, qué se conserva y por qué.
- Cada usuario ve solo lo que su trabajo exige.
- Queda registro de quién consulta o exporta datos.
- La información viaja y se guarda cifrada.
- Los accesos se retiran el día en que alguien se va.
- Tenemos por escrito qué hacer ante un incidente. La SIC pide [reportarlo a más tardar en 15 días hábiles](https://www.ambitojuridico.com/sites/default/files/BancoMedios/Archivos/guia_gestion_incidentes_dic21_2020.pdf).

Las multas de la ley pueden llegar a 2.000 salarios mínimos mensuales, y existe la suspensión de actividades. Aun así, el argumento más práctico es otro: **un sistema que sabe qué datos tiene, de quién y para qué, también funciona mejor para vender y para atender**.

Si vas a construir algo nuevo, estas funciones cuestan poco al inicio y mucho después. Las tenemos en cuenta desde el diseño en el [desarrollo de plataformas web](/servicios/desarrollo-de-plataformas-web/). Si tu sistema actual ya respondió varios «no», revisa la [modernización de sistemas](/servicios/modernizacion-de-sistemas/).

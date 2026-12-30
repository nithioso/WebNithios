---
title: 'Fraude del CEO: cómo evitar que tu empresa le pague a un impostor'
seoTitle: 'Fraude del CEO y deepfakes: cómo evitarlos'
description: 'Cómo funciona el fraude del CEO por correo, voz clonada o videollamada falsa, qué señales lo delatan y qué controles de pago lo frenan en tu empresa.'
ogDescription: 'Un correo, una voz clonada o una videollamada falsa. Los controles de pago que frenan el fraude del CEO.'
summary: 'El fraude del CEO consiste en suplantar a un directivo o a un proveedor para que alguien de la empresa haga una transferencia. Ya no basta con reconocer la voz o la cara. Lo que lo frena es una regla sin excepciones: todo pago urgente o cambio de cuenta bancaria se confirma llamando a un número que ya tenías, y lo aprueban dos personas.'
category: seguridad
publishedAt: 2026-12-30
keywords:
  - fraude del CEO
  - suplantación de correo empresarial
  - business email compromise
  - deepfake en empresas
  - cambio de cuenta bancaria de proveedor
relatedServices:
  - consultoria-tecnologica
  - cto-externo
relatedGuides:
  - preguntas-de-ia-y-ciberseguridad-para-la-junta-directiva
relatedPosts:
  - que-hacer-si-hackean-tu-empresa
  - politica-de-uso-de-ia-en-la-empresa
  - integrar-facturacion-electronica-con-tu-software
sources:
  - title: 'FBI IC3: qué es el fraude por correo empresarial comprometido (BEC)'
    url: https://www.ic3.gov/CrimeInfo/BEC
  - title: 'SecurityWeek: cifras del informe anual del FBI sobre 2025'
    url: https://www.securityweek.com/fbi-cybercrime-losses-neared-21-billion-in-2025/amp/
  - title: 'CFO Dive: el caso Arup y la videollamada falsa'
    url: https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-deepfake-cfo-ai/716501/
  - title: 'Policía Nacional de Colombia: ciberseguridad y CAI Virtual'
    url: https://www.policia.gov.co/ciberseguridad
whatsappMessage: 'Hola Nithios, leí el artículo sobre el fraude del CEO y quiero revisar los controles de mi empresa.'
---

En 2024 se supo que una persona de finanzas de la firma de ingeniería Arup, en Hong Kong, había transferido cerca de 25 millones de dólares después de una videollamada con su director financiero y otros colegas. [Las voces y las imágenes eran falsas](https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-deepfake-cfo-ai/716501/). El engaño se descubrió cuando esa persona consultó con la casa matriz.

El caso es extremo por el monto, no por el método. La versión pequeña llega por correo un viernes en la tarde.

## Cómo funciona el fraude del CEO

El FBI lo llama *business email compromise* y lo describe como una [estafa dirigida a quienes hacen transferencias](https://www.ic3.gov/CrimeInfo/BEC), a menudo desde cuentas de correo legítimas que fueron tomadas. Es un negocio enorme: en 2025 las denuncias ante esa entidad sumaron [alrededor de 3.000 millones de dólares en pérdidas](https://www.securityweek.com/fbi-cybercrime-losses-neared-21-billion-in-2025/amp/) solo por esta modalidad.

Casi siempre adopta una de estas formas:

- **El jefe con prisa.** «Estoy en una reunión, necesito que hagas este pago hoy. Es confidencial.»
- **El proveedor que cambió de banco.** Llega una factura real, por el monto correcto, con una cuenta nueva.
- **El empleado que actualiza su nómina.** Recursos humanos recibe la solicitud y el siguiente salario va a otra cuenta.
- **El abogado de una operación secreta.** Una compra, un litigio, algo que «no puedes comentar con nadie».

La segunda es la más difícil de detectar, porque todo es verdadero menos el número de cuenta.

## Por qué cae gente inteligente

No es un problema de ingenuidad. El mensaje está construido con tres palancas psicológicas que funcionan con cualquiera:

- **Autoridad.** Contradecir al jefe tiene un costo social, y dudar de él más.
- **Urgencia.** El plazo corto impide pensar y consultar.
- **Secreto.** Aísla a la persona de quienes podrían notar el engaño.

Cuando aparecen las tres juntas, el contenido del mensaje deja de importar. **Autoridad más urgencia más secreto es la señal**, aunque el correo esté perfectamente escrito. Buscar errores de ortografía ya no sirve: cualquiera puede redactar bien con ayuda de IA.

## Por qué ya no basta con reconocer la voz

Durante años el consejo fue «llama y confirma». Sigue siendo bueno, con una corrección: **llama tú, a un número que ya tenías**. No al que viene en el correo, y no te quedes con la llamada que te hicieron.

Una voz o una cara familiares dejaron de ser prueba de identidad. Lo que sí la da es el canal: si marcas el número guardado en tu agenda desde hace dos años y contesta tu jefe, el engaño se vuelve mucho más difícil.

Para equipos pequeños funciona además algo muy simple: una palabra clave acordada en persona, que se pide cuando una instrucción de pago llega por un medio poco habitual.

## Los controles que lo frenan

Ninguno exige comprar un producto. Exigen que la regla valga también para el gerente.

| Situación | Control |
| --- | --- |
| Cambio de cuenta bancaria de un proveedor | Confirmar por teléfono con el contacto registrado antes del primer pago |
| Pago por encima de cierto monto | Dos personas: una prepara, otra aprueba en el banco |
| Pago urgente fuera de lo normal | No se salta ningún paso; la urgencia obliga a confirmar |
| Proveedor nuevo | Verificar datos en sus documentos oficiales, no en el correo |
| Cambio de cuenta de nómina | Solicitud por el canal interno y confirmación en persona o por teléfono |

La regla más importante se escribe en una frase, y la debe decir la gerencia en voz alta: **«Nadie se va a meter en problemas por demorar un pago mío para confirmarlo.»** Si la persona de tesorería teme molestarte, el control no existe.

## La parte técnica: cierra la puerta del correo

Los controles de pago atajan el engaño. Estas medidas reducen las probabilidades de que ocurra:

1. **Segundo factor de verificación en todos los correos**, empezando por gerencia, finanzas y recursos humanos.
2. **Autenticación del dominio** con SPF, DKIM y DMARC. Son registros que ayudan a que otros servidores rechacen correos enviados a nombre de tu empresa por un tercero. Pídele a quien administra tu correo que te muestre la política DMARC activa.
3. **Aviso visible en los mensajes externos**, para que un «gerente» que escribe desde afuera se note.
4. **Revisión de reglas de reenvío.** Un atacante que entra a un buzón suele crear una regla para leer copias en silencio.
5. **Menos información pública** sobre quién aprueba pagos y quién está de viaje.

## Si ya hiciste la transferencia

Actúa en minutos. **Llama a tu banco y pide la reversión o el bloqueo**; el FBI recomienda ese como primer paso, porque la rapidez puede reducir o evitar la pérdida. Luego guarda los correos completos sin reenviarlos ni borrarlos, denuncia ante la Policía a través del [CAI Virtual](https://www.policia.gov.co/ciberseguridad) y asume que un buzón está comprometido hasta demostrar lo contrario.

El orden completo está en [qué hacer si hackean tu empresa](/blog/que-hacer-si-hackean-tu-empresa/).

## Haz la prueba esta semana

Pregúntale a quien hace los pagos: «Si te escribo hoy pidiendo una transferencia urgente, ¿qué haces?». Si la respuesta es «la hago», ya sabes por dónde empezar.

En Nithios revisamos estos controles, junto con accesos, correo y continuidad, como parte de la [consultoría tecnológica](/servicios/consultoria-tecnologica/). Si prefieres empezar por una conversación, [escríbenos](/contacto/).

import type { LocaleDictionary } from "../types";

export const ES_DICTIONARY: LocaleDictionary = {
  meta: {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    dir: "ltr",
    hreflang: "es",
    ogLocale: "es_ES",
  },
  nav: {
    home: "Inicio",
    platforms: "Plataformas",
    guides: "Guías",
    faq: "Preguntas",
    about: "Acerca de",
    cta: "Descargador Gratis",
    skipToContent: "Saltar al contenido",
  },
  hero: {
    eyebrow: "DESCARGADOR DE VIDEOS TODO EN UNO",
    titlePart1: "Descarga videos. ",
    titleHighlight: "En cualquier lugar.",
    subtitle: "Tus videos, fotos y reels favoritos en un solo lugar.",
    placeholder: "Pega un enlace de YouTube, Instagram, TikTok, Facebook, Reddit, Pinterest, Threads o Dailymotion…",
    pasteBtn: "Pegar",
    submitBtn: "Descargar video",
    fetchingBtn: "Analizando…",
    disclaimer: "Descarga solo contenido propio o para el que tengas permiso.",
    trySample: "Prueba un ejemplo:",
    detectedPrefix: "Detectado:",
    fastSimpleMobile: "Rápido · Sencillo · Móvil",
  },
  homeSeo: {
    title: "VidoMate – Descargador de Videos, Reels y MP4",
    description:
      "Pega un enlace público de TikTok, Instagram Reels, Facebook, Reddit, Pinterest, Threads, Dailymotion o YouTube para ver calidades reales y descargar MP4.",
    platformsHeading: "Ocho plataformas, un solo estudio",
    platformsSub: "Elige una plataforma para abrir su descargador específico y ver los formatos reales compatibles.",
    popularHeading: "Herramientas de descarga populares",
    popularSub: "Filtra por plataforma o abre directamente el formato que necesitas.",
    howHeading: "Cómo funciona VidoMate",
    howSub: "Tres pasos rápidos del enlace al archivo MP4 guardado con seguridad.",
    howSteps: [
      {
        title: "Copia el enlace público del video",
        body: "Toca Compartir → Copiar enlace en cualquiera de las 8 plataformas compatibles y pégalo arriba.",
      },
      {
        title: "Inspecciona formatos y calidades reales",
        body: "VidoMate muestra solo las resoluciones MP4, M4A, MP3 o JPG realmente disponibles en la fuente.",
      },
      {
        title: "Empaqueta y descarga en tu dispositivo",
        body: "Cuando hace falta, FFmpeg combina audio y video en un MP4 faststart con tokens temporales de 15 minutos.",
      },
    ],
    featuresHeading: "Diseñado para velocidad, claridad y privacidad",
    featuresSub:
      "Cada enlace pasa por validación SSRF de DNS/IP y verificación real de streams sin guardar historial en el servidor.",
    features: [
      {
        title: "Resoluciones auténticas",
        body: "Sin botones 4K falsos ni reescalado artificial: solo los flujos que la plataforma entrega.",
      },
      {
        title: "FFmpeg para audio + video",
        body: "Une audio y video de Reddit DASH o segmentos HLS de Dailymotion en un MP4 reproducible en cualquier pantalla.",
      },
      {
        title: "Tokens que caducan en 15 min",
        body: "Los enlaces temporales expiran en 15 minutos y nunca almacenamos tus archivos.",
      },
      {
        title: "Listo para iPhone y Android",
        body: "Funciona directamente en Safari, Chrome y navegadores de escritorio sin extensiones.",
      },
    ],
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Necesito crear cuenta o iniciar sesión?",
        a: "No. VidoMate analiza publicaciones públicas directamente sin pedir contraseñas ni cookies.",
      },
      {
        q: "¿Los videos de Reddit se descargan con sonido?",
        a: "Sí. Nuestro servidor combina el video y el audio DASH de Reddit con FFmpeg para entregarte un MP4 con sonido.",
      },
      {
        q: "¿Puedo descargar cuentas privadas o contenido con DRM?",
        a: "No. Respetamos estrictamente la privacidad de las cuentas privadas, Stories y sistemas DRM.",
      },
      {
        q: "¿VidoMate guarda copias de mis descargas?",
        a: "No. Los tokens caducan a los 15 minutos y no conservamos bases de datos de descargas.",
      },
    ],
  },
  toolUi: {
    updatedLabel: "Actualizado",
    byLabel: "Por",
    aboutPrefix: "Acerca de esta herramienta",
    urlFormatsTitle: "Formatos de enlace admitidos",
    howToTitle: "Cómo descargar paso a paso",
    formatMatrixTitle: "Tabla de formatos y calidades reales",
    colFormat: "Formato",
    colQuality: "Calidad",
    colAudio: "Audio",
    colNotes: "Notas",
    supportsTitle: "Capacidades principales",
    tipsTitle: "Consejos prácticos de descarga",
    limitsTitle: "Límites y restricciones",
    troubleshootingTitle: "Solución de errores comunes",
    permissionsTitle: "Derechos de creador y opciones oficiales",
    relatedTitlePrefix: "Más herramientas de",
    otherPlatformsTitle: "Otras plataformas compatibles",
    guidesCtaTitle: "¿Necesitas ayuda con formatos o iPhone/Android?",
    guidesCtaBody: "Consulta 20 guías paso a paso sobre MP4 faststart, iOS Safari y solución de errores.",
    guidesCtaLink: "Ver Guías",
    rightsFooterNote: "Descarga únicamente contenido propio o autorizado. Consulta nuestras páginas:",
  },
  footer: {
    entitySummary:
      "VidoMate es una utilidad web gratuita para analizar enlaces públicos de YouTube, Instagram, Facebook, TikTok, Pinterest, Reddit, Threads y Dailymotion y descargar archivos MP4, audio e imágenes reales.",
    platformsHeading: "Plataformas",
    resourcesHeading: "Empresa y Legal",
    guidesLink: "Guías de Video",
    aboutLink: "Sobre VidoMate",
    contactLink: "Contacto",
    dmcaLink: "DMCA y Copyright",
    privacyLink: "Política de Privacidad",
    termsLink: "Términos de Servicio",
    rightsLine: "Descarga solo contenido propio o para el que tengas permiso.",
  },
  platformOverrides: {
    youtube: {
      name: "YouTube",
      short: "Videos, Shorts, M4A, Miniaturas",
      blurb: "Descarga miniaturas HD de YouTube e inspecciona flujos MP4 o M4A cuando están habilitados.",
      h1: "Descargador de Videos y Shorts de YouTube",
      seoTitle: "Descargar Videos de YouTube – MP4 y HD",
      seoDescription:
        "Descarga miniaturas HD 1280×720 de videos y Shorts públicos de YouTube, además de MP4 o audio M4A/MP3 cuando el acceso está habilitado.",
      intro: [
        "Pega cualquier enlace público de youtube.com/watch, youtu.be o /shorts/. VidoMate verifica metadatos y ofrece miniaturas JPG 1280×720 al instante.",
        "Si el servidor dispone de credenciales configuradas, también puedes descargar MP4 hasta 1080p+ con FFmpeg y audio nativo M4A.",
      ],
      supports: ["Enlaces watch, youtu.be y /shorts/", "Miniaturas JPG 1280×720 HD y 480×360", "MP4 faststart y audio M4A/MP3 cuando está activo"],
      tips: ["Pega un solo video por vez sin listas ?list=.", "Para tus propios videos, también puedes usar YouTube Studio → Descargar."],
      limits: ["No admite videos privados, listas completas ni películas con DRM."],
      faqs: [
        { q: "¿Puedo pegar enlaces /shorts/ directamente?", a: "Sí, VidoMate reconoce /shorts/ sin cambiar la URL." },
        { q: "¿Las miniaturas JPG funcionan siempre?", a: "Sí, se verifican en vivo y se descargan en 1280×720 o 480×360." },
      ],
    },
    instagram: {
      name: "Instagram",
      short: "Reels, Videos, Fotos, IGTV",
      blurb: "Guarda Reels, videos /p/, IGTV y fotos públicas de Instagram en MP4 y JPG sin iniciar sesión.",
      h1: "Descargador de Reels y Videos de Instagram",
      seoTitle: "Descargar Reels y Videos Instagram – MP4",
      seoDescription:
        "Descarga Reels públicos, videos, publicaciones IGTV y fotos de Instagram en MP4 nativo y JPG original gratis sin instalar aplicaciones.",
      intro: [
        "Pega cualquier publicación pública /reel/, /p/ o /tv/ de Instagram. Limpiamos parámetros ?igsh= automáticamente y entregamos MP4 con audio AAC o JPG limpio.",
      ],
      supports: ["Reels públicos (/reel/ y /reels/), posts /p/ y /tv/", "MP4 con audio AAC original", "Sin inicio de sesión ni cookies"],
      tips: ["La cuenta debe ser pública.", "En iPhone Safari, guarda en Fotos desde Archivos → Descargas → Compartir → Guardar video."],
      limits: ["Cuentas privadas, Stories y fotos de perfil no son compatibles."],
      faqs: [
        { q: "¿Los Reels descargados conservan el sonido?", a: "Sí, incluyen la pista de audio AAC original." },
        { q: "¿Funciona con cuentas privadas?", a: "No, solo publicaciones públicas." },
      ],
    },
    tiktok: {
      name: "TikTok",
      short: "MP4 sin marca, Fotos, MP3",
      blurb: "Descarga videos públicos de TikTok sin marca de agua en HD MP4, presentaciones de fotos y MP3.",
      h1: "Descargador de TikTok Sin Marca de Agua",
      seoTitle: "Descargar TikTok Sin Marca de Agua MP4",
      seoDescription:
        "Descarga videos públicos de TikTok en HD MP4 sin marca de agua cuando está disponible, carruseles /photo/ en JPG y audio MP3 en tu navegador.",
      intro: [
        "Admite enlaces de escritorio, carruseles /photo/ y enlaces cortos móviles vm.tiktok.com / vt.tiktok.com, mostrando streams HD MP4 limpios y audio MP3.",
      ],
      supports: ["HD MP4 y Standard MP4 sin marca de agua", "Carruseles /photo/ hasta 10 JPG", "Audio Only (MP3) y enlaces vm/vt"],
      tips: ["Elige HD Video (MP4) arriba para máxima nitidez sin logo en las esquinas."],
      limits: ["No descarga TikToks privados ni Stories de 24 horas."],
      faqs: [
        { q: "¿Quita la marca de agua de TikTok?", a: "Sí, obtiene las transmisiones limpias HD y Standard MP4 cuando están expuestas." },
        { q: "¿Puedo bajar el audio en MP3?", a: "Sí, selecciona Audio Only (MP3) en la tarjeta de resultados." },
      ],
    },
    facebook: {
      name: "Facebook",
      short: "HD/SD MP4, Reels, fb.watch",
      blurb: "Descarga videos públicos de Facebook, Reels y enlaces fb.watch en MP4 HD o SD con sonido.",
      h1: "Descargador de Videos y Reels de Facebook",
      seoTitle: "Descargar Videos y Reels Facebook HD",
      seoDescription:
        "Guarda videos públicos de Facebook Watch, Reels y enlaces cortos fb.watch en MP4 HD o SD con audio original directamente desde el navegador.",
      intro: [
        "Resolvemos redirecciones fb.watch de forma segura y mostramos únicamente las calidades reales HD (720p/1080p) y SD MP4 disponibles en la publicación.",
      ],
      supports: ["Videos /watch/, páginas /videos/, /reel/ y fb.watch", "HD y SD MP4 con sonido AAC"],
      tips: ["Verifica que la publicación tenga el ícono público de globo terráqueo."],
      limits: ["Grupos privados, publicaciones de Amigos y Stories no son compatibles."],
      faqs: [
        { q: "¿Funcionan los enlaces cortos fb.watch?", a: "Sí, los expandimos y validamos automáticamente." },
      ],
    },
    pinterest: {
      name: "Pinterest",
      short: "Video Pins, JPG Original, GIF",
      blurb: "Guarda Video Pins de Pinterest en MP4, imágenes originales en JPG y GIFs animados.",
      h1: "Descargador de Videos e Imágenes de Pinterest",
      seoTitle: "Descargar Videos e Imágenes Pinterest HD",
      seoDescription:
        "Descarga Video Pins públicos de Pinterest en MP4, imágenes en máxima resolución original JPG y GIFs desde enlaces pinterest.com o pin.it.",
      intro: [
        "Extraemos Video Pins (con paquete FFmpeg HLS si aplica) junto a las imágenes originales de i.pinimg.com/originals/ sin recortes del feed.",
      ],
      supports: ["Video e Idea Pins en MP4", "Imágenes originales JPG y GIF animados", "Enlaces pin.it y subdominios regionales"],
      tips: ["Pega enlaces cortos pin.it directamente desde la app móvil."],
      limits: ["Los tableros secretos privados no son accesibles."],
      faqs: [
        { q: "¿Las imágenes mantienen la calidad original?", a: "Sí, accedemos al archivo /originals/ completo." },
      ],
    },
    reddit: {
      name: "Reddit",
      short: "MP4 con audio, GIF, Crosspost",
      blurb: "Descarga videos Reddit v.redd.it con audio unido por FFmpeg en MP4 faststart y GIFs nativos.",
      h1: "Descargador de Videos Reddit con Audio",
      seoTitle: "Descargar Videos de Reddit con Audio MP4",
      seoDescription:
        "Descarga videos v.redd.it de Reddit en MP4 faststart con audio fusionado por FFmpeg, GIFs nativos y enlaces móviles /s/ o redd.it gratis.",
      intro: [
        "Reddit separa el video y el audio en pistas DASH distintas. Nuestro servidor los une con FFmpeg en un único archivo MP4 con sonido claro.",
      ],
      supports: ["Video + Audio (MP4) unido con FFmpeg", "Enlaces /comments/, móviles /s/, redd.it y crossposts", "GIFs nativos (.gif)"],
      tips: ["Selecciona 'Video + Audio (MP4)' para clips con sonido."],
      limits: ["Subreddits privados no compatibles; máximo 250 MB por archivo."],
      faqs: [
        { q: "¿Por qué en VidoMate los videos de Reddit sí tienen audio?", a: "Porque FFmpeg combina automáticamente el video y el audio DASH en el servidor." },
      ],
    },
    threads: {
      name: "Threads",
      short: "Videos MP4, Fotos JPG",
      blurb: "Guarda videos MP4 con audio y fotos JPG de publicaciones públicas de threads.net y threads.com.",
      h1: "Descargador de Videos y Fotos de Threads",
      seoTitle: "Descargar Videos y Fotos de Threads MP4",
      seoDescription:
        "Guarda videos MP4 con sonido y fotos JPG originales de publicaciones públicas en threads.net y threads.com gratis y sin iniciar sesión.",
      intro: [
        "Pega cualquier publicación pública de threads.net o threads.com para descargar su video MP4 con audio o foto JPG en alta calidad.",
      ],
      supports: ["Dominios threads.net y threads.com", "Video MP4 con audio y Foto JPG original"],
      tips: ["Copia el enlace específico de la publicación (/post/)."],
      limits: ["Perfiles privados y citas de solo texto no contienen descargables."],
      faqs: [
        { q: "¿Admite enlaces de threads.com y threads.net?", a: "Sí, ambos funcionan igual." },
      ],
    },
    dailymotion: {
      name: "Dailymotion",
      short: "HLS a MP4 HD, dai.ly",
      blurb: "Convierte y descarga videos públicos de Dailymotion y dai.ly en MP4 hasta 1080p vía FFmpeg.",
      h1: "Descargador de Videos Dailymotion MP4",
      seoTitle: "Descargar Videos Dailymotion HD MP4",
      seoDescription:
        "Descarga videos públicos de Dailymotion y enlaces dai.ly eligiendo entre resoluciones HLS reales de 380p a 1080p empaquetadas en MP4.",
      intro: [
        "Leemos el manifiesto HLS real de Dailymotion y usamos FFmpeg para empaquetar cada segmento en un MP4 faststart hasta 1080p.",
      ],
      supports: ["Enlaces dailymotion.com/video/ y dai.ly", "Resoluciones HLS reales (380p–1080p)", "MP4 faststart con audio"],
      tips: ["Elige 720p o 480p en videos largos para mantenerte bajo el límite de 250 MB."],
      limits: ["Videos bloqueados por país o contraseña no son compatibles."],
      faqs: [
        { q: "¿Los enlaces cortos dai.ly funcionan?", a: "Sí." },
      ],
    },
  },
  toolKeywordPrefixes: {
    videoDownloader: "Descargador de Videos",
    reelsDownloader: "Descargador de Reels",
    shortsDownloader: "Descargador de Shorts",
    noWatermark: "Sin Marca de Agua",
    toMp3: "Convertidor a MP3",
    toMp4: "Convertidor a MP4",
    audioDownloader: "Descargador de Audio",
    photoDownloader: "Descargador de Fotos",
    imageDownloader: "Descargador de Imágenes",
    gifDownloader: "Descargador de GIFs",
    musicDownloader: "Descargador de Música",
    thumbnailDownloader: "Descargador de Miniaturas",
    soundDownloader: "Descargador de Sonidos",
    carouselDownloader: "Descargador de Carrusel",
    igtvDownloader: "Descargador de IGTV",
    mediaViewer: "Visor y Descargador",
  },
};

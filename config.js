window.PEACE_CONFIG = {
  brandName: "Peace Audio Labs",
  githubRepoUrl: "https://github.com", // Cambia por la URL exacta de tu repositorio o release

  // Enlaces de descarga directos (GitHub Releases, Gumroad, etc.)
  downloads: {
    windows: "#download-win",
    macos: "#download-mac"
  },

  // Archivos multimedia opcionales (colócalos en la carpeta /assets/)
  media: {
  heroImage: "./assets/peace-monitor-ui.png"
    dryAudio: "",  // Ej: "./assets/dry-loop.mp3"
    wetAudio: ""   // Ej: "./assets/wet-loop.mp3"
  },

  // Textos en ESPAÑOL (edítalos libremente) y traducciones al INGLÉS
  i18n: {

      navTag: "INGENIERÍA DE AUDIO Y DSP",
      navPlugins: "Plugins",
      navAb: "Prueba A/B",
      navFaq: "Soporte y FAQ",
      navGithub: "Ver en GitHub",

      heroBadge: "ANALIZADOR DE MASTERING Y MEZCLA · POR NACHO PEACE (+18 AÑOS / +800 CANCIONES)",
      heroTitle: "Lecturas transparentes y precisión crítica para mezcla y mastering.",
      heroSubtitle: "Peace Monitor ofrece correlación de fase de 4 bandas ajustables, medición precisa de loudness (LUFS y RMS), True Peak, balance tonal y margen dinámico sin distracciones. Creado por Nacho Peace, ingeniero de mezcla y masterización con más de 800 canciones trrabajadas y 18 años de experiencia en el audio profesional.",
      btnDownloadWin: "Descargar Windows",
      btnDownloadMac: "Descargar macOS",
      btnTryAb: "Escuchar Comparador A/B",
      heroCardTitle: "PEACE MONITOR · 64-BIT DSP",
      heroCardStatus: "VST3 & AU · 44.1 / 48 / 96 kHz",

      abKicker: "COMPARADOR EN TIEMPO REAL",
      abTitle: "Escucha la diferencia al instante",
      abDesc: "Reproduce la pista de referencia y alterna entre señal limpia (Bypass) y procesada (Active) sin interrumpir el pulso.",
      abPlay: "Reproducir Loop",
      abPause: "Pausar",
      abBypass: "BYPASS (Limpio)",
      abActive: "ACTIVE (Procesado)",
      abNote: "Consejo: coloca tus archivos dry-loop.mp3 y wet-loop.mp3 en /assets/ o prueba el generador de señal integrado.",

      catKicker: "CATÁLOGO OFICIAL",
      catTitle: "Herramientas de Estudio",
      catDesc: "Analizadores y procesadores nativos construidos con arquitectura de 64 bits de doble precisión para decisiones críticas.",
      p1Title: "Peace Monitor",
      p1Tag: "DISPONIBLE",
      p1Desc: "Analizador de alta precisión con correlación de fase de 4 bandas, LUFS, RMS, True Peak, balance tonal y margen dinámico. Diseñado por Nacho Peace con procesamiento interno de 64 bits (VST3 y AU, probado en 44.1, 48 y 96 kHz).",
      p1Action: "Obtener en GitHub",

      p2Title: "Próximo Lanzamiento",
      p2Tag: "PRÓXIMAMENTE",
      p2Desc: "Nuestro segundo desarrollo de Peace Audio Labs ya está en marcha en el laboratorio. Muy pronto disponible para tu DAW.",
      p2Action: "En Desarrollo",

      faqKicker: "ARQUITECTURA, ESPECIFICACIONES E INSTALACIÓN",
      faqTitle: "Preguntas Frecuentes y Arquitectura",
      faq1Q: "¿Qué métricas y funciones incluye Peace Monitor?",
      faq1A: "Incluye correlación de fase de 4 bandas para revisar la coherencia estéreo por zonas de frecuencia en mastering, medición precisa de loudness (LUFS y RMS), True Peak, balance tonal y margen dinámico con respuesta 100% transparente.",
      faq2Q: "¿Cuál es la arquitectura y compatibilidad de Peace Monitor?",
      faq2A: "Cuenta con procesamiento interno de 64 bits de doble precisión, disponible en formatos VST3 y AU, y ha sido probado exitosamente en tasas de muestreo de 44.1 kHz, 48 kHz y 96 kHz para Windows y macOS.",
      faq3Q: "¿Dónde se instalan los plugins y cómo obtengo actualizaciones?",
      faq3A: "Windows VST3: C:\\Program Files\\Common Files\\VST3 — macOS VST3: /Library/Audio/Plug-Ins/VST3 — macOS AU: /Library/Audio/Plug-Ins/Components. Todas las versiones y actualizaciones se publican directamente en GitHub."
    },
    en: {
      navTag: "AUDIO ENGINEERING & DSP",
      navPlugins: "Plugins",
      navAb: "A/B Player",
      navFaq: "Support & FAQ",
      navGithub: "View on GitHub",

      heroBadge: "MIX & MASTERING ANALYZER · BY NACHO PEACE (18+ YRS / 800+ SONGS)",
      heroTitle: "Clear, transparent readouts for confident mixing and mastering.",
      heroSubtitle: "Peace Monitor delivers 4-band phase correlation, accurate loudness metering (LUFS and RMS), True Peak, tonal balance, and dynamic range without distractions. Created by mastering engineer Nacho Peace with over 18 years of experience and more than 800 songs worked on.",
      btnDownloadWin: "Download Windows",
      btnDownloadMac: "Download macOS",
      btnTryAb: "Try A/B Comparison",
      heroCardTitle: "PEACE MONITOR · 64-BIT DSP",
      heroCardStatus: "VST3 & AU · 44.1 / 48 / 96 kHz",

      abKicker: "REAL-TIME A/B COMPARISON",
      abTitle: "Hear the difference instantaneously",
      abDesc: "Play the reference loop and switch seamlessly between Bypass and Active processing without losing the groove.",
      abPlay: "Play Loop",
      abPause: "Pause",
      abBypass: "BYPASS (Dry)",
      abActive: "ACTIVE (Processed)",
      abNote: "Tip: place your dry-loop.mp3 and wet-loop.mp3 files in /assets/ or test with the built-in signal demo.",

      catKicker: "OFFICIAL CATALOG",
      catTitle: "Studio Instruments & Tools",
      catDesc: "Native tools built with 64-bit double-precision internal processing for critical mixing and mastering decisions.",
      p1Title: "Peace Monitor",
      p1Tag: "AVAILABLE",
      p1Desc: "High-precision analyzer featuring 4-band phase correlation, LUFS, RMS, True Peak, tonal balance, and dynamic range. Created by Nacho Peace with 64-bit internal processing (VST3 and AU, tested at 44.1, 48, and 96 kHz).",
      p1Action: "Get on GitHub",

      p2Title: "Next Release",
      p2Tag: "COMING SOON",
      p2Desc: "Our second Peace Audio Labs release is currently in development at the lab. Coming soon to your DAW.",
      p2Action: "In Development",

      faqKicker: "ARCHITECTURE, SPECS & INSTALLATION",
      faqTitle: "FAQ & Architecture",
      faq1Q: "What measurements and features does Peace Monitor provide?",
      faq1A: "It features 4-band phase correlation for meticulous frequency-band stereo checks in mastering, accurate loudness metering (LUFS and RMS), True Peak, tonal balance, and dynamic range with a 100% transparent response.",
      faq2Q: "What is Peace Monitor's architecture and format support?",
      faq2A: "Built with 64-bit double-precision internal processing in VST3 and AU formats, and successfully tested at 44.1 kHz, 48 kHz, and 96 kHz sample rates across Windows and macOS.",
      faq3Q: "Where are the plugins installed and how do I get updates?",
      faq3A: "Windows VST3: C:\\Program Files\\Common Files\\VST3 — macOS VST3: /Library/Audio/Plug-Ins/VST3 — macOS AU: /Library/Audio/Plug-Ins/Components. All builds and updates are published directly on GitHub."
    }
  }
};

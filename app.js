const translations = {
  pt: {
    "nav.home": "Início",
    "nav.bible": "Bíblia",
    "nav.devotional": "Devocional",
    "nav.plans": "Planos",
    "nav.assistant": "IA Bíblica",
    "nav.sources": "Fontes",
    "hero.eyebrow": "Marcos 16:15",
    "hero.title": "ideIA",
    "hero.copy": "Tecnologia a serviço do Ide: a Palavra de Deus para todos, em todos os lugares.",
    "hero.primary": "Abrir Bíblia",
    "hero.secondary": "Perguntar a IA",
    "daily.kicker": "Devocional de hoje",
    "daily.title": "Uma palavra para começar",
    "daily.verse": "\"Lâmpada para os meus pés é a tua palavra e luz, para os meus caminhos.\"",
    "daily.reference": "Salmos 119:105",
    "daily.reflection": "A Palavra guia as próximas decisões, não apenas os grandes momentos.",
    "daily.prayerTitle": "Oração",
    "daily.prayer": "Senhor, guia meus passos pela tua Palavra e firma meu coração no teu caminho.",
    "daily.actionTitle": "Ação prática",
    "daily.action": "Escolha uma decisão de hoje e ore antes de agir.",
    "daily.share": "Compartilhar",
    "bible.kicker": "Bíblia",
    "bible.title": "Busque por temas e referências",
    "bible.copy": "Comece com temas essenciais. Depois conectaremos uma base bíblica completa com versículos por idioma.",
    "bible.label": "Buscar na Bíblia",
    "bible.placeholder": "Ex.: fé, oração, ansiedade, família",
    "bible.button": "Buscar",
    "reader.version": "Versão",
    "reader.book": "Livro",
    "reader.chapter": "Capítulo",
    "reader.notice": "Amostra inicial. A importação completa deve usar traduções livres ou licenciadas.",
    "reader.compare": "Comparar versões",
    "reader.catalogTitle": "Catálogo de versões",
    "reader.available": "Disponível",
    "reader.sample": "Amostra",
    "reader.licenseRequired": "Exige licença",
    "reader.noCompare": "Este idioma ainda tem apenas uma versão disponível para comparação.",
    "reader.save": "Salvar",
    "reader.saved": "Salvo",
    "reader.copyVerse": "Copiar",
    "reader.savedTitle": "Versículos salvos",
    "reader.noSaved": "Os versículos salvos aparecerão aqui.",
    "reader.removeSaved": "Remover",
    "reader.remoteVersion": "Versão via API",
    "reader.provider": "Provedor",
    "reader.loadRemote": "Carregar da API",
    "reader.loadingRemote": "Carregando capítulo pela API...",
    "reader.remoteError": "Não foi possível carregar a API agora. Mantive a leitura local.",
    "reader.remoteNotice": "Leitura completa carregada por API JSON. Traduções em português protegidas entram somente com licença ou autorização.",
    "reader.technicalInfo": "Versões e fontes disponíveis",
    "api.catalogTitle": "APIs para Bíblia completa",
    "api.free": "Gratuita/pública",
    "api.key": "Exige chave",
    "api.review": "Validar licença",
    "topics.faith": "Fé",
    "topics.prayer": "Oração",
    "topics.anxiety": "Ansiedade",
    "topics.family": "Família",
    "topics.forgiveness": "Perdão",
    "plans.kicker": "Planos",
    "plans.title": "Caminhos de leitura",
    "plans.start": "Iniciar",
    "plans.new.days": "7 dias",
    "plans.new.title": "Começando com Jesus",
    "plans.new.copy": "João, Marcos e textos essenciais para novos convertidos.",
    "plans.prayer.days": "5 dias",
    "plans.prayer.title": "Vida de oração",
    "plans.prayer.copy": "Um roteiro simples para falar com Deus com constância.",
    "plans.peace.days": "6 dias",
    "plans.peace.title": "Paz em dias difíceis",
    "plans.peace.copy": "Passagens para ansiedade, medo, cansaço e esperança.",
    "assistant.kicker": "IA com responsabilidade",
    "assistant.title": "Pergunte, estude e confira as referências",
    "assistant.copy": "A IA deve servir como apoio ao estudo, sempre apontando para a Bíblia e para uma caminhada cristã responsável.",
    "assistant.label": "Sua pergunta",
    "assistant.placeholder": "Ex.: Como posso começar a ler a Bíblia?",
    "assistant.button": "Buscar orientação",
    "assistant.loading": "Buscando uma resposta com referências bíblicas...",
    "assistant.sampleTitle": "Exemplo",
    "assistant.sample": "Pergunte sobre fé, oração, família, ansiedade, perdão ou como começar a ler a Bíblia.",
    "assistant.copyAnswer": "Copiar resposta",
    "assistant.copied": "Resposta copiada",
    "assistant.historyTitle": "Últimas perguntas",
    "assistant.noHistory": "As perguntas feitas aqui aparecerão neste espaço.",
    "assistant.responseLabel": "Resposta",
    "assistant.referencesLabel": "Referências",
    "assistant.applicationLabel": "Aplicação prática",
    "assistant.pastoralLabel": "Orientação pastoral",
    "suggestions.start": "Como começar a ler a Bíblia?",
    "suggestions.anxiety": "O que fazer com a ansiedade?",
    "suggestions.forgiveness": "Como liberar perdão?",
    "mission.kicker": "Visão global",
    "mission.title": "Começar em três idiomas, chegar ao mundo",
    "mission.copy": "O ideIA nasce em português, inglês e espanhol. A arquitetura do conteúdo já considera novas traduções, áudio, acessibilidade e apoio para comunidades em diferentes países.",
    "sources.kicker": "Transparência",
    "sources.title": "Fontes e licenças",
    "sources.copy": "O ideIA usa versões livres ou autorizadas para leitura bíblica. Traduções protegidas só serão adicionadas com permissão.",
    "sources.free.status": "Disponível",
    "sources.free.title": "Leitura inicial",
    "sources.free.copy": "O app já possui amostras locais e integração com provedores públicos para leitura e testes.",
    "sources.licensed.status": "Em validação",
    "sources.licensed.title": "Traduções protegidas",
    "sources.licensed.copy": "NVI, NAA, NTLH, NVT e outras versões serão usadas somente com licença ou fonte autorizada.",
    "sources.ai.status": "Responsável",
    "sources.ai.title": "Uso com IA",
    "sources.ai.copy": "A IA apoia o estudo, mas deve apontar para a Bíblia, referências e orientação cristã madura.",
    "sources.policy.status": "Limites claros",
    "sources.policy.title": "Política de orientação",
    "sources.policy.copy": "O ideIA não substitui a Bíblia, a igreja local, aconselhamento pastoral, médico, psicológico ou jurídico.",
    "journey.kicker": "Minha jornada",
    "journey.title": "Continue de onde parou",
    "journey.saved": "versículos salvos",
    "journey.progress": "dias concluídos",
    "journey.questions": "perguntas recentes",
    answerEmpty: "Escreva uma pergunta para receber uma orientação inicial.",
    answerError: "Não foi possível conectar ao assistente agora. Usei uma orientação local inicial.",
    answerPrefix: "Para estudar isso, comece por",
    answerSuffix: "Leia o texto completo, ore e converse com uma liderança cristã madura quando a decisão envolver aconselhamento pessoal.",
    bibleDefault: "Escolha um tema ou digite uma busca para começar.",
    bibleNoResult: "Ainda não encontrei esse tema. Tente fé, oração, ansiedade, família ou perdão.",
    shareCopied: "Devocional copiado.",
    planSelected: "Plano selecionado",
    planProgress: "progresso"
  },
  en: {
    "nav.home": "Home",
    "nav.bible": "Bible",
    "nav.devotional": "Devotional",
    "nav.plans": "Plans",
    "nav.assistant": "Bible AI",
    "nav.sources": "Sources",
    "hero.eyebrow": "Mark 16:15",
    "hero.title": "ideIA",
    "hero.copy": "Technology serving the Go: God's Word for everyone, everywhere.",
    "hero.primary": "Open Bible",
    "hero.secondary": "Ask AI",
    "daily.kicker": "Today's devotional",
    "daily.title": "A word to begin with",
    "daily.verse": "\"Your word is a lamp to my feet and a light to my path.\"",
    "daily.reference": "Psalm 119:105",
    "daily.reflection": "The Word guides the next decisions, not only the big moments.",
    "daily.prayerTitle": "Prayer",
    "daily.prayer": "Lord, guide my steps through your Word and steady my heart in your way.",
    "daily.actionTitle": "Practical action",
    "daily.action": "Choose one decision today and pray before acting.",
    "daily.share": "Share",
    "bible.kicker": "Bible",
    "bible.title": "Search by topics and references",
    "bible.copy": "Start with essential topics. Later we will connect a full Bible base with verses by language.",
    "bible.label": "Search the Bible",
    "bible.placeholder": "Example: faith, prayer, anxiety, family",
    "bible.button": "Search",
    "reader.version": "Versión",
    "reader.book": "Book",
    "reader.chapter": "Chapter",
    "reader.notice": "Initial sample. Full import must use public-domain, open, or licensed translations.",
    "reader.compare": "Compare versions",
    "reader.catalogTitle": "Version catalog",
    "reader.available": "Available",
    "reader.sample": "Sample",
    "reader.licenseRequired": "License required",
    "reader.noCompare": "This language has only one available version for comparison right now.",
    "reader.save": "Save",
    "reader.saved": "Saved",
    "reader.copyVerse": "Copy",
    "reader.savedTitle": "Saved verses",
    "reader.noSaved": "Saved verses will appear here.",
    "reader.removeSaved": "Remove",
    "reader.remoteVersion": "API version",
    "reader.provider": "Provider",
    "reader.loadRemote": "Load from API",
    "reader.loadingRemote": "Loading chapter from API...",
    "reader.remoteError": "I could not load the API right now. Local reading is still available.",
    "reader.remoteNotice": "Complete reading loaded through a JSON API. Protected translations are added only with license or authorization.",
    "reader.technicalInfo": "Available versions and sources",
    "api.catalogTitle": "APIs for full Bible access",
    "api.free": "Free/public",
    "api.key": "API key required",
    "api.review": "Review license",
    "topics.faith": "Faith",
    "topics.prayer": "Prayer",
    "topics.anxiety": "Anxiety",
    "topics.family": "Family",
    "topics.forgiveness": "Forgiveness",
    "plans.kicker": "Plans",
    "plans.title": "Reading paths",
    "plans.start": "Start",
    "plans.new.days": "7 days",
    "plans.new.title": "Starting with Jesus",
    "plans.new.copy": "John, Mark, and essential passages for new believers.",
    "plans.prayer.days": "5 days",
    "plans.prayer.title": "Life of prayer",
    "plans.prayer.copy": "A simple path to speak with God consistently.",
    "plans.peace.days": "6 days",
    "plans.peace.title": "Peace in hard days",
    "plans.peace.copy": "Passages for anxiety, fear, weariness, and hope.",
    "assistant.kicker": "Responsible AI",
    "assistant.title": "Ask, study, and check the references",
    "assistant.copy": "AI should support study while always pointing back to Scripture and a responsible Christian walk.",
    "assistant.label": "Your question",
    "assistant.placeholder": "Example: How can I start reading the Bible?",
    "assistant.button": "Get guidance",
    "assistant.loading": "Looking for an answer with Bible references...",
    "assistant.sampleTitle": "Example",
    "assistant.sample": "Ask about faith, prayer, family, anxiety, forgiveness, or how to start reading the Bible.",
    "assistant.copyAnswer": "Copy answer",
    "assistant.copied": "Answer copied",
    "assistant.historyTitle": "Recent questions",
    "assistant.noHistory": "Questions asked here will appear in this space.",
    "assistant.responseLabel": "Answer",
    "assistant.referencesLabel": "References",
    "assistant.applicationLabel": "Practical application",
    "assistant.pastoralLabel": "Pastoral guidance",
    "suggestions.start": "How can I start reading the Bible?",
    "suggestions.anxiety": "What should I do with anxiety?",
    "suggestions.forgiveness": "How can I forgive?",
    "mission.kicker": "Global vision",
    "mission.title": "Start in three languages, reach the world",
    "mission.copy": "ideIA begins in Portuguese, English, and Spanish. The content structure already considers new translations, audio, accessibility, and support for communities in different countries.",
    "sources.kicker": "Transparency",
    "sources.title": "Sources and licenses",
    "sources.copy": "ideIA uses public, open, or authorized versions for Bible reading. Protected translations will only be added with permission.",
    "sources.free.status": "Available",
    "sources.free.title": "Initial reading",
    "sources.free.copy": "The app already has local samples and integration with public providers for reading and testing.",
    "sources.licensed.status": "Under review",
    "sources.licensed.title": "Protected translations",
    "sources.licensed.copy": "NIV, NAA, NTLH, NVT, and other versions will only be used with a license or authorized source.",
    "sources.ai.status": "Responsible",
    "sources.ai.title": "AI use",
    "sources.ai.copy": "AI supports study, but must point to Scripture, references, and mature Christian guidance.",
    "sources.policy.status": "Clear limits",
    "sources.policy.title": "Guidance policy",
    "sources.policy.copy": "ideIA does not replace the Bible, the local church, pastoral, medical, psychological, or legal counsel.",
    "journey.kicker": "My journey",
    "journey.title": "Continue where you stopped",
    "journey.saved": "saved verses",
    "journey.progress": "completed days",
    "journey.questions": "recent questions",
    answerEmpty: "Write a question to receive initial guidance.",
    answerError: "I could not connect to the assistant right now. I used initial local guidance.",
    answerPrefix: "To study this, start with",
    answerSuffix: "Read the full passage, pray, and talk with mature Christian leadership when the decision involves personal counsel.",
    bibleDefault: "Choose a topic or type a search to begin.",
    bibleNoResult: "I have not found that topic yet. Try faith, prayer, anxiety, family, or forgiveness.",
    shareCopied: "Devotional copied.",
    planSelected: "Selected plan",
    planProgress: "progress"
  },
  es: {
    "nav.home": "Inicio",
    "nav.bible": "Biblia",
    "nav.devotional": "Devocional",
    "nav.plans": "Planes",
    "nav.assistant": "IA Bíblica",
    "nav.sources": "Fuentes",
    "hero.eyebrow": "Marcos 16:15",
    "hero.title": "ideIA",
    "hero.copy": "Tecnología al servicio del Id: la Palabra de Dios para todos, en todas partes.",
    "hero.primary": "Abrir Biblia",
    "hero.secondary": "Preguntar IA",
    "daily.kicker": "Devocional de hoy",
    "daily.title": "Una palabra para comenzar",
    "daily.verse": "\"Lampara es a mis pies tu palabra, y lumbrera a mi camino.\"",
    "daily.reference": "Salmo 119:105",
    "daily.reflection": "La Palabra guía las próximas decisiones, no solo los grandes momentos.",
    "daily.prayerTitle": "Oración",
    "daily.prayer": "Señor, guía mis pasos por tu Palabra y afirma mi corazón en tu camino.",
    "daily.actionTitle": "Acción práctica",
    "daily.action": "Elige una decisión de hoy y ora antes de actuar.",
    "daily.share": "Compartir",
    "bible.kicker": "Biblia",
    "bible.title": "Busca por temas y referencias",
    "bible.copy": "Comienza con temas esenciales. Después conectaremos una base bíblica completa con versículos por idioma.",
    "bible.label": "Buscar en la Biblia",
    "bible.placeholder": "Ej.: fe, oración, ansiedad, familia",
    "bible.button": "Buscar",
    "reader.version": "Version",
    "reader.book": "Libro",
    "reader.chapter": "Capítulo",
    "reader.notice": "Muestra inicial. La importación completa debe usar traducciones libres o licenciadas.",
    "reader.compare": "Comparar versiones",
    "reader.catalogTitle": "Catálogo de versiones",
    "reader.available": "Disponible",
    "reader.sample": "Muestra",
    "reader.licenseRequired": "Requiere licencia",
    "reader.noCompare": "Este idioma todavía tiene solo una versión disponible para comparar.",
    "reader.save": "Guardar",
    "reader.saved": "Guardado",
    "reader.copyVerse": "Copiar",
    "reader.savedTitle": "Versículos guardados",
    "reader.noSaved": "Los versículos guardados aparecerán aquí.",
    "reader.removeSaved": "Quitar",
    "reader.remoteVersion": "Versión vía API",
    "reader.provider": "Proveedor",
    "reader.loadRemote": "Cargar desde API",
    "reader.loadingRemote": "Cargando capítulo desde API...",
    "reader.remoteError": "No fue posible cargar la API ahora. Mantuve la lectura local.",
    "reader.remoteNotice": "Lectura completa cargada por API JSON. Las traducciones protegidas se agregan solo con licencia o autorización.",
    "reader.technicalInfo": "Versiones y fuentes disponibles",
    "api.catalogTitle": "APIs para Biblia completa",
    "api.free": "Gratis/pública",
    "api.key": "Requiere clave",
    "api.review": "Validar licencia",
    "topics.faith": "Fe",
    "topics.prayer": "Oración",
    "topics.anxiety": "Ansiedad",
    "topics.family": "Familia",
    "topics.forgiveness": "Perdón",
    "plans.kicker": "Planes",
    "plans.title": "Caminos de lectura",
    "plans.start": "Iniciar",
    "plans.new.days": "7 días",
    "plans.new.title": "Comenzando con Jesus",
    "plans.new.copy": "Juan, Marcos y textos esenciales para nuevos creyentes.",
    "plans.prayer.days": "5 días",
    "plans.prayer.title": "Vida de oración",
    "plans.prayer.copy": "Una ruta simple para hablar con Dios con constancia.",
    "plans.peace.days": "6 días",
    "plans.peace.title": "Paz en días difíciles",
    "plans.peace.copy": "Pasajes para ansiedad, miedo, cansancio y esperanza.",
    "assistant.kicker": "IA con responsabilidad",
    "assistant.title": "Pregunta, estudia y revisa las referencias",
    "assistant.copy": "La IA debe apoyar el estudio, siempre apuntando a la Biblia y a una vida cristiana responsable.",
    "assistant.label": "Tu pregunta",
    "assistant.placeholder": "Ej.: ¿Cómo puedo empezar a leer la Biblia?",
    "assistant.button": "Buscar orientación",
    "assistant.loading": "Buscando una respuesta con referencias bíblicas...",
    "assistant.sampleTitle": "Ejemplo",
    "assistant.sample": "Pregunta sobre fe, oración, familia, ansiedad, perdón o cómo empezar a leer la Biblia.",
    "assistant.copyAnswer": "Copiar respuesta",
    "assistant.copied": "Respuesta copiada",
    "assistant.historyTitle": "Ultimas preguntas",
    "assistant.noHistory": "Las preguntas hechas aqui apareceran en este espacio.",
    "assistant.responseLabel": "Respuesta",
    "assistant.referencesLabel": "Referencias",
    "assistant.applicationLabel": "Aplicacion practica",
    "assistant.pastoralLabel": "Orientacion pastoral",
    "suggestions.start": "¿Cómo puedo empezar a leer la Biblia?",
    "suggestions.anxiety": "Que hago con la ansiedad?",
    "suggestions.forgiveness": "Como puedo perdonar?",
    "mission.kicker": "Vision global",
    "mission.title": "Comenzar en tres idiomas, llegar al mundo",
    "mission.copy": "ideIA nace en portugués, inglés y español. La estructura de contenido ya considera nuevas traducciones, audio, accesibilidad y apoyo para comunidades en diferentes países.",
    "sources.kicker": "Transparencia",
    "sources.title": "Fuentes y licencias",
    "sources.copy": "ideIA usa versiones libres o autorizadas para lectura bíblica. Las traducciones protegidas solo se agregarán con permiso.",
    "sources.free.status": "Disponible",
    "sources.free.title": "Lectura inicial",
    "sources.free.copy": "La app ya tiene muestras locales e integración con proveedores públicos para lectura y pruebas.",
    "sources.licensed.status": "En validación",
    "sources.licensed.title": "Traducciones protegidas",
    "sources.licensed.copy": "NVI, NAA, NTLH, NVT y otras versiones solo se usarán con licencia o fuente autorizada.",
    "sources.ai.status": "Responsable",
    "sources.ai.title": "Uso con IA",
    "sources.ai.copy": "La IA apoya el estudio, pero debe apuntar a la Biblia, referencias y orientación cristiana madura.",
    "sources.policy.status": "Límites claros",
    "sources.policy.title": "Política de orientación",
    "sources.policy.copy": "ideIA no reemplaza la Biblia, la iglesia local, ni el consejo pastoral, médico, psicológico o legal.",
    "journey.kicker": "Mi jornada",
    "journey.title": "Continúa donde paraste",
    "journey.saved": "versículos guardados",
    "journey.progress": "días completados",
    "journey.questions": "preguntas recientes",
    answerEmpty: "Escribe una pregunta para recibir una orientacion inicial.",
    answerError: "No fue posible conectar con el asistente ahora. Use una orientacion local inicial.",
    answerPrefix: "Para estudiar esto, comienza con",
    answerSuffix: "Lee el pasaje completo, ora y conversa con liderazgo cristiano maduro cuando la decision implique consejo personal.",
    bibleDefault: "Elige un tema o escribe una busqueda para comenzar.",
    bibleNoResult: "Aún no encontré ese tema. Prueba fe, oración, ansiedad, familia o perdón.",
    shareCopied: "Devocional copiado.",
    planSelected: "Plan seleccionado",
    planProgress: "progreso"
  }
};

const bibleTopics = {
  pt: {
    faith: {
      title: "Fé",
      reference: "Hebreus 11:1",
      text: "Ora, a fé é a certeza de coisas que se esperam, a convicção de fatos que se não veem.",
      application: "Fé é confiar em Deus antes de ver tudo resolvido."
    },
    prayer: {
      title: "Oração",
      reference: "Mateus 6:9-13",
      text: "Jesus ensinou seus discípulos a orar com reverência, dependência e perdão.",
      application: "Comece de forma simples: adore, apresente suas necessidades e submeta sua vontade a Deus."
    },
    anxiety: {
      title: "Ansiedade",
      reference: "Filipenses 4:6-7",
      text: "Não andeis ansiosos de coisa alguma; em tudo, porém, sejam conhecidas diante de Deus as vossas petições.",
      application: "Transforme preocupação em oração específica."
    },
    family: {
      title: "Família",
      reference: "Josue 24:15",
      text: "Eu e a minha casa serviremos ao Senhor.",
      application: "A casa também é lugar de culto, ensino e exemplo."
    },
    forgiveness: {
      title: "Perdão",
      reference: "Efesios 4:32",
      text: "Sede uns para com os outros benignos, compassivos, perdoando-vos uns aos outros.",
      application: "Perdoar não apaga a justiça, mas entrega o coração ao caminho de Cristo."
    }
  },
  en: {
    faith: {
      title: "Faith",
      reference: "Hebrews 11:1",
      text: "Faith is the assurance of things hoped for, the conviction of things not seen.",
      application: "Faith trusts God before everything is visible."
    },
    prayer: {
      title: "Prayer",
      reference: "Matthew 6:9-13",
      text: "Jesus taught his disciples to pray with reverence, dependence, and forgiveness.",
      application: "Start simply: worship, bring your needs, and submit your will to God."
    },
    anxiety: {
      title: "Anxiety",
      reference: "Philippians 4:6-7",
      text: "Do not be anxious about anything, but in everything let your requests be made known to God.",
      application: "Turn worry into specific prayer."
    },
    family: {
      title: "Family",
      reference: "Joshua 24:15",
      text: "As for me and my house, we will serve the Lord.",
      application: "Home is also a place of worship, teaching, and example."
    },
    forgiveness: {
      title: "Forgiveness",
      reference: "Ephesians 4:32",
      text: "Be kind to one another, tenderhearted, forgiving one another.",
      application: "Forgiveness does not erase justice, but gives the heart to Christ's way."
    }
  },
  es: {
    faith: {
      title: "Fe",
      reference: "Hebreos 11:1",
      text: "La fe es la certeza de lo que se espera, la conviccion de lo que no se ve.",
      application: "La fe confia en Dios antes de verlo todo resuelto."
    },
    prayer: {
      title: "Oracion",
      reference: "Mateo 6:9-13",
      text: "Jesus enseno a sus discipulos a orar con reverencia, dependencia y perdon.",
      application: "Comienza simple: adora, presenta tus necesidades y somete tu voluntad a Dios."
    },
    anxiety: {
      title: "Ansiedad",
      reference: "Filipenses 4:6-7",
      text: "Por nada esteis afanosos, sino sean conocidas vuestras peticiones delante de Dios.",
      application: "Convierte la preocupacion en oracion especifica."
    },
    family: {
      title: "Familia",
      reference: "Josue 24:15",
      text: "Yo y mi casa serviremos a Jehova.",
      application: "El hogar tambien es lugar de adoracion, ensenanza y ejemplo."
    },
    forgiveness: {
      title: "Perdon",
      reference: "Efesios 4:32",
      text: "Sed benignos unos con otros, misericordiosos, perdonandoos unos a otros.",
      application: "Perdonar no borra la justicia, pero entrega el corazon al camino de Cristo."
    }
  }
};

const bibleLibrary = {
  pt: {
    "almeida-demo": {
      name: "Almeida histórica (demo)",
      license: "Domínio público a validar na importação completa",
      books: {
        "João": {
          "1": [
            "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.",
            "Ele estava no princípio com Deus.",
            "Todas as coisas foram feitas por ele, e sem ele nada do que foi feito se fez.",
            "Nele estava a vida, e a vida era a luz dos homens.",
            "E a luz resplandece nas trevas, e as trevas não a compreenderam."
          ]
        },
        "Salmos": {
          "23": [
            "O Senhor é o meu pastor; nada me faltará.",
            "Deitar-me faz em verdes pastos, guia-me mansamente a aguas tranquilas.",
            "Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.",
            "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo."
          ]
        }
      }
    }
  },
  en: {
    "web": {
      name: "World English Bible",
      license: "Public Domain",
      books: {
        "John": {
          "1": [
            "In the beginning was the Word, and the Word was with God, and the Word was God.",
            "The same was in the beginning with God.",
            "All things were made through him. Without him, nothing was made that has been made.",
            "In him was life, and the life was the light of men.",
            "The light shines in the darkness, and the darkness has not overcome it."
          ]
        },
        "Psalms": {
          "23": [
            "Yahweh is my shepherd: I shall lack nothing.",
            "He makes me lie down in green pastures. He leads me beside still waters.",
            "He restores my soul. He guides me in the paths of righteousness for his name's sake.",
            "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me."
          ]
        }
      }
    },
    "kjv": {
      name: "King James Version",
      license: "Public Domain in many jurisdictions",
      books: {
        "John": {
          "1": [
            "In the beginning was the Word, and the Word was with God, and the Word was God.",
            "The same was in the beginning with God.",
            "All things were made by him; and without him was not any thing made that was made.",
            "In him was life; and the life was the light of men.",
            "And the light shineth in darkness; and the darkness comprehended it not."
          ]
        },
        "Psalms": {
          "23": [
            "The Lord is my shepherd; I shall not want.",
            "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
            "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
            "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me."
          ]
        }
      }
    }
  },
  es: {
    "rv1909": {
      name: "Reina-Valera 1909",
      license: "Dominio Publico",
      books: {
        "Juan": {
          "1": [
            "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.",
            "Este era en el principio con Dios.",
            "Todas las cosas por el fueron hechas; y sin el nada de lo que es hecho, fue hecho.",
            "En el estaba la vida, y la vida era la luz de los hombres.",
            "Y la luz en las tinieblas resplandece; mas las tinieblas no la comprendieron."
          ]
        },
        "Salmos": {
          "23": [
            "Jehova es mi pastor; nada me faltara.",
            "En lugares de delicados pastos me hara yacer: junto a aguas de reposo me pastoreara.",
            "Confortara mi alma; guiara me por sendas de justicia por amor de su nombre.",
            "Aunque ande en valle de sombra de muerte, no temere mal alguno; porque tu estaras conmigo."
          ]
        }
      }
    }
  }
};

const bibleVersionCatalog = {
  pt: [
    { id: "almeida-demo", name: "Almeida histórica", status: "sample", note: "Base demonstrativa. Antes da Bíblia completa, validar fonte e domínio público." },
    { id: "acf", name: "Almeida Corrigida Fiel", status: "licenseRequired", note: "Código: acf. Adicionar somente com permissão/licença ou fonte autorizada." },
    { id: "aa", name: "Almeida Revisada Imprensa Bíblica", status: "licenseRequired", note: "Código: aa. Validar licença antes da importação completa." },
    { id: "ara", name: "Almeida Revista e Atualizada", status: "licenseRequired", note: "Código: ara. Tradução protegida; exige permissão/licença." },
    { id: "arc", name: "Almeida Revista e Corrigida", status: "licenseRequired", note: "Código: arc. Validar licença/edição antes da importação." },
    { id: "rc69", name: "Almeida Revista e Corrigida 1969", status: "licenseRequired", note: "Código: rc69. Validar licença/edição antes da importação." },
    { id: "bkj", name: "Bíblia King James", status: "licenseRequired", note: "Código: bkj. Tradução protegida; exige permissão/licença." },
    { id: "naa", name: "Nova Almeida Atualizada", status: "licenseRequired", note: "Código: naa. Tradução moderna protegida; exige permissão/licença." },
    { id: "ntlh", name: "Nova Tradução na Linguagem de Hoje", status: "licenseRequired", note: "Código: ntlh. Tradução moderna protegida; exige permissão/licença." },
    { id: "nvi", name: "Nova Versão Internacional", status: "licenseRequired", note: "Código: nvi. Tradução moderna protegida; exige permissão/licença." },
    { id: "nvt", name: "Nova Versão Transformadora", status: "licenseRequired", note: "Código: nvt. Tradução moderna protegida; exige permissão/licença." },
    { id: "ol", name: "O Livro", status: "licenseRequired", note: "Código: ol. Validar licença e permissão antes da importação." },
    { id: "tb", name: "Sociedade Bíblica Britânica", status: "licenseRequired", note: "Código: tb. Validar licença/edição antes da importação." },
    { id: "vc", name: "Versão Católica", status: "licenseRequired", note: "Código: vc. Validar licença e permissão antes da importação." }
  ],
  en: [
    { id: "web", name: "World English Bible", status: "available", note: "Public Domain." },
    { id: "kjv", name: "King James Version", status: "available", note: "Public domain in many jurisdictions; revisar distribuicao fora dos EUA/Reino Unido." },
    { id: "niv", name: "New International Version", status: "licenseRequired", note: "Modern translation; license required." },
    { id: "esv", name: "English Standard Version", status: "licenseRequired", note: "Modern translation; license required." }
  ],
  es: [
    { id: "rv1909", name: "Reina-Valera 1909", status: "available", note: "Dominio Publico." },
    { id: "rvr1960", name: "Reina-Valera 1960", status: "licenseRequired", note: "Traducion moderna protegida; requiere licencia." },
    { id: "nvi-es", name: "Nueva Version Internacional", status: "licenseRequired", note: "Traduccion moderna protegida; requiere licencia." }
  ]
};

const bibleApiCatalog = [
  {
    name: "ABibliaDigital",
    url: "https://www.abibliadigital.com.br/",
    status: "free",
    note: "REST API com versões como nvi, ra, acf, kjv, bbe, apee e rvr. Boa candidata para iniciar a leitura por capítulos."
  },
  {
    name: "Bíblia Search API",
    url: "https://pesquisarnabiblia.com.br/api-projeto/public/",
    status: "key",
    note: "API REST para busca e navegação, com Bearer token, filtros por versão, livro, capítulo e intervalo."
  },
  {
    name: "Bíblia em Português",
    url: "https://bibliaemportugues.com.br/",
    status: "review",
    note: "Referencia de 14 versoes em portugues. Antes de usar como fonte de dados, validar se ha API publica e permissao de uso."
  },
  {
    name: "bible-api.com",
    url: "https://bible-api.com/",
    status: "free",
    note: "API JSON simples para passagens e traduções como WEB e KJV. Melhor para inglês e referências diretas."
  },
  {
    name: "API.Bible",
    url: "https://docs.api.bible/",
    status: "key",
    note: "Catalogo amplo e licenciamento unificado. Exige API key e plano conforme as versoes desejadas."
  }
];

const planDetails = {
  pt: {
    new: ["Dia 1: João 1", "Dia 2: Marcos 1", "Dia 3: João 3", "Dia 4: Lucas 15", "Dia 5: Romanos 5", "Dia 6: Efésios 2", "Dia 7: Marcos 16"],
    prayer: ["Dia 1: Mateus 6:9-13", "Dia 2: Salmos 23", "Dia 3: Jeremias 33:3", "Dia 4: 1 Tessalonicenses 5:17", "Dia 5: Tiago 5:13-16"],
    peace: ["Dia 1: Filipenses 4:6-7", "Dia 2: Mateus 6:25-34", "Dia 3: Salmos 46", "Dia 4: João 14:27", "Dia 5: 1 Pedro 5:7", "Dia 6: Romanos 8:38-39"]
  },
  en: {
    new: ["Day 1: John 1", "Day 2: Mark 1", "Day 3: John 3", "Day 4: Luke 15", "Day 5: Romans 5", "Day 6: Ephesians 2", "Day 7: Mark 16"],
    prayer: ["Day 1: Matthew 6:9-13", "Day 2: Psalm 23", "Day 3: Jeremiah 33:3", "Day 4: 1 Thessalonians 5:17", "Day 5: James 5:13-16"],
    peace: ["Day 1: Philippians 4:6-7", "Day 2: Matthew 6:25-34", "Day 3: Psalm 46", "Day 4: John 14:27", "Day 5: 1 Peter 5:7", "Day 6: Romans 8:38-39"]
  },
  es: {
    new: ["Dia 1: Juan 1", "Dia 2: Marcos 1", "Dia 3: Juan 3", "Dia 4: Lucas 15", "Dia 5: Romanos 5", "Dia 6: Efesios 2", "Dia 7: Marcos 16"],
    prayer: ["Dia 1: Mateo 6:9-13", "Dia 2: Salmo 23", "Dia 3: Jeremias 33:3", "Dia 4: 1 Tesalonicenses 5:17", "Dia 5: Santiago 5:13-16"],
    peace: ["Dia 1: Filipenses 4:6-7", "Dia 2: Mateo 6:25-34", "Dia 3: Salmo 46", "Dia 4: Juan 14:27", "Dia 5: 1 Pedro 5:7", "Dia 6: Romanos 8:38-39"]
  }
};

const references = {
  pt: [
    { match: ["ansiedade", "medo", "preocupacao"], text: "Filipenses 4:6-7 e Mateus 6:25-34" },
    { match: ["perdao", "culpa", "arrependimento"], text: "1 João 1:9, Efésios 4:32 e Mateus 18:21-22" },
    { match: ["familia", "casamento", "filhos"], text: "Josué 24:15, Efésios 5:21-33 e Provérbios 22:6" },
    { match: ["oracao", "orar"], text: "Mateus 6:9-13, 1 Tessalonicenses 5:17 e Jeremias 33:3" },
    { match: ["comecar", "ler", "biblia"], text: "João 1, Marcos 1 e Salmos 119:105" }
  ],
  en: [
    { match: ["anxiety", "fear", "worry"], text: "Philippians 4:6-7 and Matthew 6:25-34" },
    { match: ["forgiveness", "guilt", "repentance"], text: "1 John 1:9, Ephesians 4:32, and Matthew 18:21-22" },
    { match: ["family", "marriage", "children"], text: "Joshua 24:15, Ephesians 5:21-33, and Proverbs 22:6" },
    { match: ["prayer", "pray"], text: "Matthew 6:9-13, 1 Thessalonians 5:17, and Jeremiah 33:3" },
    { match: ["start", "read", "bible"], text: "John 1, Mark 1, and Psalm 119:105" }
  ],
  es: [
    { match: ["ansiedad", "miedo", "preocupacion"], text: "Filipenses 4:6-7 y Mateo 6:25-34" },
    { match: ["perdon", "culpa", "arrepentimiento"], text: "1 Juan 1:9, Efesios 4:32 y Mateo 18:21-22" },
    { match: ["familia", "matrimonio", "hijos"], text: "Josué 24:15, Efesios 5:21-33 y Proverbios 22:6" },
    { match: ["oracion", "orar"], text: "Mateo 6:9-13, 1 Tesalonicenses 5:17 y Jeremias 33:3" },
    { match: ["empezar", "leer", "biblia"], text: "Juan 1, Marcos 1 y Salmo 119:105" }
  ]
};

let currentLang = localStorage.getItem("ideia-lang") || "pt";
let remoteChapter = null;

const pastoralGuidancePhrases = [
  "ore e converse com uma liderança cristã madura quando a decisão envolver aconselhamento pessoal.",
  "ore e converse com uma lideranca crista madura quando a decisao envolver aconselhamento pessoal.",
  "pray, and talk with mature Christian leadership when the decision involves personal counsel.",
  "ora y conversa con liderazgo cristiano maduro cuando la decisión implique consejo personal.",
  "ora y conversa con liderazgo cristiano maduro cuando la decision implique consejo personal."
];

const suggestionQuestions = {
  pt: {
    start: "Como posso começar a ler a Bíblia?",
    anxiety: "Estou com ansiedade, o que a Bíblia diz?",
    forgiveness: "Como posso liberar perdão segundo a Bíblia?"
  },
  en: {
    start: "How can I start reading the Bible?",
    anxiety: "I feel anxious. What does the Bible say?",
    forgiveness: "How can I forgive according to the Bible?"
  },
  es: {
    start: "¿Cómo puedo empezar a leer la Biblia?",
    anxiety: "Siento ansiedad. ¿Qué dice la Biblia?",
    forgiveness: "¿Cómo puedo perdonar según la Biblia?"
  }
};

let lastAnswerText = "";

const remoteProviderVersions = {
  abibliadigital: [
    { value: "acf", label: "ACF" },
    { value: "nvi", label: "NVI" },
    { value: "ra", label: "RA" }
  ],
  bibleapi: [
    { value: "web", label: "WEB" },
    { value: "kjv", label: "KJV" }
  ],
  githubbible: [
    { value: "acf", label: "ACF" },
    { value: "nvi", label: "NVI" },
    { value: "aa", label: "AA" },
    { value: "arc", label: "ARC" },
    { value: "kja", label: "KJA" }
  ]
};

const bibleBookChapters = [
  ["Genesis", 50], ["Exodus", 40], ["Leviticus", 27], ["Numbers", 36], ["Deuteronomy", 34],
  ["Joshua", 24], ["Judges", 21], ["Ruth", 4], ["1 Samuel", 31], ["2 Samuel", 24],
  ["1 Kings", 22], ["2 Kings", 25], ["1 Chronicles", 29], ["2 Chronicles", 36],
  ["Ezra", 10], ["Nehemiah", 13], ["Esther", 10], ["Job", 42], ["Psalms", 150],
  ["Proverbs", 31], ["Ecclesiastes", 12], ["Song of Solomon", 8], ["Isaiah", 66],
  ["Jeremiah", 52], ["Lamentations", 5], ["Ezekiel", 48], ["Daniel", 12], ["Hosea", 14],
  ["Joel", 3], ["Amos", 9], ["Obadiah", 1], ["Jonah", 4], ["Micah", 7], ["Nahum", 3],
  ["Habakkuk", 3], ["Zephaniah", 3], ["Haggai", 2], ["Zechariah", 14], ["Malachi", 4],
  ["Matthew", 28], ["Mark", 16], ["Luke", 24], ["John", 21], ["Acts", 28], ["Romans", 16],
  ["1 Corinthians", 16], ["2 Corinthians", 13], ["Galatians", 6], ["Ephesians", 6],
  ["Philippians", 4], ["Colossians", 4], ["1 Thessalonians", 5], ["2 Thessalonians", 3],
  ["1 Timothy", 6], ["2 Timothy", 4], ["Titus", 3], ["Philemon", 1], ["Hebrews", 13],
  ["James", 5], ["1 Peter", 5], ["2 Peter", 3], ["1 John", 5], ["2 John", 1],
  ["3 John", 1], ["Jude", 1], ["Revelation", 22]
];

const bibleBookChaptersPt = [
  ["Gênesis", 50], ["Êxodo", 40], ["Levítico", 27], ["Números", 36], ["Deuteronômio", 34],
  ["Josué", 24], ["Juízes", 21], ["Rute", 4], ["1 Samuel", 31], ["2 Samuel", 24],
  ["1 Reis", 22], ["2 Reis", 25], ["1 Crônicas", 29], ["2 Crônicas", 36],
  ["Esdras", 10], ["Neemias", 13], ["Ester", 10], ["Jó", 42], ["Salmos", 150],
  ["Provérbios", 31], ["Eclesiastes", 12], ["Cantares", 8], ["Isaías", 66],
  ["Jeremias", 52], ["Lamentações", 5], ["Ezequiel", 48], ["Daniel", 12], ["Oséias", 14],
  ["Joel", 3], ["Amós", 9], ["Obadias", 1], ["Jonas", 4], ["Miquéias", 7], ["Naum", 3],
  ["Habacuque", 3], ["Sofonias", 3], ["Ageu", 2], ["Zacarias", 14], ["Malaquias", 4],
  ["Mateus", 28], ["Marcos", 16], ["Lucas", 24], ["João", 21], ["Atos", 28], ["Romanos", 16],
  ["1 Coríntios", 16], ["2 Coríntios", 13], ["Gálatas", 6], ["Efésios", 6],
  ["Filipenses", 4], ["Colossenses", 4], ["1 Tessalonicenses", 5], ["2 Tessalonicenses", 3],
  ["1 Timóteo", 6], ["2 Timóteo", 4], ["Tito", 3], ["Filemom", 1], ["Hebreus", 13],
  ["Tiago", 5], ["1 Pedro", 5], ["2 Pedro", 3], ["1 João", 5], ["2 João", 1],
  ["3 João", 1], ["Judas", 1], ["Apocalipse", 22]
];

const githubBibleBookCodes = {
  genesis: "gn",
  genese: "gn",
  exodo: "ex",
  levitico: "lv",
  numeros: "nm",
  deuteronomio: "dt",
  josue: "js",
  juizes: "jud",
  rute: "rt",
  "1samuel": "1sm",
  "2samuel": "2sm",
  "1reis": "1kgs",
  "2reis": "2kgs",
  "1cronicas": "1ch",
  "2cronicas": "2ch",
  esdras: "ezr",
  neemias: "ne",
  ester: "et",
  jo: "job",
  salmos: "ps",
  proverbios: "prv",
  eclesiastes: "ec",
  cantares: "so",
  isaias: "is",
  jeremias: "jr",
  lamentacoes: "lm",
  ezequiel: "ez",
  daniel: "dn",
  oseias: "ho",
  joel: "jl",
  amos: "am",
  obadias: "ob",
  jonas: "jn",
  miqueias: "mi",
  naum: "na",
  habacuque: "hk",
  sofonias: "zp",
  ageu: "hg",
  zacarias: "zc",
  malaquias: "ml",
  mateus: "mt",
  marcos: "mk",
  lucas: "lk",
  joao: "jo",
  atos: "act",
  romanos: "rm",
  "1corintios": "1co",
  "2corintios": "2co",
  galatas: "gl",
  efesios: "eph",
  filipenses: "ph",
  colossenses: "cl",
  "1tessalonicenses": "1ts",
  "2tessalonicenses": "2ts",
  "1timoteo": "1tm",
  "2timoteo": "2tm",
  tito: "tt",
  filemom: "phm",
  hebreus: "hb",
  tiago: "jm",
  "1pedro": "1pe",
  "2pedro": "2pe",
  "1joao": "1jo",
  "2joao": "2jo",
  "3joao": "3jo",
  judas: "jd",
  apocalipse: "re"
};

function makeRemoteBooks() {
  return Object.fromEntries(
    bibleBookChapters.map(([book, chapters]) => [
      book,
      Object.fromEntries(Array.from({ length: chapters }, (_, index) => [String(index + 1), []]))
    ])
  );
}

function makeRemoteBooksPt() {
  return Object.fromEntries(
    bibleBookChaptersPt.map(([book, chapters]) => [
      book,
      Object.fromEntries(Array.from({ length: chapters }, (_, index) => [String(index + 1), []]))
    ])
  );
}

const remoteReaderVersions = {
  pt: {
    "acf-json": {
      name: "Almeida Corrigida Fiel completa",
      license: "JSON público via MaatheusGois/bible. Validar licença antes de publicação comercial.",
      provider: "githubbible",
      remoteVersion: "acf",
      books: makeRemoteBooksPt()
    },
    "nvi-json": {
      name: "Nova Versão Internacional completa",
      license: "JSON público via MaatheusGois/bible. Exige validação de licença antes de publicação comercial.",
      provider: "githubbible",
      remoteVersion: "nvi",
      books: makeRemoteBooksPt()
    },
    "aa-json": {
      name: "Almeida Revisada Imprensa Bíblica completa",
      license: "JSON público via MaatheusGois/bible. Validar licença antes de publicação comercial.",
      provider: "githubbible",
      remoteVersion: "aa",
      books: makeRemoteBooksPt()
    },
    "arc-json": {
      name: "Almeida Revista e Corrigida completa",
      license: "JSON público via MaatheusGois/bible. Validar licença antes de publicação comercial.",
      provider: "githubbible",
      remoteVersion: "arc",
      books: makeRemoteBooksPt()
    },
    "kja-json": {
      name: "King James Fiel completa",
      license: "JSON público via MaatheusGois/bible. Validar licença antes de publicação comercial.",
      provider: "githubbible",
      remoteVersion: "kja",
      books: makeRemoteBooksPt()
    },
    "acf-api": {
      name: "Almeida Corrigida Fiel completa",
      license: "Via ABíbliaDigital. Validar licença antes de publicação comercial.",
      provider: "abibliadigital",
      remoteVersion: "acf",
      books: makeRemoteBooksPt()
    },
    "nvi-api": {
      name: "Nova Versão Internacional completa",
      license: "Via ABíbliaDigital. Exige validação de licença antes de publicação comercial.",
      provider: "abibliadigital",
      remoteVersion: "nvi",
      books: makeRemoteBooksPt()
    },
    "ra-api": {
      name: "Almeida Revista e Atualizada completa",
      license: "Via ABíbliaDigital. Exige validação de licença antes de publicação comercial.",
      provider: "abibliadigital",
      remoteVersion: "ra",
      books: makeRemoteBooksPt()
    },
    "web-full": {
      name: "World English Bible completa",
      license: "Public Domain via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "web",
      books: makeRemoteBooks()
    },
    "kjv-full": {
      name: "King James Version completa",
      license: "Public Domain em muitas jurisdicoes via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "kjv",
      books: makeRemoteBooks()
    }
  },
  en: {
    "web-full": {
      name: "World English Bible complete",
      license: "Public Domain via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "web",
      books: makeRemoteBooks()
    },
    "kjv-full": {
      name: "King James Version complete",
      license: "Public Domain in many jurisdictions via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "kjv",
      books: makeRemoteBooks()
    }
  },
  es: {
    "web-full": {
      name: "World English Bible completa",
      license: "Public Domain via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "web",
      books: makeRemoteBooks()
    },
    "kjv-full": {
      name: "King James Version completa",
      license: "Public Domain en muchas jurisdicciones via bible-api.com",
      provider: "bibleapi",
      remoteVersion: "kjv",
      books: makeRemoteBooks()
    }
  }
};

function getAvailableReaderVersions() {
  return {
    ...(bibleLibrary[currentLang] || bibleLibrary.pt),
    ...(remoteReaderVersions[currentLang] || {})
  };
}

function getReaderVersionData(version = getSelectedVersion()) {
  const versions = getAvailableReaderVersions();
  return versions[version] || versions[Object.keys(versions)[0]];
}

function translate(lang) {
  currentLang = translations[lang] ? lang : "pt";
  localStorage.setItem("ideia-lang", currentLang);
  document.documentElement.lang = currentLang === "pt" ? "pt-BR" : currentLang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[currentLang][key] || key;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    node.placeholder = translations[currentLang][key] || "";
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });

  const bibleResult = document.querySelector("#bibleResult");
  if (bibleResult?.dataset.selectedTopic) {
    renderBibleResult(bibleResult.dataset.selectedTopic);
  } else {
    renderBibleDefault();
  }
  setupBibleReader();
  renderVersionCatalog();
  renderApiCatalog();
  renderSelectedPlan();
  renderQuestionHistory();
  renderJourney();
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderBibleResult(topic) {
  const result = document.querySelector("#bibleResult");
  const data = bibleTopics[currentLang][topic];

  if (!data) {
    result.innerHTML = `<strong>ideIA</strong><p>${translations[currentLang].bibleNoResult}</p>`;
    return;
  }

  result.innerHTML = "";
  const title = document.createElement("strong");
  title.textContent = `${data.title} - ${data.reference}`;
  const text = document.createElement("p");
  text.textContent = `${data.text} ${data.application}`;
  result.append(title, text);
}

function renderBibleDefault() {
  const result = document.querySelector("#bibleResult");
  if (!result || result.dataset.selectedTopic) {
    return;
  }

  result.innerHTML = `<strong>ideIA</strong><p>${translations[currentLang].bibleDefault}</p>`;
}

function searchBible() {
  const input = document.querySelector("#bibleSearch");
  const value = normalize(input.value);
  const readerMatch = searchCurrentReader(value);

  if (readerMatch) {
    document.querySelector("#bibleResult").dataset.selectedTopic = "";
    renderReaderSearchResult(readerMatch);
    return;
  }

  const topics = bibleTopics[currentLang];
  const found = Object.keys(topics).find((key) => {
    const topic = topics[key];
    return [key, topic.title, topic.reference, topic.text, topic.application]
      .map(normalize)
      .some((text) => text.includes(value) || value.includes(text));
  });

  document.querySelector("#bibleResult").dataset.selectedTopic = found || "";
  renderBibleResult(found);
}

function getCurrentReaderVerses() {
  if (remoteChapter) {
    return remoteChapter.verses.map((verse) => ({
      reference: `${remoteChapter.bookName} ${remoteChapter.chapter}:${verse.number}`,
      text: verse.text
    }));
  }

  const version = getSelectedVersion();
  const book = document.querySelector("#bookSelect").value;
  const chapter = document.querySelector("#chapterSelect").value;
  const data = getReaderVersionData(version);
  if (data.provider && !remoteChapter) {
    return [];
  }
  const verses = data.books[book][chapter] || [];
  return verses.map((text, index) => ({
    reference: `${book} ${chapter}:${index + 1}`,
    text
  }));
}

function searchCurrentReader(value) {
  if (!value) {
    return null;
  }

  return getCurrentReaderVerses().find((verse) =>
    normalize(`${verse.reference} ${verse.text}`).includes(value)
  );
}

function renderReaderSearchResult(match) {
  const result = document.querySelector("#bibleResult");
  result.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = match.reference;
  const text = document.createElement("p");
  text.textContent = match.text;
  result.append(title, text);
}

function selectTopic(topic) {
  document.querySelector("#bibleSearch").value = bibleTopics[currentLang][topic]?.title || "";
  document.querySelector("#bibleResult").dataset.selectedTopic = topic;
  renderBibleResult(topic);
}

function setupBibleReader() {
  remoteChapter = null;
  const versionSelect = document.querySelector("#versionSelect");
  const bookSelect = document.querySelector("#bookSelect");
  const chapterSelect = document.querySelector("#chapterSelect");
  if (!versionSelect || !bookSelect || !chapterSelect) {
    return;
  }

  const versions = getAvailableReaderVersions();
  const savedVersion = localStorage.getItem(`ideia-bible-version-${currentLang}`);
  const selectedVersion = versions[savedVersion] ? savedVersion : Object.keys(versions)[0];

  fillSelect(
    versionSelect,
    Object.entries(versions).map(([value, data]) => ({ value, label: data.name })),
    selectedVersion
  );
  setupBookSelect();
  setupRemoteVersions();
}

function setupBookSelect() {
  remoteChapter = null;
  const version = getSelectedVersion();
  const bookSelect = document.querySelector("#bookSelect");
  const savedBook = localStorage.getItem(`ideia-bible-book-${currentLang}-${version}`);
  const books = getReaderVersionData(version).books;
  const selectedBook = books[savedBook] ? savedBook : Object.keys(books)[0];

  fillSelect(
    bookSelect,
    Object.keys(books).map((book) => ({ value: book, label: book })),
    selectedBook
  );
  setupChapterSelect();
}

function setupChapterSelect() {
  remoteChapter = null;
  const version = getSelectedVersion();
  const book = document.querySelector("#bookSelect").value;
  const chapterSelect = document.querySelector("#chapterSelect");
  const chapters = getReaderVersionData(version).books[book];
  const savedChapter = localStorage.getItem(`ideia-bible-chapter-${currentLang}-${version}-${book}`);
  const selectedChapter = chapters[savedChapter] ? savedChapter : Object.keys(chapters)[0];

  fillSelect(
    chapterSelect,
    Object.keys(chapters).map((chapter) => ({ value: chapter, label: chapter })),
    selectedChapter
  );
  renderBibleReader();
}

function fillSelect(select, options, selectedValue) {
  select.replaceChildren();
  options.forEach((option) => {
    const node = document.createElement("option");
    node.value = option.value;
    node.textContent = option.label;
    node.selected = option.value === selectedValue;
    select.appendChild(node);
  });
}

function getSelectedVersion() {
  const versions = getAvailableReaderVersions();
  return document.querySelector("#versionSelect").value || Object.keys(versions)[0];
}

function renderBibleReader() {
  const version = getSelectedVersion();
  const book = document.querySelector("#bookSelect").value;
  const chapter = document.querySelector("#chapterSelect").value;
  const data = getReaderVersionData(version);

  if (
    remoteChapter &&
    data.provider &&
    remoteChapter.version === data.remoteVersion &&
    normalize(remoteChapter.bookName) === normalize(book) &&
    Number(remoteChapter.chapter) === Number(chapter)
  ) {
    renderRemoteBibleReader();
    return;
  }

  if (remoteChapter && !data.provider) {
    remoteChapter = null;
  }

  if (data.provider) {
    loadRemoteReaderChapter(data, book, chapter);
    return;
  }
  const verses = data.books[book][chapter];
  const reader = document.querySelector("#bibleReader");

  localStorage.setItem(`ideia-bible-version-${currentLang}`, version);
  localStorage.setItem(`ideia-bible-book-${currentLang}-${version}`, book);
  localStorage.setItem(`ideia-bible-chapter-${currentLang}-${version}-${book}`, chapter);
  reader.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = `${book} ${chapter}`;
  const meta = document.createElement("p");
  meta.className = "reader-meta";
  meta.textContent = `${data.name} - ${data.license}`;
  const list = document.createElement("ol");

  verses.forEach((verse, index) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = verse;
    item.append(text);
    list.appendChild(item);
  });

  const notice = document.createElement("p");
  notice.className = "reader-notice";
  notice.textContent = translations[currentLang]["reader.notice"];
  reader.append(title, meta, list, notice);
  document.querySelector("#versionCompare").replaceChildren();
  renderSavedVerses();
}

function renderRemoteBibleReader() {
  const reader = document.querySelector("#bibleReader");
  reader.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = `${remoteChapter.bookName} ${remoteChapter.chapter}`;
  const meta = document.createElement("p");
  meta.className = "reader-meta";
  meta.textContent = `${remoteChapter.provider || "API"} - ${remoteChapter.versionName || remoteChapter.version}`;
  const list = document.createElement("ol");

  remoteChapter.verses.forEach((verse) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = verse.text;
    item.append(text);
    list.appendChild(item);
  });

  const notice = document.createElement("p");
  notice.className = "reader-notice";
  notice.textContent = translations[currentLang]["reader.remoteNotice"];
  reader.append(title, meta, list, notice);
  renderSavedVerses();
}

async function fetchBibleChapterData(provider, version, book, chapter) {
  const localUrl = `/api/bible/chapter?provider=${encodeURIComponent(provider)}&version=${encodeURIComponent(version)}&book=${encodeURIComponent(book)}&chapter=${encodeURIComponent(chapter)}`;

  try {
    const response = await fetch(localUrl);
    if (response.ok) {
      return response.json();
    }
  } catch (error) {
    // Static hosting has no local API. Fall back to public JSON providers below.
  }

  if (provider === "githubbible") {
    return fetchGithubBibleChapter(version, book, chapter);
  }

  if (provider === "bibleapi") {
    return fetchBibleApiChapter(version, book, chapter);
  }

  throw new Error("Bible API request failed");
}

async function fetchGithubBibleChapter(version, book, chapter) {
  const code = githubBibleBookCodes[normalize(book)];
  if (!code) {
    throw new Error("Unsupported book for GitHub Bible JSON");
  }

  const response = await fetch(`https://raw.githubusercontent.com/maatheusgois/bible/main/versions/pt-br/${encodeURIComponent(version)}/${encodeURIComponent(code)}/${encodeURIComponent(code)}.json`);
  if (!response.ok) {
    throw new Error("GitHub Bible JSON request failed");
  }

  const payload = await response.json();
  const verses = payload.chapters?.[Number(chapter) - 1];
  if (!Array.isArray(verses)) {
    throw new Error("Bible chapter not found");
  }

  return {
    provider: "githubbible",
    version,
    book: code,
    bookName: payload.name || book,
    chapter: Number(chapter),
    versionName: version.toUpperCase(),
    verses: verses.map((text, index) => ({
      number: index + 1,
      text: String(text || "").trim()
    }))
  };
}

async function fetchBibleApiChapter(version, book, chapter) {
  const response = await fetch(`https://bible-api.com/${encodeURIComponent(`${book} ${chapter}`)}?translation=${encodeURIComponent(version)}`);
  if (!response.ok) {
    throw new Error("bible-api.com request failed");
  }

  const payload = await response.json();
  return {
    provider: "bibleapi",
    version,
    book,
    bookName: payload.reference?.replace(/\s+\d+.*/, "") || book,
    chapter: Number(chapter),
    versionName: payload.translation_name || version,
    verses: (payload.verses || []).map((verse) => ({
      number: Number(verse.verse),
      text: String(verse.text || "").trim()
    }))
  };
}

async function loadRemoteReaderChapter(data, book, chapter) {
  const reader = document.querySelector("#bibleReader");
  const version = getSelectedVersion();

  localStorage.setItem(`ideia-bible-version-${currentLang}`, version);
  localStorage.setItem(`ideia-bible-book-${currentLang}-${version}`, book);
  localStorage.setItem(`ideia-bible-chapter-${currentLang}-${version}-${book}`, chapter);
  reader.innerHTML = `<p class="reader-notice">${translations[currentLang]["reader.loadingRemote"]}</p>`;

  try {
    remoteChapter = await fetchBibleChapterData(data.provider, data.remoteVersion, book, chapter);
    renderRemoteBibleReader();
  } catch (error) {
    remoteChapter = null;
    reader.replaceChildren();
    const warning = document.createElement("p");
    warning.className = "reader-notice";
    warning.textContent = translations[currentLang]["reader.remoteError"];
    reader.appendChild(warning);
  }
}

async function loadRemoteChapter() {
  const reader = document.querySelector("#bibleReader");
  const provider = document.querySelector("#providerSelect").value;
  const version = document.querySelector("#remoteVersionSelect").value;
  const book = document.querySelector("#bookSelect").value;
  const chapter = document.querySelector("#chapterSelect").value;

  reader.innerHTML = `<p class="reader-notice">${translations[currentLang]["reader.loadingRemote"]}</p>`;

  try {
    remoteChapter = await fetchBibleChapterData(provider, version, book, chapter);
    renderRemoteBibleReader();
  } catch (error) {
    remoteChapter = null;
    renderBibleReader();
    const warning = document.createElement("p");
    warning.className = "reader-notice";
    warning.textContent = translations[currentLang]["reader.remoteError"];
    document.querySelector("#bibleReader").appendChild(warning);
  }
}

function setupRemoteVersions() {
  const provider = document.querySelector("#providerSelect").value;
  const versions = remoteProviderVersions[provider] || remoteProviderVersions.abibliadigital;
  fillSelect(document.querySelector("#remoteVersionSelect"), versions, versions[0].value);
}

function renderVersionCatalog() {
  const catalog = document.querySelector("#versionCatalog");
  if (!catalog) {
    return;
  }

  catalog.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = translations[currentLang]["reader.catalogTitle"];
  const grid = document.createElement("div");
  grid.className = "version-grid";

  bibleVersionCatalog[currentLang].forEach((version) => {
    const item = document.createElement("article");
    item.className = "version-item";
    const status = document.createElement("span");
    status.className = `version-status ${version.status}`;
    status.textContent = translations[currentLang][`reader.${version.status}`];
    const name = document.createElement("h3");
    name.textContent = version.name;
    const note = document.createElement("p");
    note.textContent = version.note;
    item.append(status, name, note);
    grid.appendChild(item);
  });

  catalog.append(title, grid);
}

function renderApiCatalog() {
  const catalog = document.querySelector("#apiCatalog");
  if (!catalog) {
    return;
  }

  catalog.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = translations[currentLang]["api.catalogTitle"];
  const grid = document.createElement("div");
  grid.className = "api-grid";

  bibleApiCatalog.forEach((api) => {
    const item = document.createElement("article");
    const status = document.createElement("span");
    status.className = `api-status ${api.status}`;
    status.textContent = translations[currentLang][`api.${api.status}`];
    const name = document.createElement("a");
    name.href = api.url;
    name.target = "_blank";
    name.rel = "noreferrer";
    name.textContent = api.name;
    const note = document.createElement("p");
    note.textContent = api.note;
    item.append(status, name, note);
    grid.appendChild(item);
  });

  catalog.append(title, grid);
}

function compareCurrentVersions() {
  const compare = document.querySelector("#versionCompare");
  const book = document.querySelector("#bookSelect").value;
  const chapter = document.querySelector("#chapterSelect").value;
  const availableVersions = Object.entries(bibleLibrary[currentLang]).filter(([, data]) =>
    data.books[book]?.[chapter]
  );

  compare.replaceChildren();

  if (availableVersions.length < 2) {
    const message = document.createElement("p");
    message.textContent = translations[currentLang]["reader.noCompare"];
    compare.appendChild(message);
    compare.classList.add("active");
    return;
  }

  availableVersions.forEach(([, data]) => {
    const card = document.createElement("article");
    const title = document.createElement("strong");
    title.textContent = data.name;
    const list = document.createElement("ol");

    data.books[book][chapter].forEach((verse) => {
      const item = document.createElement("li");
      item.textContent = verse;
      list.appendChild(item);
    });

    card.append(title, list);
    compare.appendChild(card);
  });

  compare.classList.add("active");
}

function createVerseId(language, version, book, chapter, verse) {
  return `${language}:${version}:${book}:${chapter}:${verse}`;
}

function getSavedVerses() {
  try {
    return JSON.parse(localStorage.getItem("ideia-saved-verses") || "[]");
  } catch (error) {
    return [];
  }
}

function setSavedVerses(verses) {
  localStorage.setItem("ideia-saved-verses", JSON.stringify(verses));
}

function isVerseSaved(id) {
  return getSavedVerses().some((verse) => verse.id === id);
}

function toggleSavedVerse(verse) {
  const verses = getSavedVerses();
  const exists = verses.some((item) => item.id === verse.id);
  const next = exists ? verses.filter((item) => item.id !== verse.id) : [verse, ...verses].slice(0, 30);
  setSavedVerses(next);
  renderBibleReader();
  renderJourney();
}

function renderSavedVerses() {
  const list = document.querySelector("#savedVersesList");
  if (!list) {
    return;
  }

  const verses = getSavedVerses();
  list.replaceChildren();

  if (!verses.length) {
    const empty = document.createElement("p");
    empty.textContent = translations[currentLang]["reader.noSaved"];
    list.appendChild(empty);
    return;
  }

  verses.forEach((verse) => {
    const item = document.createElement("article");
    const reference = document.createElement("strong");
    reference.textContent = `${verse.book} ${verse.chapter}:${verse.verse} - ${verse.versionName}`;
    const text = document.createElement("p");
    text.textContent = verse.text;
    const actions = document.createElement("div");
    actions.className = "verse-actions";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = translations[currentLang]["reader.copyVerse"];
    copy.addEventListener("click", () => copyText(`${verse.book} ${verse.chapter}:${verse.verse} - ${verse.text}`));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = translations[currentLang]["reader.removeSaved"];
    remove.addEventListener("click", () => {
      setSavedVerses(getSavedVerses().filter((item) => item.id !== verse.id));
      renderBibleReader();
      renderJourney();
    });
    actions.append(copy, remove);
    item.append(reference, text, actions);
    list.appendChild(item);
  });
}

async function copyText(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text).catch(() => {});
  }
}

function renderSelectedPlan() {
  const selected = localStorage.getItem("ideia-plan");
  if (!selected) {
    return;
  }

  renderPlan(selected);
}

function renderPlan(plan) {
  const result = document.querySelector("#planResult");
  const items = planDetails[currentLang][plan];
  const titleKey = `plans.${plan}.title`;
  const completed = getPlanProgress(plan);

  if (!items || !result) {
    return;
  }

  localStorage.setItem("ideia-plan", plan);
  result.classList.add("active");
  result.innerHTML = "";

  const title = document.createElement("strong");
  title.textContent = `${translations[currentLang].planSelected}: ${translations[currentLang][titleKey]}`;
  const progress = document.createElement("p");
  progress.className = "plan-progress";
  progress.textContent = `${completed.length}/${items.length} ${translations[currentLang].planProgress}`;
  const list = document.createElement("ul");

  items.forEach((item, index) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed.includes(index);
    checkbox.addEventListener("change", () => togglePlanDay(plan, index));
    label.append(checkbox, document.createTextNode(item));
    li.appendChild(label);
    list.appendChild(li);
  });

  result.append(title, progress, list);
  renderJourney();
}

function getPlanProgress(plan) {
  const saved = localStorage.getItem(`ideia-plan-progress-${plan}`);
  if (!saved) {
    return [];
  }

  try {
    const value = JSON.parse(saved);
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function togglePlanDay(plan, index) {
  const completed = new Set(getPlanProgress(plan));
  if (completed.has(index)) {
    completed.delete(index);
  } else {
    completed.add(index);
  }

  localStorage.setItem(`ideia-plan-progress-${plan}`, JSON.stringify([...completed].sort()));
  renderPlan(plan);
  renderJourney();
}

function answerQuestion() {
  return answerQuestionWithAi();
}

function renderAnswer(title, copy) {
  const answer = document.querySelector("#answer");
  answer.replaceChildren();

  const strong = document.createElement("strong");
  strong.textContent = title;
  const paragraph = document.createElement("p");
  appendHighlightedGuidance(paragraph, copy);

  answer.append(strong, paragraph);
}

function renderStructuredAnswer(data) {
  if (!data.sections) {
    renderAnswer(data.source === "openai" ? "ideIA IA" : data.references || "ideIA", data.answer);
    return;
  }

  const t = translations[currentLang];
  const answer = document.querySelector("#answer");
  const sections = [
    [t["assistant.responseLabel"], data.sections.answer],
    [t["assistant.referencesLabel"], data.sections.references],
    [t["assistant.applicationLabel"], data.sections.application],
    [t["assistant.pastoralLabel"], data.sections.pastoral]
  ];

  answer.replaceChildren();
  lastAnswerText = "";
  sections.forEach(([label, value]) => {
    if (!value) {
      return;
    }

    const section = document.createElement("div");
    section.className = "answer-section";
    const heading = document.createElement("strong");
    heading.textContent = label;
    const paragraph = document.createElement("p");
    if (label === t["assistant.referencesLabel"]) {
      appendReferenceLinks(paragraph, value);
    } else {
      appendHighlightedGuidance(paragraph, value);
    }
    section.append(heading, paragraph);
    answer.appendChild(section);
    lastAnswerText += `${label}: ${value}\n`;
  });
}

function appendHighlightedGuidance(node, copy) {
  const match = pastoralGuidancePhrases
    .map((phrase) => ({ phrase, index: copy.indexOf(phrase) }))
    .find((item) => item.index >= 0);

  if (!match) {
    node.textContent = copy;
    return;
  }

  const before = copy.slice(0, match.index);
  const highlighted = copy.slice(match.index, match.index + match.phrase.length);
  const after = copy.slice(match.index + match.phrase.length);
  const strong = document.createElement("strong");
  strong.textContent = highlighted;

  node.append(document.createTextNode(before), strong, document.createTextNode(after));
}

function appendReferenceLinks(node, copy) {
  const references = extractReferences(copy);
  if (!references.length) {
    node.textContent = copy;
    return;
  }

  let cursor = 0;
  references.forEach((reference) => {
    node.append(document.createTextNode(copy.slice(cursor, reference.index)));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reference-link";
    button.textContent = reference.text;
    button.addEventListener("click", () => openBibleReference(reference.text));
    node.appendChild(button);
    cursor = reference.index + reference.text.length;
  });
  node.append(document.createTextNode(copy.slice(cursor)));
}

function extractReferences(copy) {
  const pattern = /(?:[1-3]\s*)?(?:João|Joao|John|Juan|Marcos|Mark|Mateus|Matthew|Mateo|Lucas|Luke|Salmos|Psalm|Psalms|Filipenses|Philippians|Efésios|Efesios|Ephesians|Romanos|Romans|Tiago|James|Pedro|Peter|Timóteo|Timoteo|Timothy)\s+\d+(?::\d+(?:-\d+)?)?/gi;
  return [...copy.matchAll(pattern)].map((match) => ({ text: match[0], index: match.index }));
}

function openBibleReference(reference) {
  const parsed = parseReference(reference);
  if (!parsed) {
    return;
  }

  const bookSelect = document.querySelector("#bookSelect");
  const chapterSelect = document.querySelector("#chapterSelect");
  const availableBook = [...bookSelect.options].find((option) => normalize(option.value) === normalize(parsed.book));

  if (availableBook) {
    bookSelect.value = availableBook.value;
    setupChapterSelect();
    if ([...chapterSelect.options].some((option) => option.value === String(parsed.chapter))) {
      chapterSelect.value = String(parsed.chapter);
      renderBibleReader();
    }
    document.querySelector("#bible").scrollIntoView({ behavior: "smooth" });
    return;
  }

  document.querySelector("#providerSelect").value = "bibleapi";
  setupRemoteVersions();
  document.querySelector("#remoteVersionSelect").value = "web";
  loadRemoteChapterByReference(parsed);
}

function parseReference(reference) {
  const match = reference.match(/^((?:[1-3]\s*)?[^\d]+)\s+(\d+)/);
  if (!match) {
    return null;
  }

  return {
    book: match[1].trim(),
    chapter: Number(match[2])
  };
}

async function loadRemoteChapterByReference(parsed) {
  document.querySelector("#bible").scrollIntoView({ behavior: "smooth" });
  const reader = document.querySelector("#bibleReader");
  reader.innerHTML = `<p class="reader-notice">${translations[currentLang]["reader.loadingRemote"]}</p>`;

  try {
    remoteChapter = await fetchBibleChapterData("bibleapi", "web", parsed.book, parsed.chapter);
    renderRemoteBibleReader();
  } catch (error) {
    remoteChapter = null;
    renderBibleReader();
  }
}

function localAnswer(question) {
  const t = translations[currentLang];
  const normalized = normalize(question);
  const languageReferences = references[currentLang];
  const found = languageReferences.find((item) =>
    item.match.some((word) => normalized.includes(normalize(word)))
  );
  const reference = found ? found.text : "Marcos 16:15, 2 Timóteo 3:16-17 e Salmos 119:105";

  return {
    title: reference,
    copy: `${t.answerPrefix} ${reference}. ${t.answerSuffix}`,
    sections: {
      answer: `${t.answerPrefix} ${reference}.`,
      references: reference,
      application: currentLang === "en"
        ? "Read the full passage and choose one practical step for today."
        : currentLang === "es"
          ? "Lee el pasaje completo y elige una accion practica para hoy."
          : "Leia o texto completo e escolha uma atitude pratica para hoje.",
      pastoral: t.answerSuffix.replace(/^Leia o texto completo, /, "").replace(/^Read the full passage, /, "").replace(/^Lee el pasaje completo, /, "")
    }
  };
}

async function answerQuestionWithAi() {
  const question = document.querySelector("#question").value.trim();
  const t = translations[currentLang];

  if (!question) {
    renderAnswer(t["assistant.sampleTitle"], t.answerEmpty);
    return;
  }

  const button = document.querySelector("#askButton");
  button.disabled = true;
  renderAnswer("ideIA", t["assistant.loading"]);

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: currentLang, question })
    });

    if (!response.ok) {
      throw new Error("Assistant request failed");
    }

    const data = await response.json();
    renderStructuredAnswer(data);
    saveQuestion(question);
  } catch (error) {
    const fallback = localAnswer(question);
    renderStructuredAnswer({
      source: "local",
      references: fallback.title,
      sections: {
        answer: t.answerError,
        references: fallback.sections.references,
        application: fallback.sections.application,
        pastoral: fallback.sections.pastoral
      }
    });
    saveQuestion(question);
  } finally {
    button.disabled = false;
  }
}

function saveQuestion(question) {
  const key = `ideia-question-history-${currentLang}`;
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  const next = [question, ...saved.filter((item) => item !== question)].slice(0, 5);
  localStorage.setItem(key, JSON.stringify(next));
  renderQuestionHistory();
  renderJourney();
}

function renderJourney() {
  const savedCount = document.querySelector("#savedCount");
  const planCount = document.querySelector("#planCount");
  const historyCount = document.querySelector("#historyCount");
  if (!savedCount || !planCount || !historyCount) {
    return;
  }

  const selectedPlan = localStorage.getItem("ideia-plan");
  const completedDays = selectedPlan ? getPlanProgress(selectedPlan).length : 0;
  const history = JSON.parse(localStorage.getItem(`ideia-question-history-${currentLang}`) || "[]");
  savedCount.textContent = String(getSavedVerses().length);
  planCount.textContent = String(completedDays);
  historyCount.textContent = String(history.length);
}

function renderQuestionHistory() {
  const history = document.querySelector("#questionHistory");
  if (!history) {
    return;
  }

  const key = `ideia-question-history-${currentLang}`;
  const questions = JSON.parse(localStorage.getItem(key) || "[]");
  history.replaceChildren();

  if (!questions.length) {
    const empty = document.createElement("p");
    empty.textContent = translations[currentLang]["assistant.noHistory"];
    history.appendChild(empty);
    return;
  }

  questions.forEach((question) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = question;
    button.addEventListener("click", () => {
      document.querySelector("#question").value = question;
      document.querySelector("#question").focus();
    });
    history.appendChild(button);
  });
}

async function copyAnswer() {
  if (!lastAnswerText.trim()) {
    return;
  }

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(lastAnswerText.trim()).catch(() => {});
  }

  const button = document.querySelector("#copyAnswer");
  const label = button.textContent;
  button.textContent = translations[currentLang]["assistant.copied"];
  setTimeout(() => {
    button.textContent = label;
  }, 1600);
}

function useSuggestion(key) {
  const question = suggestionQuestions[currentLang][key];
  document.querySelector("#question").value = question;
  document.querySelector("#question").focus();
}

async function shareDevotional() {
  const t = translations[currentLang];
  const text = `${t["daily.verse"]} ${t["daily.reference"]}\n${t["daily.reflection"]}`;

  if (navigator.share) {
    await navigator.share({ title: "ideIA", text }).catch(() => {});
    return;
  }

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text).catch(() => {});
  }

  const button = document.querySelector("#shareDevotional");
  const label = button.textContent;
  button.textContent = t.shareCopied;
  setTimeout(() => {
    button.textContent = label;
  }, 1600);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => translate(button.dataset.lang));
});

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => selectTopic(button.dataset.topic));
});

document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => renderPlan(button.dataset.plan));
});

document.querySelectorAll("[data-suggestion]").forEach((button) => {
  button.addEventListener("click", () => useSuggestion(button.dataset.suggestion));
});

document.querySelector("#bibleSearchButton").addEventListener("click", searchBible);
document.querySelector("#bibleSearch").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchBible();
  }
});
document.querySelector("#versionSelect").addEventListener("change", setupBookSelect);
document.querySelector("#bookSelect").addEventListener("change", setupChapterSelect);
document.querySelector("#chapterSelect").addEventListener("change", renderBibleReader);
document.querySelector("#providerSelect").addEventListener("change", setupRemoteVersions);
document.querySelector("#loadRemoteChapter").addEventListener("click", loadRemoteChapter);
document.querySelector("#compareVersions").addEventListener("click", compareCurrentVersions);
document.querySelector("#askButton").addEventListener("click", answerQuestion);
document.querySelector("#shareDevotional").addEventListener("click", shareDevotional);
document.querySelector("#copyAnswer").addEventListener("click", copyAnswer);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

translate(currentLang);

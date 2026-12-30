export type Locale = 'en' | 'es' | 'fr' | 'ar' | 'zh' | 'pt';

export interface LanguageOption {
  code: Locale;
  short: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', short: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'es', short: 'ES', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', short: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'ar', short: 'AR', nativeName: 'العربية', dir: 'rtl' },
  { code: 'zh', short: 'ZH', nativeName: '中文', dir: 'ltr' },
  { code: 'pt', short: 'PT', nativeName: 'Português', dir: 'ltr' },
];

export interface LocalizedContent {
  nav: {
    work: string;
    capabilities: string;
    packages: string;
    about: string;
    faq: string;
    cta: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  preloader: {
    tagline: string;
    subline: string;
    pillars: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineItalic: string;
    headlineEnd: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    metrics: { label: string; note: string }[];
  };
  marquee: string[];
  story: {
    eyebrow: string;
    chapters: { eyebrow: string; headline: string; body: string }[];
  };
  work: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    filters: { all: string; business: string; wellness: string };
    exploreCaseStudy: string;
    liveSite: string;
    prevLabel: string;
    nextLabel: string;
    categories: { business: string; wellness: string };
    roleLabel: string;
    locationLabel: string;
    yearLabel: string;
    deliverablesLabel: string;
    buildSimilar: string;
    visitLive: string;
  };
  capabilities: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    headingEnd: string;
    lead: string;
    scopeLabel: string;
    includesLabel: string;
    inquireCta: string;
    modelCaptions: string[];
    services: { title: string; description: string; deliverable: string }[];
    processEyebrow: string;
    processHeading: string;
    processSprint: string;
    steps: { title: string; description: string }[];
    guarantees: { title: string; description: string; footnote: string }[];
  };
  packages: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    lead: string;
    recommendedLabel: string;
    startingLabel: string;
    ctaLabel: string;
    paymentLineLead: string;
    paymentLineStrong: string;
    renewalLine: string;
    tiers: {
      name: string;
      priceCaption: string;
      deliveryWindow: string;
      idealFor: string;
      highlights: string[];
    }[];
    essentials: { label: string; detail: string }[];
  };
  about: {
    founderLabel: string;
    estLabel: string;
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    body1: string;
    body2: string;
    ownership: { title: string; detail: string }[];
    whatsappCta: string;
    startCta: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    lead: string;
    whatsappLabel: string;
    whatsappNote: string;
    formTitle: string;
    formSubtitle: string;
    selectedTierLabel: string;
    clearTierLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    optionalLabel: string;
    emailPlaceholder: string;
    timelineLabel: string;
    serviceLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitCta: string;
    submittingCta: string;
    replyNote: string;
    sentEyebrow: string;
    fallbackEyebrow: string;
    sentTitle: string;
    fallbackTitle: string;
    sentBody: string;
    fallbackBody: string;
    sendWhatsApp: string;
    copyBrief: string;
    copied: string;
    sendAnother: string;
    timelines: string[];
    errors: {
      nameRequired: string;
      nameShort: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
    };
  };
  footer: {
    rights: string;
    line1: string;
    line2: string;
  };
}

export const TRANSLATIONS: Record<Locale, LocalizedContent> = {
  en: {
    nav: {
      work: 'Work',
      capabilities: 'Capabilities',
      packages: 'Packages',
      about: 'About',
      faq: 'FAQ',
      cta: 'Start a Project',
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    preloader: {
      tagline: 'Weave the web. Ignite the brand.',
      subline: 'Editorial luxury websites for growing businesses, ambitious brands, and builders',
      pillars: 'Editorial · Spatial · Fast',
    },
    hero: {
      eyebrow: 'Flameweave Digital · Est. 2024',
      headlineStart: 'Websites people',
      headlineItalic: 'remember.',
      headlineEnd: 'Built to earn inquiries.',
      subcopy:
        'Editorial luxury websites for growing businesses, ambitious brands, architects, advisory firms, and builders. Every site is built to earn instant trust with direct quote forms, booking links, and one-tap contact.',
      primaryCta: 'Request a Free Preview',
      secondaryCta: 'Explore Selected Work',
      scrollCue: 'Scroll',
      metrics: [
        { label: 'Years Designing', note: 'Editorial, business & wellness sites' },
        { label: 'Sites Built', note: 'Custom client websites shipped' },
        { label: 'Day Delivery', note: 'Focused sprint without bloat' },
        { label: 'Reply Window', note: 'Direct founder responses' },
      ],
    },
    marquee: [
      'Architecture & Real Estate',
      'Executive Advisory',
      'Health & Wellness Sanctuaries',
      'Custom Engineering Firms',
      'Direct Inquiry & Booking Flows',
      'Remote Worldwide',
    ],
    story: {
      eyebrow: 'Why Presence Matters',
      chapters: [
        {
          eyebrow: 'First Impressions',
          headline: 'Buyers decide your worth in three seconds.',
          body: 'Before they read a single sentence, your atmosphere tells them whether you belong in the luxury tier or the discount pile.',
        },
        {
          eyebrow: 'Craft Over Clutter',
          headline: 'Templates blend in. Presence commands trust.',
          body: 'Every frame uses disciplined design, luminous photography, and weighted motion so your work feels like an exhibition, never a flyer.',
        },
        {
          eyebrow: 'Zero Friction',
          headline: 'One unmistakable path: inquiry & booking.',
          body: 'No bloated checkout walls. Every screen leads cleanly toward a private quote form, booking link, or direct one-tap conversation.',
        },
      ],
    },
    work: {
      eyebrow: 'The Exhibition',
      headingStart: 'Selected',
      headingItalic: 'Work.',
      filters: { all: 'All Work', business: 'Business & Arch', wellness: 'Health & Wellness' },
      exploreCaseStudy: 'Explore Case Study',
      liveSite: 'Live Site',
      prevLabel: 'Previous project',
      nextLabel: 'Next project',
      categories: { business: 'Business & Architecture', wellness: 'Health & Wellness' },
      roleLabel: 'Role',
      locationLabel: 'Location',
      yearLabel: 'Year',
      deliverablesLabel: 'Key Deliverables',
      buildSimilar: 'Build Something Like This',
      visitLive: 'Visit Live Site',
    },
    capabilities: {
      eyebrow: 'Capabilities',
      headingStart: 'Built around',
      headingItalic: 'attention',
      headingEnd: 'and direct inquiries.',
      lead: 'No bloated payment gateways or confusing funnels. Every build is engineered to look unforgettable and route serious buyers straight to your inbox, booking link, or WhatsApp.',
      scopeLabel: 'Scope',
      includesLabel: 'Includes:',
      inquireCta: 'Inquire for this',
      modelCaptions: [
        'Cantilevered Coastal Villa · Drag to orbit',
        'Ascending Corporate Monolith · Drag to orbit',
        'Vaulted Sanctuary Pavilion · Drag to orbit',
      ],
      services: [
        {
          title: 'Architecture & Brand Showcases',
          description:
            'Magazine-grade editorial sites for architects, developers, luxury interiors, and creative brands whose work deserves gallery presentation.',
          deliverable: 'Interactive showcase, case study viewer & inquiry routing',
        },
        {
          title: 'Business & Startup Lead Websites',
          description:
            'Sharp, high-authority websites for consulting firms, startups, and growing service companies built to turn attention into qualified inquiries.',
          deliverable: 'Mobile-first conversion layout, quote form & direct contact',
        },
        {
          title: 'Health & Wellness Booking Sites',
          description:
            'Calm, high-trust websites for clinics, dental practices, and luxury spas engineered around effortless consultation requests and WhatsApp booking.',
          deliverable: 'Service menus, booking link setup & one-tap mobile contact',
        },
      ],
      processEyebrow: 'How We Ship',
      processHeading: 'From concept to live link in days.',
      processSprint: '3–7 day focused sprint',
      steps: [
        {
          title: 'Scope & Structure',
          description:
            'Map your offer, ideal client, visual direction, and the single booking or inquiry action every page leads toward.',
        },
        {
          title: 'Editorial & Mobile Design',
          description:
            'Craft calm, high-contrast typography, fluid transitions, and responsive layouts built around how real buyers browse on their phones.',
        },
        {
          title: 'Launch & Lead Setup',
          description:
            'Ship a fast site wired directly with working quote forms, Calendly or booking links, one-tap WhatsApp, phone, and email.',
        },
      ],
      guarantees: [
        {
          title: 'On-Time Delivery Credit',
          description:
            'Every project ships against an agreed launch window. If delivery slips past our deadline after your content handover, $20 is credited back for every late day.',
          footnote: '$20/day late-delivery credit guarantee',
        },
        {
          title: 'Fair 50 / 50 Milestone Terms',
          description:
            'Inspect a live preview direction before committing. Once approved, pay 50% to begin the build and the remaining 50% only after final review at launch.',
          footnote: '50% deposit · 50% on launch approval',
        },
        {
          title: 'Zero Outsourcing',
          description:
            'No junior hand-offs or disappearing account managers. One designer owns positioning, copy, visuals, mobile speed, and launch accountability.',
          footnote: 'Direct founder communication start to finish',
        },
        {
          title: 'Direct Care & No Lock-In',
          description:
            'Minor text, price, and photo changes happen directly via WhatsApp. Optional Year-2 renewal covers domain, hosting, SSL, and quarterly check-ups—never a forced retainer.',
          footnote: 'No forced monthly agency contracts',
        },
      ],
    },
    packages: {
      eyebrow: 'Investment & Packages',
      headingStart: 'Clear starting ranges.',
      headingItalic: 'Tailored quotes.',
      lead: 'Every website is quoted privately after your brief so you never pay for features you do not need—backed by 50/50 milestone terms and a $20/day late-delivery credit.',
      recommendedLabel: 'Recommended',
      startingLabel: 'Starting Tier',
      ctaLabel: 'Request Quote for This Tier',
      paymentLineLead: 'Payment terms:',
      paymentLineStrong: '50% deposit after preview approval · 50% on final launch review.',
      renewalLine: 'Optional Year-2 renewal (domain, hosting, SSL & check-ups) · No forced monthly retainer',
      tiers: [
        {
          name: 'Launch & Landing Site',
          priceCaption: 'Final quote tailored after brief',
          deliveryWindow: '3–5 days',
          idealFor: 'Solo founders, local services, and high-converting single-page launches.',
          highlights: [
            'One complete editorial landing page with custom layout & motion',
            'Copywriting polish & brand positioning included',
            'Mobile-first tuning, SSL launch & foundational SEO',
            'Quote form, booking link & one-tap WhatsApp routing',
          ],
        },
        {
          name: 'Multi-Page Brand Site',
          priceCaption: 'Most chosen · Exact scope quoted upfront',
          deliveryWindow: '5–7 days',
          idealFor: 'Growing businesses, architects, builders, advisory firms & wellness clinics.',
          highlights: [
            'Up to 5 custom pages with cohesive editorial hierarchy',
            'Structured case studies, service menus & FAQ objections',
            'Full copywriting, SEO foundations & Google Maps/booking embeds',
            'Direct post-launch edits via WhatsApp & quarterly check-up option',
          ],
        },
        {
          name: 'Interactive 3D & WebGL',
          priceCaption: 'Bespoke creative studio scope',
          deliveryWindow: '7–14 days',
          idealFor: 'Flagship brands demanding museum-grade 3D visuals and scroll storytelling.',
          highlights: [
            'Custom Three.js / GLSL shaders tailored to your brand world',
            'Scroll-driven story chapters & interactive 3D showcase gallery',
            'Unified live 3D & damped motion tuned for desktop and mobile',
            'Priority sprint, full asset ownership & direct launch handoff',
          ],
        },
      ],
      essentials: [
        { label: 'Copy & Positioning Included', detail: 'Clear messaging written around buyer trust' },
        { label: 'Client-Owned Launch Setup', detail: 'Domain, hosting & SSL registered cleanly in your name' },
        { label: 'Zero-Friction Lead Routing', detail: 'Validated quote form, booking link & WhatsApp button' },
        { label: 'No Forced Monthly Retainer', detail: 'Optional Year-2 hosting & quarterly check-up care only' },
      ],
    },
    about: {
      founderLabel: 'Founder',
      estLabel: 'Est. 2024',
      eyebrow: 'The Studio',
      headingStart: 'One designer. Direct focus.',
      headingItalic: 'Zero bloat.',
      body1:
        'Flameweave Digital is an end-to-end solo studio led by Fortune Allwell. Positioning, copywriting, design, 3D build, launch, and edits are all handled directly by one person—nothing outsourced, zero account managers, and zero agency bloat.',
      body2:
        'Every site stays tuned for crisp desktop and mobile speed, registers cleanly in your name, and backs its promised launch date with a $20/day late-delivery credit.',
      ownership: [
        { title: 'One Person, End to End', detail: 'Strategy, copy, design, 3D build, and launch handled directly by Fortune—nothing outsourced.' },
        { title: 'Copywriting Included', detail: 'No staring at blank docs. I sharpen your positioning and write clean copy built to earn inquiries.' },
        { title: 'You Own Everything', detail: 'Your domain, hosting setup, and final website remain cleanly registered under your name.' },
        { title: 'Edits via WhatsApp', detail: 'Minor text, pricing, and photo updates handled directly over chat without ticket queues.' },
      ],
      whatsappCta: 'Chat on WhatsApp',
      startCta: 'Start a Project',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Clear answers before we build.',
      lead: 'Everything you need to know about previews, mobile speed, booking integrations, and launch timing.',
      items: [
        {
          question: 'How does pricing work, and do I have to pay everything upfront?',
          answer:
            'Packages start from $400+ for a single-page launch site, $800+ for a multi-page brand site, and $2,500+ for bespoke interactive 3D/WebGL builds. After you share your brief, I send a tailored fixed quote. Payment is split fairly: 50% to start after preview approval and 50% only upon final launch review.',
        },
        {
          question: 'What happens if the project is delivered late?',
          answer:
            'Once your content, links, and photos are handed over, we lock in a clear launch date. If I deliver late past that agreed deadline, I credit $20 back off your balance for every day delayed—no excuses.',
        },
        {
          question: 'Do you handle copywriting, domain setup, and ongoing edits—or outsource them?',
          answer:
            'Nothing is outsourced. I handle positioning, copywriting, design, interactive development, and launch personally. Your domain, hosting, and SSL are set up in your name, and minor text, price, or photo tweaks can be sent straight to me on WhatsApp.',
        },
        {
          question: 'Most of my clients browse on their phones. How will my site look and feel on mobile?',
          answer:
            'Every Flameweave site is built to deliver the same polished visual flow on phone screens as desktop. Typography stays sharp, touch targets are generous, and 3D/scroll effects are tuned so pages feel smooth and responsive.',
        },
        {
          question: 'Is there a forced monthly retainer after launch?',
          answer:
            'No. Once launched, the site is yours with zero locked monthly retainer. Optional annual renewal from Year 2 covers domain, hosting, SSL, security patches, and quarterly check-ups only if you want me managing it.',
        },
      ],
    },
    contact: {
      eyebrow: 'Start a Project',
      headingStart: 'Let’s ignite your',
      headingItalic: 'brand.',
      lead: 'Send your business name, what you offer, and any links you already have. I’ll reply directly within an hour during working hours and can build a live preview before you commit.',
      whatsappLabel: 'Direct WhatsApp Line',
      whatsappNote: 'Remote worldwide · Available for fast 3–7 day turnarounds.',
      formTitle: 'Request your free live preview',
      formSubtitle: 'Share your business details below. No upfront payment required to discuss scope or view a preview direction.',
      selectedTierLabel: 'Selected tier:',
      clearTierLabel: 'Clear selected package tier',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      phoneLabel: 'Phone or WhatsApp',
      phonePlaceholder: '+1 (555) 234-5678',
      emailLabel: 'Email',
      optionalLabel: '(optional)',
      emailPlaceholder: 'you@company.com',
      timelineLabel: 'Target timeline',
      serviceLabel: 'Website focus',
      messageLabel: 'Project details',
      messagePlaceholder: 'Tell us about your business, existing website URL, or booking link...',
      submitCta: 'Request My Free Preview',
      submittingCta: 'Sending request...',
      replyNote: 'Direct replies within an hour.',
      sentEyebrow: 'Inquiry received',
      fallbackEyebrow: 'Ready to send directly',
      sentTitle: 'Thank you,',
      fallbackTitle: 'Almost there,',
      sentBody: 'Your preview request has been sent to Flameweave Digital. Fortune responds directly within an hour during working hours.',
      fallbackBody: 'Direct email delivery could not reach the mail server from this browser preview. Your project brief is ready below to send instantly on WhatsApp or copy.',
      sendWhatsApp: 'Send Brief on WhatsApp',
      copyBrief: 'Copy Brief',
      copied: 'Copied',
      sendAnother: 'Send another inquiry',
      timelines: ['ASAP (3–7 days)', 'Within 2 weeks', 'This month', 'Just exploring options'],
      errors: {
        nameRequired: 'Please enter your name.',
        nameShort: 'Name must be at least 2 characters.',
        phoneRequired: 'Please enter your phone or WhatsApp number.',
        phoneInvalid: 'Please enter a valid phone or WhatsApp number.',
        emailInvalid: 'Please enter a valid email address or leave this blank.',
      },
    },
    footer: {
      rights: 'Flameweave Digital',
      line1: 'Editorial web design & booking websites.',
      line2: 'Founded by Fortune Allwell',
    },
  },
  es: {
    nav: {
      work: 'Trabajo',
      capabilities: 'Servicios',
      packages: 'Paquetes',
      about: 'Nosotros',
      faq: 'FAQ',
      cta: 'Iniciar proyecto',
      languageLabel: 'Idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    preloader: {
      tagline: 'Teje la web. Enciende la marca.',
      subline: 'Sitios web de lujo editorial para empresas, marcas ambiciosas y constructores',
      pillars: 'Editorial · Espacial · Rápido',
    },
    hero: {
      eyebrow: 'Flameweave Digital · Est. 2024',
      headlineStart: 'Sitios web que',
      headlineItalic: 'se recuerdan.',
      headlineEnd: 'Diseñados para generar clientes.',
      subcopy:
        'Sitios web editoriales de lujo para empresas en crecimiento, marcas ambiciosas, arquitectos, consultoras y constructores. Creados para generar confianza inmediata con formularios directos, enlaces de reserva y contacto en un toque.',
      primaryCta: 'Solicitar vista previa gratis',
      secondaryCta: 'Ver proyectos',
      scrollCue: 'Bajar',
      metrics: [
        { label: 'Años diseñando', note: 'Sitios editoriales, negocios y bienestar' },
        { label: 'Sitios creados', note: 'Webs personalizadas entregadas' },
        { label: 'Días de entrega', note: 'Sprint enfocado sin rodeos' },
        { label: 'Tiempo de respuesta', note: 'Respuesta directa del fundador' },
      ],
    },
    marquee: [
      'Arquitectura e Inmobiliaria',
      'Asesoría Ejecutiva',
      'Salud y Bienestar',
      'Ingeniería y Construcción',
      'Reservas y Contacto Directo',
      'Remoto Global',
    ],
    story: {
      eyebrow: 'Por qué importa la presencia',
      chapters: [
        {
          eyebrow: 'Primera impresión',
          headline: 'Los compradores deciden tu valor en tres segundos.',
          body: 'Antes de leer una sola frase, tu presentación les dice si perteneces al nivel premium o al montón de descuentos.',
        },
        {
          eyebrow: 'Oficio sobre ruido',
          headline: 'Las plantillas se pierden. La presencia genera confianza.',
          body: 'Cada vista combina diseño disciplinado, fotografía luminosa y movimiento medido para que tu marca se sienta como una galería.',
        },
        {
          eyebrow: 'Cero fricción',
          headline: 'Un camino claro: consultas y reservas.',
          body: 'Sin muros de pago innecesarios. Cada pantalla guía de forma limpia a un formulario privado, reserva o conversación en un toque.',
        },
      ],
    },
    work: {
      eyebrow: 'La Exposición',
      headingStart: 'Trabajo',
      headingItalic: 'Destacado.',
      filters: { all: 'Todo', business: 'Negocios y Arq.', wellness: 'Salud y Bienestar' },
      exploreCaseStudy: 'Ver caso de estudio',
      liveSite: 'Ver sitio',
      prevLabel: 'Proyecto anterior',
      nextLabel: 'Siguiente proyecto',
      categories: { business: 'Negocios y Arquitectura', wellness: 'Salud y Bienestar' },
      roleLabel: 'Rol',
      locationLabel: 'Ubicación',
      yearLabel: 'Año',
      deliverablesLabel: 'Entregables clave',
      buildSimilar: 'Crear algo similar',
      visitLive: 'Visitar sitio',
    },
    capabilities: {
      eyebrow: 'Servicios',
      headingStart: 'Creados para captar',
      headingItalic: 'atención',
      headingEnd: 'y consultas reales.',
      lead: 'Sin pasarelas infladas ni embudos confusos. Cada sitio está diseñado para impactar y llevar compradores serios directo a tu correo, reserva o WhatsApp.',
      scopeLabel: 'Alcance',
      includesLabel: 'Incluye:',
      inquireCta: 'Consultar por esto',
      modelCaptions: [
        'Villa costera en voladizo · Arrastra para rotar',
        'Monolito corporativo · Arrastra para rotar',
        'Pabellón abovedado · Arrastra para rotar',
      ],
      services: [
        {
          title: 'Showcases de arquitectura y marca',
          description:
            'Sitios editoriales de revista para arquitectos, desarrolladores, interiores de lujo y marcas creativas.',
          deliverable: 'Galería interactiva, casos de estudio y captación directa',
        },
        {
          title: 'Webs de generación de clientes',
          description:
            'Sitios web de alta autoridad para consultoras, startups y empresas de servicios en crecimiento.',
          deliverable: 'Diseño móvil de conversión, formulario y contacto directo',
        },
        {
          title: 'Webs de reservas para bienestar',
          description:
            'Sitios serenos y confiables para clínicas, odontología y spas enfocados en consultas y reservas por WhatsApp.',
          deliverable: 'Menú de servicios, enlace de reserva y contacto en un toque',
        },
      ],
      processEyebrow: 'Cómo trabajamos',
      processHeading: 'De la idea al lanzamiento en días.',
      processSprint: 'Sprint enfocado de 3–7 días',
      steps: [
        {
          title: 'Alcance y estructura',
          description:
            'Definimos tu oferta, cliente ideal, dirección visual y la acción principal de reserva o consulta.',
        },
        {
          title: 'Diseño editorial y móvil',
          description:
            'Tipografía de alto contraste, transiciones fluidas y diseño adaptable pensado para compradores móviles.',
        },
        {
          title: 'Lanzamiento y contactos',
          description:
            'Publicamos un sitio veloz conectado con formularios reales, Calendly, WhatsApp, teléfono y correo.',
        },
      ],
      guarantees: [
        {
          title: 'Crédito por entrega tardía',
          description:
            'Si la entrega se retrasa después de recibir todo tu contenido, descontamos $20 por cada día de retraso.',
          footnote: 'Garantía de $20/día por retraso',
        },
        {
          title: 'Pago justo 50 / 50',
          description:
            'Revisa una vista previa antes de comprometerte. 50% para iniciar y 50% solo al aprobar el lanzamiento.',
          footnote: '50% inicio · 50% al lanzar',
        },
        {
          title: 'Cero subcontratación',
          description:
            'Sin intermediarios ni cuentas abandonadas. Un solo diseñador lidera estrategia, textos, diseño y entrega.',
          footnote: 'Trato directo con el fundador',
        },
        {
          title: 'Soporte directo sin ataduras',
          description:
            'Cambios menores por WhatsApp. Renovación anual opcional en el año 2 sin contratos mensuales forzosos.',
          footnote: 'Sin mensualidades obligatorias',
        },
      ],
    },
    packages: {
      eyebrow: 'Inversión y Paquetes',
      headingStart: 'Rangos claros.',
      headingItalic: 'Presupuesto a medida.',
      lead: 'Cada web se cotiza en privado tras tu brief para que nunca pagues por extras innecesarios—con pagos 50/50 y crédito de $20/día por retraso.',
      recommendedLabel: 'Recomendado',
      startingLabel: 'Nivel inicial',
      ctaLabel: 'Pedir presupuesto para este nivel',
      paymentLineLead: 'Condiciones de pago:',
      paymentLineStrong: '50% tras aprobar vista previa · 50% en la revisión final.',
      renewalLine: 'Renovación opcional año 2 (dominio, hosting, SSL) · Sin retainer mensual forzoso',
      tiers: [
        {
          name: 'Landing de Lanzamiento',
          priceCaption: 'Cotización final tras tu brief',
          deliveryWindow: '3–5 días',
          idealFor: 'Fundadores, servicios locales y lanzamientos de una sola página.',
          highlights: [
            'Una landing editorial completa con diseño y movimiento propio',
            'Redacción y posicionamiento de marca incluidos',
            'Optimización móvil, SSL y SEO base',
            'Formulario, enlace de reserva y WhatsApp en un toque',
          ],
        },
        {
          name: 'Web de Marca Multipágina',
          priceCaption: 'La más elegida · Alcance claro desde el inicio',
          deliveryWindow: '5–7 días',
          idealFor: 'Empresas, arquitectos, constructoras, consultoras y clínicas.',
          highlights: [
            'Hasta 5 páginas personalizadas con jerarquía editorial',
            'Casos de estudio, servicios y preguntas frecuentes',
            'Copywriting completo, SEO base y mapas o reservas',
            'Ediciones directas por WhatsApp y revisión trimestral opcional',
          ],
        },
        {
          name: 'Experiencia 3D y WebGL',
          priceCaption: 'Estudio creativo a medida',
          deliveryWindow: '7–14 días',
          idealFor: 'Marcas insignia que buscan 3D real y narrativa inmersiva al hacer scroll.',
          highlights: [
            'Shaders Three.js / GLSL creados para tu marca',
            'Capítulos de historia al scroll y galería 3D interactiva',
            '3D en vivo y movimiento fluido en escritorio y móvil',
            'Sprint prioritario, propiedad total y lanzamiento directo',
          ],
        },
      ],
      essentials: [
        { label: 'Copywriting incluido', detail: 'Mensajes claros pensados para generar confianza' },
        { label: 'Dominio y hosting a tu nombre', detail: 'Configuración limpia bajo tu propiedad' },
        { label: 'Contacto sin fricción', detail: 'Formulario, reservas y botón de WhatsApp' },
        { label: 'Sin mensualidades forzosas', detail: 'Cuidado anual opcional desde el año 2' },
      ],
    },
    about: {
      founderLabel: 'Fundador',
      estLabel: 'Est. 2024',
      eyebrow: 'El Estudio',
      headingStart: 'Un diseñador. Enfoque directo.',
      headingItalic: 'Cero burocracia.',
      body1:
        'Flameweave Digital es un estudio independiente dirigido por Fortune Allwell. Estrategia, copywriting, diseño, 3D, lanzamiento y soporte los realiza una sola persona—sin subcontratar y sin capas de agencia.',
      body2:
        'Cada web se entrega veloz en móvil y escritorio, registrada a tu nombre y respaldada con un crédito de $20/día si se entrega tarde.',
      ownership: [
        { title: 'Una persona, de inicio a fin', detail: 'Estrategia, textos, diseño, 3D y lanzamiento por Fortune—sin subcontratar.' },
        { title: 'Copywriting incluido', detail: 'Textos claros y persuasivos listos para convertir visitas en consultas.' },
        { title: 'Todo es tuyo', detail: 'Tu dominio, hosting y sitio final se registran a tu nombre.' },
        { title: 'Ediciones por WhatsApp', detail: 'Ajustes menores de texto, precios o fotos directo por chat.' },
      ],
      whatsappCta: 'Hablar por WhatsApp',
      startCta: 'Iniciar proyecto',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Respuestas claras antes de construir.',
      lead: 'Todo sobre precios, vistas previas, velocidad móvil, reservas y tiempos de lanzamiento.',
      items: [
        {
          question: '¿Cómo funcionan los precios y tengo que pagar todo por adelantado?',
          answer:
            'Los paquetes parten desde $400+ (landing), $800+ (multipágina) y $2,500+ (3D/WebGL). Tras tu brief envío un presupuesto fijo. Pago 50/50: 50% al aprobar la vista previa y 50% al lanzar.',
        },
        {
          question: '¿Qué pasa si la entrega se retrasa?',
          answer:
            'Al recibir tu contenido fijamos la fecha de lanzamiento. Si me retraso, descuento $20 por cada día adicional sin excusas.',
        },
        {
          question: '¿Incluyes textos, dominio y ediciones, o subcontratas?',
          answer:
            'Nada se subcontrata. Yo gestiono posicionamiento, textos, diseño, desarrollo y lanzamiento. Todo queda a tu nombre y puedes pedir ajustes menores por WhatsApp.',
        },
        {
          question: '¿Cómo se verá mi sitio en teléfonos móviles?',
          answer:
            'El mismo flujo visual y fluidez que en escritorio. Tipografía nítida, botones cómodos y 3D optimizado para móvil.',
        },
        {
          question: '¿Existe una cuota mensual obligatoria tras el lanzamiento?',
          answer:
            'No. Tu web es tuya sin contratos mensuales forzosos. La renovación anual desde el año 2 es completamente opcional.',
        },
      ],
    },
    contact: {
      eyebrow: 'Iniciar proyecto',
      headingStart: 'Encendamos tu',
      headingItalic: 'marca.',
      lead: 'Envía el nombre de tu negocio, lo que ofreces y tus enlaces actuales. Respondo en menos de una hora en horario laboral y puedo crear una vista previa antes de comprometerte.',
      whatsappLabel: 'Línea directa de WhatsApp',
      whatsappNote: 'Remoto global · Entregas ágiles en 3–7 días.',
      formTitle: 'Solicita tu vista previa gratis',
      formSubtitle: 'Comparte los detalles de tu negocio. Sin pago por adelantado para hablar del proyecto o ver una propuesta.',
      selectedTierLabel: 'Nivel seleccionado:',
      clearTierLabel: 'Quitar nivel seleccionado',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Tu nombre completo',
      phoneLabel: 'Teléfono o WhatsApp',
      phonePlaceholder: '+34 600 000 000',
      emailLabel: 'Correo',
      optionalLabel: '(opcional)',
      emailPlaceholder: 'tu@empresa.com',
      timelineLabel: 'Plazo estimado',
      serviceLabel: 'Enfoque del sitio',
      messageLabel: 'Detalles del proyecto',
      messagePlaceholder: 'Cuéntanos sobre tu negocio, web actual o enlace de reservas...',
      submitCta: 'Solicitar vista previa gratis',
      submittingCta: 'Enviando solicitud...',
      replyNote: 'Respuesta directa en menos de una hora.',
      sentEyebrow: 'Consulta recibida',
      fallbackEyebrow: 'Listo para enviar directo',
      sentTitle: 'Gracias,',
      fallbackTitle: 'Casi listo,',
      sentBody: 'Tu solicitud fue enviada a Flameweave Digital. Fortune responde en menos de una hora en horario laboral.',
      fallbackBody: 'No se pudo conectar al servidor de correo desde esta vista previa. Tu brief está listo para enviar por WhatsApp o copiar.',
      sendWhatsApp: 'Enviar por WhatsApp',
      copyBrief: 'Copiar resumen',
      copied: 'Copiado',
      sendAnother: 'Enviar otra consulta',
      timelines: ['Lo antes posible (3–7 días)', 'En 2 semanas', 'Este mes', 'Solo explorando'],
      errors: {
        nameRequired: 'Por favor ingresa tu nombre.',
        nameShort: 'El nombre debe tener al menos 2 caracteres.',
        phoneRequired: 'Por favor ingresa tu teléfono o WhatsApp.',
        phoneInvalid: 'Ingresa un número válido.',
        emailInvalid: 'Ingresa un correo válido o déjalo vacío.',
      },
    },
    footer: {
      rights: 'Flameweave Digital',
      line1: 'Diseño web editorial y sitios de reservas.',
      line2: 'Fundado por Fortune Allwell',
    },
  },
  fr: {
    nav: {
      work: 'Projets',
      capabilities: 'Services',
      packages: 'Tarifs',
      about: 'À propos',
      faq: 'FAQ',
      cta: 'Démarrer',
      languageLabel: 'Langue',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    preloader: {
      tagline: 'Tisser le web. Allumer la marque.',
      subline: 'Sites éditoriaux de luxe pour entreprises, marques ambitieuses et bâtisseurs',
      pillars: 'Éditorial · Spatial · Rapide',
    },
    hero: {
      eyebrow: 'Flameweave Digital · Est. 2024',
      headlineStart: 'Des sites que l’on',
      headlineItalic: 'retient.',
      headlineEnd: 'Conçus pour générer des demandes.',
      subcopy:
        'Sites éditoriaux haut de gamme pour entreprises en croissance, architectes, cabinets de conseil et bâtisseurs. Pensés pour inspirer confiance immédiatement grâce aux formulaires directs, réservations et contact en un geste.',
      primaryCta: 'Demander un aperçu gratuit',
      secondaryCta: 'Voir les réalisations',
      scrollCue: 'Défiler',
      metrics: [
        { label: 'Ans d’expérience', note: 'Éditorial, business & bien-être' },
        { label: 'Sites livrés', note: 'Créations clients sur mesure' },
        { label: 'Jours de livraison', note: 'Sprint ciblé sans lourdeur' },
        { label: 'Temps de réponse', note: 'Réponse directe du fondateur' },
      ],
    },
    marquee: [
      'Architecture & Immobilier',
      'Conseil Exécutif',
      'Santé & Bien-être',
      'Ingénierie & Construction',
      'Réservations & Devis Directs',
      'À distance partout',
    ],
    story: {
      eyebrow: 'Pourquoi la présence compte',
      chapters: [
        {
          eyebrow: 'Première impression',
          headline: 'Vos clients jugent votre valeur en trois secondes.',
          body: 'Avant même de lire une ligne, l’atmosphère indique si vous appartenez au haut de gamme ou à l’entrée de prix.',
        },
        {
          eyebrow: 'Maîtrise sans superflu',
          headline: 'Les modèles passent. La présence impose le respect.',
          body: 'Chaque écran mêle design rigoureux, photographie lumineuse et mouvement fluide pour présenter votre travail comme une exposition.',
        },
        {
          eyebrow: 'Zéro friction',
          headline: 'Un seul chemin clair : demande & réservation.',
          body: 'Sans tunnel complexe. Chaque section mène naturellement vers un devis privé, une réservation ou un échange direct en un clic.',
        },
      ],
    },
    work: {
      eyebrow: 'L’Exposition',
      headingStart: 'Projets',
      headingItalic: 'Choisis.',
      filters: { all: 'Tous', business: 'Business & Arch.', wellness: 'Santé & Bien-être' },
      exploreCaseStudy: 'Voir l’étude de cas',
      liveSite: 'Site en ligne',
      prevLabel: 'Projet précédent',
      nextLabel: 'Projet suivant',
      categories: { business: 'Business & Architecture', wellness: 'Santé & Bien-être' },
      roleLabel: 'Rôle',
      locationLabel: 'Lieu',
      yearLabel: 'Année',
      deliverablesLabel: 'Livrables clés',
      buildSimilar: 'Créer un site similaire',
      visitLive: 'Visiter le site',
    },
    capabilities: {
      eyebrow: 'Services',
      headingStart: 'Conçu pour capter',
      headingItalic: 'l’attention',
      headingEnd: 'et les demandes directes.',
      lead: 'Aucun module inutile. Chaque site attire l’œil et dirige les prospects qualifiés vers votre boîte mail, réservation ou WhatsApp.',
      scopeLabel: 'Offre',
      includesLabel: 'Inclus :',
      inquireCta: 'Demander ce service',
      modelCaptions: [
        'Villa côtière en porte-à-faux · Glisser pour pivoter',
        'Monolithe corporate · Glisser pour pivoter',
        'Pavillon voûté · Glisser pour pivoter',
      ],
      services: [
        {
          title: 'Vitrines architecture & marque',
          description:
            'Sites éditoriaux de magazine pour architectes, promoteurs, intérieurs de luxe et marques créatives.',
          deliverable: 'Galerie interactive, études de cas et formulaire direct',
        },
        {
          title: 'Sites business & acquisition',
          description:
            'Sites autoritaires pour cabinets de conseil, startups et sociétés de services en pleine croissance.',
          deliverable: 'Parcours mobile orienté conversion & contact direct',
        },
        {
          title: 'Sites de réservation bien-être',
          description:
            'Sites apaisants et rassurants pour cliniques, cabinets dentaires et spas axés sur la réservation WhatsApp.',
          deliverable: 'Carte des soins, prise de rendez-vous & contact rapide',
        },
      ],
      processEyebrow: 'Notre méthode',
      processHeading: 'De l’idée au site en ligne en quelques jours.',
      processSprint: 'Sprint concentré de 3–7 jours',
      steps: [
        {
          title: 'Cadrage & structure',
          description:
            'Définition de votre offre, client cible, direction artistique et action principale de réservation.',
        },
        {
          title: 'Design éditorial & mobile',
          description:
            'Typographie contrastée, transitions fluides et mise en page pensée pour les écrans mobiles.',
        },
        {
          title: 'Mise en ligne & leads',
          description:
            'Déploiement rapide avec formulaires fonctionnels, Calendly, WhatsApp, téléphone et e-mail.',
        },
      ],
      guarantees: [
        {
          title: 'Crédit retard garanti',
          description:
            'Si la livraison dépasse la date convenue après réception de vos contenus, 20 $ sont déduits par jour de retard.',
          footnote: 'Garantie crédit de 20 $/jour',
        },
        {
          title: 'Paiement équitable 50 / 50',
          description:
            'Validez un aperçu avant de vous engager : 50 % au lancement du projet, 50 % uniquement à la mise en ligne.',
          footnote: '50 % acompte · 50 % à la livraison',
        },
        {
          title: 'Zéro sous-traitance',
          description:
            'Un seul interlocuteur du positionnement à la mise en ligne—aucun intermédiaire ni équipe junior.',
          footnote: 'Contact direct avec le fondateur',
        },
        {
          title: 'Suivi direct sans engagement',
          description:
            'Petites modifications via WhatsApp. Renouvellement annuel optionnel dès la 2e année, sans abonnement forcé.',
          footnote: 'Aucun forfait mensuel imposé',
        },
      ],
    },
    packages: {
      eyebrow: 'Investissement & Offres',
      headingStart: 'Fourchettes claires.',
      headingItalic: 'Devis sur mesure.',
      lead: 'Chaque projet est chiffré après votre brief pour ne payer que l’essentiel—avec paiement 50/50 et crédit retard de 20 $/jour.',
      recommendedLabel: 'Recommandé',
      startingLabel: 'Offre de départ',
      ctaLabel: 'Demander un devis pour ce pack',
      paymentLineLead: 'Modalités :',
      paymentLineStrong: '50 % après validation de l’aperçu · 50 % à la validation finale.',
      renewalLine: 'Renouvellement annuel optionnel (domaine, hébergement, SSL) · Sans engagement mensuel',
      tiers: [
        {
          name: 'Page de Lancement',
          priceCaption: 'Devis précis après le brief',
          deliveryWindow: '3–5 jours',
          idealFor: 'Fondateurs, services locaux et lancements ciblés sur une page.',
          highlights: [
            'Une page éditoriale complète avec design et animations',
            'Rédaction et positionnement inclus',
            'Optimisation mobile, SSL et SEO de base',
            'Formulaire de devis, lien de réservation & WhatsApp',
          ],
        },
        {
          name: 'Site de Marque Multi-Pages',
          priceCaption: 'Le plus choisi · Périmètre fixé d’avance',
          deliveryWindow: '5–7 jours',
          idealFor: 'Entreprises, architectes, constructeurs, cabinets et cliniques.',
          highlights: [
            'Jusqu’à 5 pages sur mesure avec hiérarchie éditoriale',
            'Études de cas, services et FAQ complètes',
            'Rédaction complète, SEO & intégrations cartes/réservation',
            'Retouches directes WhatsApp et suivi trimestriel optionnel',
          ],
        },
        {
          name: 'Expérience 3D & WebGL',
          priceCaption: 'Direction artistique studio',
          deliveryWindow: '7–14 jours',
          idealFor: 'Marques exigeant des visuels 3D immersifs et une narration au scroll.',
          highlights: [
            'Shaders Three.js / GLSL sur mesure pour votre univers',
            'Chapitres au défilement et galerie 3D interactive',
            'Expérience 3D fluide sur ordinateur et mobile',
            'Sprint prioritaire, propriété totale et mise en ligne directe',
          ],
        },
      ],
      essentials: [
        { label: 'Rédaction incluse', detail: 'Un discours clair orienté confiance client' },
        { label: 'Domaine à votre nom', detail: 'Hébergement, domaine & SSL enregistrés pour vous' },
        { label: 'Contact sans friction', detail: 'Devis, réservation et WhatsApp intégrés' },
        { label: 'Sans abonnement imposé', detail: 'Suivi annuel optionnel dès la 2e année' },
      ],
    },
    about: {
      founderLabel: 'Fondateur',
      estLabel: 'Est. 2024',
      eyebrow: 'Le Studio',
      headingStart: 'Un créateur. Un cap clair.',
      headingItalic: 'Zéro lourdeur.',
      body1:
        'Flameweave Digital est un studio indépendant dirigé par Fortune Allwell. Positionnement, rédaction, design, 3D, lancement et retouches sont réalisés en direct—sans sous-traitance ni gestion lourde d’agence.',
      body2:
        'Chaque site est rapide sur mobile et ordinateur, enregistré à votre nom et garanti avec un crédit de 20 $/jour en cas de retard.',
      ownership: [
        { title: 'Une personne de A à Z', detail: 'Stratégie, textes, design, 3D et lancement par Fortune sans sous-traitance.' },
        { title: 'Copywriting inclus', detail: 'Des textes nets conçus pour transformer les visites en demandes.' },
        { title: 'Vous possédez tout', detail: 'Domaine, hébergement et code restent à votre nom.' },
        { title: 'Retouches via WhatsApp', detail: 'Mises à jour rapides par message sans système de tickets.' },
      ],
      whatsappCta: 'Écrire sur WhatsApp',
      startCta: 'Démarrer un projet',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Des réponses claires avant de créer.',
      lead: 'Tout savoir sur les tarifs, aperçus, performances mobiles, réservations et délais.',
      items: [
        {
          question: 'Comment fonctionnent les tarifs et les paiements ?',
          answer:
            'Les packs démarrent à 400 $+ (landing), 800 $+ (multi-pages) et 2 500 $+ (3D/WebGL). Après le brief, vous recevez un devis fixe. Paiement 50/50 : 50 % après aperçu validé, 50 % à la livraison.',
        },
        {
          question: 'Que se passe-t-il en cas de retard ?',
          answer:
            'Une fois vos contenus reçus, la date de livraison est fixée. Tout retard déclenche un crédit de 20 $/jour déduit du solde.',
        },
        {
          question: 'Gérez-vous les textes, le domaine et les retouches en interne ?',
          answer:
            'Rien n’est sous-traité. Je m’occupe personnellement des textes, du design, du développement et du lancement. Vos accès restent à votre nom et les petites retouches passent par WhatsApp.',
        },
        {
          question: 'Quel rendu sur téléphone mobile ?',
          answer:
            'Le même rendu visuel fluide que sur ordinateur, avec typographie nette, boutons confortables et animations 3D optimisées.',
        },
        {
          question: 'Y a-t-il un abonnement mensuel obligatoire ?',
          answer:
            'Non. Le renouvellement annuel dès la 2e année reste entièrement optionnel.',
        },
      ],
    },
    contact: {
      eyebrow: 'Démarrer un projet',
      headingStart: 'Allumons votre',
      headingItalic: 'marque.',
      lead: 'Envoyez le nom de votre activité, vos offres et vos liens actuels. Je réponds sous une heure aux heures ouvrées avec une proposition d’aperçu.',
      whatsappLabel: 'Ligne directe WhatsApp',
      whatsappNote: 'À distance · Livraisons rapides en 3–7 jours.',
      formTitle: 'Demandez votre aperçu gratuit',
      formSubtitle: 'Partagez les détails de votre projet. Aucun paiement requis pour échanger ou découvrir un aperçu.',
      selectedTierLabel: 'Pack choisi :',
      clearTierLabel: 'Retirer le pack choisi',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom complet',
      phoneLabel: 'Téléphone ou WhatsApp',
      phonePlaceholder: '+33 6 00 00 00 00',
      emailLabel: 'E-mail',
      optionalLabel: '(optionnel)',
      emailPlaceholder: 'vous@entreprise.com',
      timelineLabel: 'Délai souhaité',
      serviceLabel: 'Objectif du site',
      messageLabel: 'Détails du projet',
      messagePlaceholder: 'Parlez-nous de votre activité, site actuel ou lien de réservation...',
      submitCta: 'Recevoir mon aperçu gratuit',
      submittingCta: 'Envoi en cours...',
      replyNote: 'Réponse directe en moins d’une heure.',
      sentEyebrow: 'Demande reçue',
      fallbackEyebrow: 'Prêt à envoyer directement',
      sentTitle: 'Merci,',
      fallbackTitle: 'Presque fini,',
      sentBody: 'Votre demande a bien été envoyée à Flameweave Digital. Réponse directe sous une heure.',
      fallbackBody: 'Le serveur e-mail n’est pas joignable depuis cet aperçu. Votre brief est prêt ci-dessous pour WhatsApp ou copier-coller.',
      sendWhatsApp: 'Envoyer sur WhatsApp',
      copyBrief: 'Copier le brief',
      copied: 'Copié',
      sendAnother: 'Nouvelle demande',
      timelines: ['Au plus vite (3–7 jours)', 'Sous 2 semaines', 'Ce mois-ci', 'Simple renseignement'],
      errors: {
        nameRequired: 'Veuillez indiquer votre nom.',
        nameShort: 'Au moins 2 caractères requis.',
        phoneRequired: 'Veuillez indiquer votre numéro.',
        phoneInvalid: 'Numéro invalide.',
        emailInvalid: 'E-mail invalide ou laissez vide.',
      },
    },
    footer: {
      rights: 'Flameweave Digital',
      line1: 'Design web éditorial & sites de réservation.',
      line2: 'Fondé par Fortune Allwell',
    },
  },
  ar: {
    nav: {
      work: 'الأعمال',
      capabilities: 'الخدمات',
      packages: 'الباقات',
      about: 'من نحن',
      faq: 'الأسئلة',
      cta: 'ابدأ مشروعك',
      languageLabel: 'اللغة',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    preloader: {
      tagline: 'نصنع الويب. نُشعل حضور العلامة.',
      subline: 'مواقع فاخرة تحريرية للشركات الطموحة والمهندسين والعلامات المتميزة',
      pillars: 'تحريري · تفاعلي · سريع',
    },
    hero: {
      eyebrow: 'فليمويف ديجيتال · تأسس 2024',
      headlineStart: 'مواقع لا',
      headlineItalic: 'تُنسى.',
      headlineEnd: 'مُصممة لجلب العملاء.',
      subcopy:
        'مواقع تحريرية فاخرة للشركات النامية والعلامات الطموحة والمهندسين والمكاتب الاستشارية. كل موقع يُبنى ليكسب الثقة فورًا مع نماذج عرض سعر وحجز وتواصل بلمسة واحدة.',
      primaryCta: 'اطلب معاينة مجانية',
      secondaryCta: 'استكشف الأعمال',
      scrollCue: 'مرر للأسفل',
      metrics: [
        { label: 'سنوات تصميم', note: 'مواقع تحريرية وتجارية وصحية' },
        { label: 'مواقع منجزة', note: 'مواقع مخصصة للعملاء' },
        { label: 'أيام التسليم', note: 'تنفيذ مركّز وسريع' },
        { label: 'سرعة الرد', note: 'رد مباشر من المؤسس' },
      ],
    },
    marquee: [
      'الهندسة المعمارية والعقارات',
      'الاستشارات التنفيذية',
      'العيادات والرفاهية',
      'شركات البناء والهندسة',
      'نماذج الحجز والتواصل المباشر',
      'عن بُعد حول العالم',
    ],
    story: {
      eyebrow: 'لماذا يصنع الحضور الفرق',
      chapters: [
        {
          eyebrow: 'الانطباع الأول',
          headline: 'العميل يقيّم علامتك خلال ثلاث ثوانٍ.',
          body: 'قبل أن يقرأ جملة واحدة، يخبره مستوى موقعك إن كنت ضمن الفئة الفاخرة أم العروض العادية.',
        },
        {
          eyebrow: 'الحِرفية بدل الضجيج',
          headline: 'القوالب تختفي. الحضور يصنع الثقة.',
          body: 'كل مشهد يجمع بين تصميم متزن وصور مضيئة وحركة انسيابية ليبدو عملك كمعرض فاخر.',
        },
        {
          eyebrow: 'بلا تعقيد',
          headline: 'مسار واحد واضح: طلب أو حجز.',
          body: 'لا جدران دفع معقدة. كل شاشة تقود بسلاسة إلى نموذج عرض سعر أو حجز أو محادثة فورية.',
        },
      ],
    },
    work: {
      eyebrow: 'المعرض',
      headingStart: 'أعمال',
      headingItalic: 'مختارة.',
      filters: { all: 'الكل', business: 'الأعمال والعمارة', wellness: 'الصحة والرفاهية' },
      exploreCaseStudy: 'عرض دراسة الحالة',
      liveSite: 'الموقع المباشر',
      prevLabel: 'المشروع السابق',
      nextLabel: 'المشروع التالي',
      categories: { business: 'الأعمال والعمارة', wellness: 'الصحة والرفاهية' },
      roleLabel: 'الدور',
      locationLabel: 'الموقع',
      yearLabel: 'السنة',
      deliverablesLabel: 'أبرز المخرجات',
      buildSimilar: 'اطلب تصميمًا مشابهًا',
      visitLive: 'زيارة الموقع',
    },
    capabilities: {
      eyebrow: 'الخدمات',
      headingStart: 'مصمم لجذب',
      headingItalic: 'الانتباه',
      headingEnd: 'والطلبات المباشرة.',
      lead: 'دون بوابات معقدة. كل موقع يُبنى ليبدو استثنائيًا ويحوّل الزوار الجادين مباشرة إلى بريدك أو الحجز أو واتساب.',
      scopeLabel: 'النطاق',
      includesLabel: 'يشمل:',
      inquireCta: 'استفسر عن هذه الخدمة',
      modelCaptions: [
        'فيلا ساحلية معلّقة · اسحب للتدوير',
        'برج مؤسسي حديث · اسحب للتدوير',
        'جناح معماري مقبّب · اسحب للتدوير',
      ],
      services: [
        {
          title: 'معارض العمارة والعلامات',
          description: 'مواقع تحريرية بمستوى المجلات للمهندسين والمطورين والعلامات الإبداعية الفاخرة.',
          deliverable: 'معرض تفاعلي ودراسات حالة وتوجيه الطلبات',
        },
        {
          title: 'مواقع جلب العملاء للشركات',
          description: 'مواقع موثوقة لشركات الاستشارات والناشئة لتحويل الزيارات إلى استفسارات فعلية.',
          deliverable: 'تصميم متوافق مع الجوال ونموذج طلب مباشر',
        },
        {
          title: 'مواقع حجز للعيادات والرفاهية',
          description: 'مواقع هادئة وعالية الثقة للعيادات والمنتجعات تركّز على الحجز السريع عبر واتساب.',
          deliverable: 'قوائم خدمات وروابط حجز وتواصل بلمسة واحدة',
        },
      ],
      processEyebrow: 'آلية العمل',
      processHeading: 'من الفكرة إلى الإطلاق خلال أيام.',
      processSprint: 'تنفيذ مركز 3–7 أيام',
      steps: [
        { title: 'النطاق والهيكل', description: 'نحدد عرضك وجمهورك المستهدف والاتجاه البصري وإجراء التحويل الرئيسي.' },
        { title: 'التصميم التحريري والجوال', description: 'خطوط واضحة عالية التباين وحركة سلسة وتجربة مثالية للهاتف.' },
        { title: 'الإطلاق وربط التواصل', description: 'تسليم موقع سريع متصل بنماذج الطلبات وروابط الحجز وواتساب والهاتف.' },
      ],
      guarantees: [
        {
          title: 'تعويض التأخير',
          description: 'عند استلام كامل المحتوى نحدد موعدًا واضحًا. وفي حال التأخير نخصم 20$ عن كل يوم تأخير.',
          footnote: 'ضمان خصم 20$/يوم عند التأخير',
        },
        {
          title: 'دفع عادل 50 / 50',
          description: 'عاين الاتجاه أولًا قبل الالتزام: 50% لبدء التنفيذ و50% عند المراجعة النهائية والإطلاق.',
          footnote: '50% مقدم · 50% عند الإطلاق',
        },
        {
          title: 'بلا استعانة بطرف ثالث',
          description: 'مصمم واحد يتولى التموضع والنصوص والتصميم والبرمجة والإطلاق دون وسطاء.',
          footnote: 'تواصل مباشر مع المؤسس',
        },
        {
          title: 'رعاية مباشرة دون التزام',
          description: 'التعديلات البسيطة عبر واتساب مباشرة، مع تجديد سنوي اختياري دون عقود شهرية إجبارية.',
          footnote: 'لا اشتراكات شهرية إلزامية',
        },
      ],
    },
    packages: {
      eyebrow: 'الباقات والأسعار',
      headingStart: 'نطاقات بداية واضحة.',
      headingItalic: 'عروض مخصصة.',
      lead: 'يُقدم السعر النهائي بعد مراجعة مشروعك حتى لا تدفع مقابل ميزات لا تحتاجها—مع دفع 50/50 وضمان 20$/يوم عند التأخير.',
      recommendedLabel: 'الأكثر اختيارًا',
      startingLabel: 'فئة بداية',
      ctaLabel: 'اطلب عرض سعر لهذه الباقة',
      paymentLineLead: 'شروط الدفع:',
      paymentLineStrong: '50% بعد اعتماد المعاينة · 50% عند المراجعة النهائية.',
      renewalLine: 'تجديد اختياري من السنة الثانية (النطاق والاستضافة وSSL) · دون عقد شهري إجباري',
      tiers: [
        {
          name: 'صفحة إطلاق',
          priceCaption: 'السعر النهائي يُحدد بعد الموجز',
          deliveryWindow: '3–5 أيام',
          idealFor: 'المؤسسين والخدمات المحلية وإطلاق العروض السريعة.',
          highlights: [
            'صفحة هبوط تحريرية متكاملة بتصميم وحركة مخصصة',
            'تحرير النصوص وتحديد هوية الرسالة',
            'سرعة للجوال وشهادة SSL وأساسيات SEO',
            'نموذج عرض سعر ورابط حجز وزر واتساب',
          ],
        },
        {
          name: 'موقع علامة متعدد الصفحات',
          priceCaption: 'الأكثر طلبًا · نطاق واضح مسبقًا',
          deliveryWindow: '5–7 أيام',
          idealFor: 'الشركات النامية والمهندسين والمقاولين والاستشاريين والعيادات.',
          highlights: [
            'حتى 5 صفحات مخصصة بهوية تحريرية متماسكة',
            'دراسات حالة وقوائم خدمات وأسئلة شائعة',
            'كتابة كاملة وأساسيات SEO وخرائط أو حجز',
            'تعديلات سريعة عبر واتساب وفحص دوري اختياري',
          ],
        },
        {
          name: 'تجربة ثلاثية الأبعاد WebGL',
          priceCaption: 'استوديو إبداعي مخصص',
          deliveryWindow: '7–14 يومًا',
          idealFor: 'العلامات الرائدة الباحثة عن مؤثرات 3D وسرد تفاعلي مع التمرير.',
          highlights: [
            'مؤثرات Three.js / GLSL مصممة لعلامتك',
            'فصول سرد بالتمرير ومعرض تفاعلي ثلاثي الأبعاد',
            'أداء سلس ومتطابق على الكمبيوتر والجوال',
            'أولوية تنفيذ وملكية كاملة وتسليم مباشر',
          ],
        },
      ],
      essentials: [
        { label: 'كتابة المحتوى مشمولة', detail: 'رسائل واضحة تبني الثقة فورًا' },
        { label: 'ملكية كاملة باسمك', detail: 'النطاق والاستضافة وSSL مسجلة لك' },
        { label: 'تواصل بلا عوائق', detail: 'نماذج وحجوزات وواتساب مباشر' },
        { label: 'دون عقود شهرية', detail: 'رعاية سنوية اختيارية فقط' },
      ],
    },
    about: {
      founderLabel: 'المؤسس',
      estLabel: 'منذ 2024',
      eyebrow: 'الاستوديو',
      headingStart: 'مصمم واحد. تركيز مباشر.',
      headingItalic: 'بلا تعقيد.',
      body1:
        'فليمويف ديجيتال استوديو مستقل يقوده فورتشن أولويل. التموضع والنصوص والتصميم والمؤثرات والإطلاق والتعديلات كلها بيد شخص واحد دون تفويض خارجي.',
      body2:
        'كل موقع مُحسّن للجوال والكمبيوتر، مسجل باسمك، ومضمون بخصم 20$/يوم عند التأخير.',
      ownership: [
        { title: 'شخص واحد من البداية للنهاية', detail: 'التخطيط والنصوص والتصميم والبرمجة والإطلاق عبر فورتشن مباشرة.' },
        { title: 'كتابة المحتوى مشمولة', detail: 'صياغة احترافية تركز على تحويل الزيارات إلى عملاء.' },
        { title: 'كل شيء ملكك', detail: 'النطاق والاستضافة والموقع النهائي مسجلة باسمك.' },
        { title: 'تعديلات عبر واتساب', detail: 'تحديثات النصوص والأسعار والصور مباشرة عبر المحادثة.' },
      ],
      whatsappCta: 'تواصل عبر واتساب',
      startCta: 'ابدأ مشروعك',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      heading: 'إجابات واضحة قبل أن نبدأ.',
      lead: 'كل ما تحتاج معرفته عن الأسعار والمعاينات والجوال والحجز ومواعيد التسليم.',
      items: [
        {
          question: 'كيف تعمل الأسعار وهل أدفع كامل المبلغ مقدمًا؟',
          answer:
            'تبدأ الباقات من $400+ (صفحة إطلاق)، و$800+ (متعدد الصفحات)، و$2,500+ (تجربة 3D/WebGL). بعد استلام تفاصيلك أرسل عرضًا ثابتًا. الدفع 50/50 عند الاعتماد والإطلاق.',
        },
        {
          question: 'ماذا يحدث إذا تأخر التسليم؟',
          answer:
            'بعد استلام المحتوى نعتمد تاريخًا واضحًا. إذا تأخرت عن الموعد يُخصم 20$ عن كل يوم تأخير.',
        },
        {
          question: 'هل تتولى النصوص والنطاق والتعديلات بنفسك؟',
          answer:
            'نعم بالكامل دون وسطاء، وتسجل الأصول باسمك ويمكنك إرسال التعديلات البسيطة عبر واتساب.',
        },
        {
          question: 'كيف سيظهر الموقع على الهواتف؟',
          answer:
            'بنفس السلاسة والفخامة كما على الكمبيوتر مع وضوح عالٍ و3D مُحسّن للهاتف.',
        },
        {
          question: 'هل هناك رسوم شهرية إجبارية بعد الإطلاق؟',
          answer:
            'لا إطلاقًا، التجديد السنوي اختياري تمامًا من السنة الثانية.',
        },
      ],
    },
    contact: {
      eyebrow: 'ابدأ مشروعك',
      headingStart: 'لنُشعل حضور',
      headingItalic: 'علامتك.',
      lead: 'أرسل اسم نشاطك وخدماتك وروابطك الحالية. أرد خلال ساعة في أوقات العمل مع إمكانية تجهيز معاينة قبل الالتزام.',
      whatsappLabel: 'خط واتساب المباشر',
      whatsappNote: 'عن بُعد عالميًا · تسليم سريع خلال 3–7 أيام.',
      formTitle: 'اطلب معاينتك المباشرة المجانية',
      formSubtitle: 'شارك تفاصيل نشاطك أدناه. لا يتطلب الأمر أي دفعة مسبقة لمناقشة المشروع.',
      selectedTierLabel: 'الباقة المختارة:',
      clearTierLabel: 'إزالة الباقة المختارة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'اسمك الكامل',
      phoneLabel: 'الهاتف أو واتساب',
      phonePlaceholder: '+971 50 000 0000',
      emailLabel: 'البريد الإلكتروني',
      optionalLabel: '(اختياري)',
      emailPlaceholder: 'you@company.com',
      timelineLabel: 'المدة المستهدفة',
      serviceLabel: 'نوع الموقع',
      messageLabel: 'تفاصيل المشروع',
      messagePlaceholder: 'أخبرنا عن نشاطك أو رابط موقعك الحالي أو رابط الحجز...',
      submitCta: 'اطلب معاينتي المجانية',
      submittingCta: 'جارٍ الإرسال...',
      replyNote: 'رد مباشر خلال ساعة.',
      sentEyebrow: 'تم استلام طلبك',
      fallbackEyebrow: 'جاهز للإرسال المباشر',
      sentTitle: 'شكرًا لك،',
      fallbackTitle: 'خطوة واحدة متبقية،',
      sentBody: 'تم إرسال طلبك إلى فليمويف ديجيتال. يرد فورتشن مباشرة خلال ساعة.',
      fallbackBody: 'تعذر الوصول إلى خادم البريد من هذه المعاينة. تفاصيل مشروعك جاهزة للإرسال عبر واتساب أو النسخ.',
      sendWhatsApp: 'إرسال عبر واتساب',
      copyBrief: 'نسخ الملخص',
      copied: 'تم النسخ',
      sendAnother: 'إرسال طلب آخر',
      timelines: ['بأسرع وقت (3–7 أيام)', 'خلال أسبوعين', 'هذا الشهر', 'استكشاف الخيارات'],
      errors: {
        nameRequired: 'يرجى إدخال اسمك.',
        nameShort: 'يجب أن يكون الاسم حرفين على الأقل.',
        phoneRequired: 'يرجى إدخال رقم الهاتف أو واتساب.',
        phoneInvalid: 'يرجى إدخال رقم صحيح.',
        emailInvalid: 'أدخل بريدًا صحيحًا أو اتركه فارغًا.',
      },
    },
    footer: {
      rights: 'فليمويف ديجيتال',
      line1: 'تصميم مواقع تحريرية ومواقع حجز.',
      line2: 'تأسيس فورتشن أولويل',
    },
  },
  zh: {
    nav: {
      work: '作品',
      capabilities: '服务',
      packages: '报价',
      about: '关于',
      faq: '问答',
      cta: '开始项目',
      languageLabel: '语言',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
    },
    preloader: {
      tagline: '织就网页，点燃品牌。',
      subline: '为成长型企业、建筑设计与高端品牌打造杂志级交互网站',
      pillars: '编辑感 · 空间感 · 极速',
    },
    hero: {
      eyebrow: 'Flameweave Digital · 创立于 2024',
      headlineStart: '令人',
      headlineItalic: '铭记的网站。',
      headlineEnd: '专为赢得客户询盘而建。',
      subcopy:
        '为成长型企业、建筑师、咨询机构与高端品牌打造奢华编辑级网站。内置询价表单、预约链接与一键联系，瞬间建立信任。',
      primaryCta: '申请免费预览',
      secondaryCta: '浏览精选作品',
      scrollCue: '向下滚动',
      metrics: [
        { label: '年设计经验', note: '编辑、商业与康养网站' },
        { label: '已交付网站', note: '定制化客户项目' },
        { label: '天极速交付', note: '高效冲刺无冗余' },
        { label: '响应时间', note: '创始人直接回复' },
      ],
    },
    marquee: [
      '建筑与房地产',
      '高管与战略咨询',
      '健康与康养空间',
      '工程与施工企业',
      '直接询盘与预约',
      '全球远程服务',
    ],
    story: {
      eyebrow: '为何第一印象至关重要',
      chapters: [
        {
          eyebrow: '第一印象',
          headline: '客户在三秒内决定你的价值。',
          body: '在阅读任何文字之前，网站的氛围就已经决定了你属于高端阵营还是低价区间。',
        },
        {
          eyebrow: '匠心胜于堆砌',
          headline: '模板千篇一律，气场赢得信任。',
          body: '每一屏都以克制设计、通透影像与细腻动效呈现，让你的品牌宛如艺术展览。',
        },
        {
          eyebrow: '零摩擦转化',
          headline: '唯一清晰路径：询盘与预约。',
          body: '告别繁琐步骤，每一屏都顺畅引导至私密询价表单、预约链接或一键沟通。',
        },
      ],
    },
    work: {
      eyebrow: '作品展厅',
      headingStart: '精选',
      headingItalic: '作品。',
      filters: { all: '全部作品', business: '商业与建筑', wellness: '健康与康养' },
      exploreCaseStudy: '查看案例详情',
      liveSite: '访问网站',
      prevLabel: '上一个项目',
      nextLabel: '下一个项目',
      categories: { business: '商业与建筑', wellness: '健康与康养' },
      roleLabel: '角色',
      locationLabel: '地区',
      yearLabel: '年份',
      deliverablesLabel: '核心交付',
      buildSimilar: '定制类似项目',
      visitLive: '访问线上网站',
    },
    capabilities: {
      eyebrow: '核心服务',
      headingStart: '围绕',
      headingItalic: '注意力',
      headingEnd: '与直接询盘打造。',
      lead: '没有臃肿系统与复杂漏斗。每个网站都兼具震撼视觉与清晰转化，将高意向客户直接引导至邮箱、预约或 WhatsApp。',
      scopeLabel: '范围',
      includesLabel: '包含：',
      inquireCta: '咨询此服务',
      modelCaptions: [
        '悬挑海岸别墅 · 拖动旋转',
        '现代企业塔楼 · 拖动旋转',
        '拱顶静谧展亭 · 拖动旋转',
      ],
      services: [
        {
          title: '建筑与品牌展示网站',
          description: '为建筑事务所、开发商、高端室内与创意品牌打造的画册级网站。',
          deliverable: '交互展厅、案例详情与询盘路由',
        },
        {
          title: '企业获客与初创官网',
          description: '为咨询机构、科技初创与成长型服务公司打造高权威官网。',
          deliverable: '移动端转化布局、报价表单与直接联系',
        },
        {
          title: '健康与康养预约网站',
          description: '为诊所、口腔中心与高端水疗打造的安心预约网站。',
          deliverable: '服务菜单、预约系统对接与一键联系',
        },
      ],
      processEyebrow: '交付流程',
      processHeading: '几天内从构想到正式上线。',
      processSprint: '3–7 天专注冲刺',
      steps: [
        { title: '结构与定位', description: '梳理你的核心服务、目标客户、视觉方向与关键转化动作。' },
        { title: '编辑感与移动端设计', description: '打造高对比度排版、丝滑过渡与适合手机浏览的响应式布局。' },
        { title: '上线与获客对接', description: '高速上线并接入报价表单、Calendly 预约、WhatsApp 与邮件。' },
      ],
      guarantees: [
        {
          title: '延期赔付保障',
          description: '收到全部素材后锁定上线日期。若因我方延误交付，每延期一天减免 $20。',
          footnote: '延期每日减免 $20 承诺',
        },
        {
          title: '公平 50 / 50 分期',
          description: '先看预览再决定：确认后支付 50% 启动制作，验收上线后再付剩余 50%。',
          footnote: '50% 启动 · 50% 验收上线',
        },
        {
          title: '绝不外包',
          description: '没有层层转包或沟通断层，由创始人一人全程把控策略、文案、设计与上线。',
          footnote: '创始人全程一对一负责',
        },
        {
          title: '灵活维护无捆绑',
          description: '日常文字、价格与图片微调直接 WhatsApp 联系，次年续费可选无强制月费。',
          footnote: '无强制月度托管合同',
        },
      ],
    },
    packages: {
      eyebrow: '方案与报价',
      headingStart: '透明起步区间。',
      headingItalic: '按需定制报价。',
      lead: '提交需求后提供专属固定报价，杜绝无效功能收费——享受 50/50 分期与延期每日减免 $20 保障。',
      recommendedLabel: '推荐方案',
      startingLabel: '起步方案',
      ctaLabel: '获取此方案报价',
      paymentLineLead: '付款方式：',
      paymentLineStrong: '预览确认后付 50% · 最终验收上线付 50%。',
      renewalLine: '次年可选续费（域名、托管、SSL 与巡检）· 无强制月费',
      tiers: [
        {
          name: '单页启动网站',
          priceCaption: '沟通需求后提供最终报价',
          deliveryWindow: '3–5 天',
          idealFor: '独立创始人、本地服务与高转化单页发布。',
          highlights: [
            '完整编辑感单页设计与定制动效',
            '包含文案润色与品牌定位',
            '移动端调优、SSL 上线与基础 SEO',
            '报价表单、预约链接与一键 WhatsApp',
          ],
        },
        {
          name: '多页品牌官网',
          priceCaption: '最受欢迎 · 范围提前明确',
          deliveryWindow: '5–7 天',
          idealFor: '成长型企业、建筑公司、工程施工、咨询与诊所。',
          highlights: [
            '最多 5 个定制页面与统一编辑层级',
            '案例展示、服务说明与常见问题模块',
            '完整文案、SEO 基础与地图/预约集成',
            '上线后 WhatsApp 快速微调与季度检查选项',
          ],
        },
        {
          name: '交互式 3D & WebGL',
          priceCaption: '旗舰级创意工作室定制',
          deliveryWindow: '7–14 天',
          idealFor: '追求博物馆级 3D 视觉与滚动叙事的旗舰品牌。',
          highlights: [
            '专属 Three.js / GLSL 着色器视觉定制',
            '滚动叙事章节与交互式 3D 展厅',
            '桌面与移动端同步流畅的 3D 动效',
            '优先排期、完整资产归属与直接上线交付',
          ],
        },
      ],
      essentials: [
        { label: '包含文案定位', detail: '围绕客户信任撰写清晰表述' },
        { label: '资产归客户所有', detail: '域名、主机与 SSL 注册在你的名下' },
        { label: '零摩擦获客入口', detail: '验证表单、预约链接与 WhatsApp' },
        { label: '无强制月费', detail: '仅在需要时提供次年托管维护' },
      ],
    },
    about: {
      founderLabel: '创始人',
      estLabel: '创立于 2024',
      eyebrow: '工作室',
      headingStart: '一位设计师，专注直达。',
      headingItalic: '零冗余。',
      body1:
        'Flameweave Digital 是由 Fortune Allwell 独立主导的一站式工作室。定位、文案、设计、3D 开发、上线与日常修改均由一人亲自完成，绝不外包。',
      body2:
        '每个网站均针对桌面与移动双端流畅度优化，资产归你所有，并承诺延期每日减免 $20。',
      ownership: [
        { title: '全程一人负责', detail: '策略、文案、设计、3D 与上线均由 Fortune 亲自交付。' },
        { title: '包含文案撰写', detail: '无需面对空白文档，直接输出高转化品牌文案。' },
        { title: '完全归属你', detail: '域名、主机与最终网站均注册在你的名下。' },
        { title: 'WhatsApp 极速修改', detail: '文字、价格和图片小调整直接私信处理。' },
      ],
      whatsappCta: 'WhatsApp 联系',
      startCta: '开始项目',
    },
    faq: {
      eyebrow: '常见问题',
      heading: '开始前把一切讲清楚。',
      lead: '关于报价、免费预览、移动端体验、预约对接与上线周期。',
      items: [
        {
          question: '价格如何计算？需要全额预付吗？',
          answer:
            '单页启动网站 $400+ 起，多页品牌官网 $800+ 起，交互式 3D/WebGL $2,500+ 起。沟通后提供固定报价，采用 50/50 分期付款。',
        },
        {
          question: '如果项目延期交付怎么办？',
          answer:
            '素材交齐后即锁定上线日期；若我方延期，每晚一天从尾款减免 $20。',
        },
        {
          question: '文案、域名和后期修改是否亲自处理？',
          answer:
            '全部亲自完成绝不外包，资产注册在你名下，小调整可直接 WhatsApp 沟通。',
        },
        {
          question: '手机端效果如何？',
          answer:
            '手机端保持与电脑端同样流畅的视觉体验与 3D 动效，字体清晰易读。',
        },
        {
          question: '上线后是否有强制月费？',
          answer:
            '完全没有。次年托管与维护仅作可选服务。',
        },
      ],
    },
    contact: {
      eyebrow: '开始项目',
      headingStart: '点燃你的',
      headingItalic: '品牌。',
      lead: '发送你的公司名称、主营业务和现有链接。工作时间内我将在一小时内亲自回复，并可先行制作预览方向。',
      whatsappLabel: 'WhatsApp 直线',
      whatsappNote: '全球远程协作 · 3–7 天快速交付。',
      formTitle: '申请免费实时预览',
      formSubtitle: '填写下方信息，沟通需求与查看预览方向无需任何预付款。',
      selectedTierLabel: '已选方案：',
      clearTierLabel: '清除所选方案',
      nameLabel: '姓名',
      namePlaceholder: '请输入你的姓名',
      phoneLabel: '电话或 WhatsApp',
      phonePlaceholder: '+86 138 0000 0000',
      emailLabel: '邮箱',
      optionalLabel: '（选填）',
      emailPlaceholder: 'you@company.com',
      timelineLabel: '期望周期',
      serviceLabel: '网站类型',
      messageLabel: '项目详情',
      messagePlaceholder: '介绍你的业务、现有网址或预约链接...',
      submitCta: '申请我的免费预览',
      submittingCta: '正在提交...',
      replyNote: '一小时内直接回复。',
      sentEyebrow: '已收到询盘',
      fallbackEyebrow: '可直接发送',
      sentTitle: '感谢你，',
      fallbackTitle: '即将完成，',
      sentBody: '你的预览申请已发送至 Flameweave Digital，Fortune 将在一小时内回复。',
      fallbackBody: '当前预览环境无法直连邮件服务器，你可以一键通过 WhatsApp 发送或复制摘要。',
      sendWhatsApp: '通过 WhatsApp 发送',
      copyBrief: '复制需求摘要',
      copied: '已复制',
      sendAnother: '发送新咨询',
      timelines: ['尽快（3–7 天）', '两周内', '本月内', '先了解方案'],
      errors: {
        nameRequired: '请输入你的姓名。',
        nameShort: '姓名至少需要 2 个字符。',
        phoneRequired: '请输入电话或 WhatsApp 号码。',
        phoneInvalid: '请输入有效号码。',
        emailInvalid: '请输入有效邮箱或留空。',
      },
    },
    footer: {
      rights: 'Flameweave Digital',
      line1: '高端编辑级网页设计与预约网站。',
      line2: '创始人：Fortune Allwell',
    },
  },
  pt: {
    nav: {
      work: 'Projetos',
      capabilities: 'Serviços',
      packages: 'Pacotes',
      about: 'Sobre',
      faq: 'FAQ',
      cta: 'Iniciar Projeto',
      languageLabel: 'Idioma',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
    },
    preloader: {
      tagline: 'Teça a web. Acenda a marca.',
      subline: 'Sites editoriais de luxo para empresas em crescimento, marcas ambiciosas e construtores',
      pillars: 'Editorial · Espacial · Rápido',
    },
    hero: {
      eyebrow: 'Flameweave Digital · Est. 2024',
      headlineStart: 'Sites que as pessoas',
      headlineItalic: 'lembram.',
      headlineEnd: 'Feitos para gerar pedidos.',
      subcopy:
        'Sites editoriais de alto padrão para empresas, arquitetos, consultorias e construtores. Projetados para gerar confiança imediata com formulários diretos, links de agendamento e contato em um toque.',
      primaryCta: 'Solicitar prévia gratuita',
      secondaryCta: 'Explorar projetos',
      scrollCue: 'Rolar',
      metrics: [
        { label: 'Anos criando', note: 'Sites editoriais, negócios e saúde' },
        { label: 'Sites entregues', note: 'Projetos sob medida publicados' },
        { label: 'Dias de entrega', note: 'Sprint focado sem enrolação' },
        { label: 'Tempo de resposta', note: 'Resposta direta do fundador' },
      ],
    },
    marquee: [
      'Arquitetura & Imóveis',
      'Consultoria Executiva',
      'Saúde & Bem-estar',
      'Engenharia & Construção',
      'Agendamentos & Contato Direto',
      'Remoto Global',
    ],
    story: {
      eyebrow: 'Por que a presença importa',
      chapters: [
        {
          eyebrow: 'Primeira impressão',
          headline: 'Clientes decidem seu valor em três segundos.',
          body: 'Antes de ler uma linha, a apresentação mostra se você pertence ao nível premium ou ao preço comum.',
        },
        {
          eyebrow: 'Técnica acima do excesso',
          headline: 'Templates desaparecem. Presença gera confiança.',
          body: 'Cada tela une design disciplinado, fotografia luminosa e movimento suave para destacar sua marca como uma exposição.',
        },
        {
          eyebrow: 'Zero atrito',
          headline: 'Um caminho claro: contato e agendamento.',
          body: 'Sem etapas confusas. Cada seção guia diretamente para orçamento, agendamento ou conversa em um toque.',
        },
      ],
    },
    work: {
      eyebrow: 'A Exposição',
      headingStart: 'Projetos',
      headingItalic: 'Selecionados.',
      filters: { all: 'Todos', business: 'Negócios & Arq.', wellness: 'Saúde & Bem-estar' },
      exploreCaseStudy: 'Ver estudo de caso',
      liveSite: 'Site ao vivo',
      prevLabel: 'Projeto anterior',
      nextLabel: 'Próximo projeto',
      categories: { business: 'Negócios & Arquitetura', wellness: 'Saúde & Bem-estar' },
      roleLabel: 'Função',
      locationLabel: 'Local',
      yearLabel: 'Ano',
      deliverablesLabel: 'Entregas principais',
      buildSimilar: 'Criar algo parecido',
      visitLive: 'Visitar site',
    },
    capabilities: {
      eyebrow: 'Serviços',
      headingStart: 'Criado para atrair',
      headingItalic: 'atenção',
      headingEnd: 'e pedidos diretos.',
      lead: 'Sem sistemas inchados. Cada projeto impressiona visualmente e direciona clientes sérios para seu e-mail, agenda ou WhatsApp.',
      scopeLabel: 'Escopo',
      includesLabel: 'Inclui:',
      inquireCta: 'Consultar este serviço',
      modelCaptions: [
        'Villa costeira em balanço · Arraste para girar',
        'Monólito corporativo · Arraste para girar',
        'Pavilhão abobadado · Arraste para girar',
      ],
      services: [
        {
          title: 'Vitrines de arquitetura e marca',
          description: 'Sites editoriais de revista para arquitetos, incorporadoras e marcas criativas de alto padrão.',
          deliverable: 'Galeria interativa, estudos de caso e captação direta',
        },
        {
          title: 'Sites para empresas e startups',
          description: 'Sites de alta autoridade para consultorias, startups e empresas de serviço em expansão.',
          deliverable: 'Layout móvel focado em conversão e orçamento direto',
        },
        {
          title: 'Sites de agendamento em saúde',
          description: 'Sites serenos e confiáveis para clínicas, odontologia e spas com foco em agendamentos via WhatsApp.',
          deliverable: 'Menu de serviços, agendamento e contato em um toque',
        },
      ],
      processEyebrow: 'Como entregamos',
      processHeading: 'Da ideia ao ar em poucos dias.',
      processSprint: 'Sprint focado de 3–7 dias',
      steps: [
        { title: 'Escopo e estrutura', description: 'Mapeamos sua oferta, público ideal, direção visual e a ação principal de contato.' },
        { title: 'Design editorial e móvel', description: 'Tipografia contrastada, transições suaves e layout feito para telas de celular.' },
        { title: 'Publicação e leads', description: 'Site rápido conectado a formulários reais, Calendly, WhatsApp, telefone e e-mail.' },
      ],
      guarantees: [
        {
          title: 'Crédito por atraso',
          description: 'Após receber seu conteúdo, travamos o prazo. Em caso de atraso, $20 são descontados por dia.',
          footnote: 'Garantia de $20/dia por atraso',
        },
        {
          title: 'Pagamento justo 50 / 50',
          description: 'Aprove uma prévia antes de começar: 50% para iniciar e 50% somente na entrega final.',
          footnote: '50% entrada · 50% no lançamento',
        },
        {
          title: 'Zero terceirização',
          description: 'Sem repasses para terceiros. Um designer cuida de posicionamento, textos, design e lançamento.',
          footnote: 'Contato direto com o fundador',
        },
        {
          title: 'Cuidado direto sem amarras',
          description: 'Pequenos ajustes via WhatsApp. Renovação anual opcional a partir do 2º ano, sem mensalidade obrigatória.',
          footnote: 'Sem contratos mensais forçados',
        },
      ],
    },
    packages: {
      eyebrow: 'Investimento & Pacotes',
      headingStart: 'Valores iniciais claros.',
      headingItalic: 'Orçamento sob medida.',
      lead: 'Cada site é orçado após o briefing para você pagar apenas pelo que precisa—com pagamento 50/50 e garantia de $20/dia por atraso.',
      recommendedLabel: 'Recomendado',
      startingLabel: 'Nível inicial',
      ctaLabel: 'Pedir orçamento deste pacote',
      paymentLineLead: 'Pagamento:',
      paymentLineStrong: '50% após aprovar a prévia · 50% na revisão final.',
      renewalLine: 'Renovação opcional no ano 2 (domínio, hospedagem, SSL) · Sem mensalidade obrigatória',
      tiers: [
        {
          name: 'Landing de Lançamento',
          priceCaption: 'Valor final definido após o briefing',
          deliveryWindow: '3–5 dias',
          idealFor: 'Fundadores, serviços locais e lançamentos objetivos em uma página.',
          highlights: [
            'Uma landing editorial completa com design e movimento',
            'Redação e posicionamento incluídos',
            'Otimização móvel, SSL e SEO inicial',
            'Formulário, link de agenda e WhatsApp',
          ],
        },
        {
          name: 'Site de Marca Multipáginas',
          priceCaption: 'Mais escolhido · Escopo definido antes',
          deliveryWindow: '5–7 dias',
          idealFor: 'Empresas, arquitetos, construtoras, consultorias e clínicas.',
          highlights: [
            'Até 5 páginas personalizadas com visual editorial',
            'Estudos de caso, serviços e perguntas frequentes',
            'Copywriting completo, SEO e mapas/agendamentos',
            'Ajustes via WhatsApp e revisão trimestral opcional',
          ],
        },
        {
          name: 'Experiência 3D & WebGL',
          priceCaption: 'Escopo de estúdio criativo',
          deliveryWindow: '7–14 dias',
          idealFor: 'Marcas de destaque que desejam 3D real e narrativa interativa ao rolar.',
          highlights: [
            'Shaders Three.js / GLSL criados para sua marca',
            'Capítulos com scroll e galeria 3D interativa',
            'Experiência fluida no desktop e no celular',
            'Sprint prioritário, propriedade total e publicação direta',
          ],
        },
      ],
      essentials: [
        { label: 'Copywriting incluído', detail: 'Comunicação clara focada em confiança' },
        { label: 'Domínio em seu nome', detail: 'Hospedagem, domínio e SSL registrados para você' },
        { label: 'Contato sem atrito', detail: 'Formulário, agenda e WhatsApp integrados' },
        { label: 'Sem mensalidade fixa', detail: 'Cuidado anual opcional a partir do 2º ano' },
      ],
    },
    about: {
      founderLabel: 'Fundador',
      estLabel: 'Est. 2024',
      eyebrow: 'O Estúdio',
      headingStart: 'Um designer. Foco direto.',
      headingItalic: 'Zero excesso.',
      body1:
        'A Flameweave Digital é um estúdio independente conduzido por Fortune Allwell. Estratégia, textos, design, 3D, publicação e ajustes são feitos diretamente por uma única pessoa—sem terceirização.',
      body2:
        'Cada site é rápido no celular e no desktop, registrado no seu nome e garantido com crédito de $20/dia em caso de atraso.',
      ownership: [
        { title: 'Uma pessoa de ponta a ponta', detail: 'Estratégia, textos, design, 3D e lançamento direto com Fortune.' },
        { title: 'Copywriting incluído', detail: 'Textos diretos feitos para converter visitas em pedidos.' },
        { title: 'Tudo é seu', detail: 'Domínio, hospedagem e site final registrados no seu nome.' },
        { title: 'Edições via WhatsApp', detail: 'Pequenas alterações de texto, preço ou fotos direto no chat.' },
      ],
      whatsappCta: 'Conversar no WhatsApp',
      startCta: 'Iniciar Projeto',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Respostas claras antes de criar.',
      lead: 'Tudo sobre valores, prévias, velocidade móvel, agendamentos e prazos.',
      items: [
        {
          question: 'Como funcionam os preços e o pagamento?',
          answer:
            'Pacotes a partir de $400+ (landing), $800+ (multipáginas) e $2,500+ (3D/WebGL). Após o briefing envio orçamento fixo. Pagamento 50/50 na aprovação e entrega.',
        },
        {
          question: 'E se o projeto atrasar?',
          answer:
            'Depois do envio do material definimos uma data clara. Em caso de atraso, $20 são descontados por dia.',
        },
        {
          question: 'Você cuida dos textos, domínio e ajustes ou terceiriza?',
          answer:
            'Nada é terceirizado. Cuido pessoalmente de tudo, o domínio fica em seu nome e ajustes menores vão direto no WhatsApp.',
        },
        {
          question: 'Como fica o site no celular?',
          answer:
            'O mesmo visual fluido do desktop, com leitura nítida e 3D otimizado para mobile.',
        },
        {
          question: 'Existe mensalidade obrigatória após o lançamento?',
          answer:
            'Não. A renovação anual no ano 2 é totalmente opcional.',
        },
      ],
    },
    contact: {
      eyebrow: 'Iniciar Projeto',
      headingStart: 'Vamos acender sua',
      headingItalic: 'marca.',
      lead: 'Envie o nome do seu negócio, o que oferece e seus links atuais. Respondo em até uma hora no horário comercial e preparo uma prévia antes do compromisso.',
      whatsappLabel: 'WhatsApp Direto',
      whatsappNote: 'Remoto global · Entregas ágeis em 3–7 dias.',
      formTitle: 'Solicite sua prévia gratuita',
      formSubtitle: 'Compartilhe os detalhes abaixo. Sem pagamento adiantado para conversar ou ver uma direção.',
      selectedTierLabel: 'Pacote selecionado:',
      clearTierLabel: 'Limpar pacote selecionado',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Seu nome completo',
      phoneLabel: 'Telefone ou WhatsApp',
      phonePlaceholder: '+55 11 90000-0000',
      emailLabel: 'E-mail',
      optionalLabel: '(opcional)',
      emailPlaceholder: 'voce@empresa.com',
      timelineLabel: 'Prazo desejado',
      serviceLabel: 'Foco do site',
      messageLabel: 'Detalhes do projeto',
      messagePlaceholder: 'Conte sobre seu negócio, site atual ou link de agendamento...',
      submitCta: 'Solicitar Minha Prévia Grátis',
      submittingCta: 'Enviando...',
      replyNote: 'Resposta direta em até uma hora.',
      sentEyebrow: 'Pedido recebido',
      fallbackEyebrow: 'Pronto para enviar',
      sentTitle: 'Obrigado,',
      fallbackTitle: 'Quase lá,',
      sentBody: 'Seu pedido foi enviado à Flameweave Digital. Fortune responde em até uma hora.',
      fallbackBody: 'Não foi possível alcançar o servidor de e-mail nesta prévia. Seu resumo está pronto para enviar no WhatsApp ou copiar.',
      sendWhatsApp: 'Enviar no WhatsApp',
      copyBrief: 'Copiar resumo',
      copied: 'Copiado',
      sendAnother: 'Enviar outro pedido',
      timelines: ['O quanto antes (3–7 dias)', 'Em 2 semanas', 'Este mês', 'Apenas explorando'],
      errors: {
        nameRequired: 'Informe seu nome.',
        nameShort: 'O nome deve ter pelo menos 2 caracteres.',
        phoneRequired: 'Informe seu telefone ou WhatsApp.',
        phoneInvalid: 'Informe um número válido.',
        emailInvalid: 'E-mail inválido ou deixe em branco.',
      },
    },
    footer: {
      rights: 'Flameweave Digital',
      line1: 'Design web editorial e sites de agendamento.',
      line2: 'Fundado por Fortune Allwell',
    },
  },
};

export const PROFILE = {
  name: 'NovaSystec',
  shortName: 'NST',
  domain: 'https://web.novasystec.pro',
  logo: 'images/logo-novasystec.webp',
  title: 'Ingeniero en Tecnología de la Información',
  slogan: 'Digitalizamos y automatizamos tu negocio con sistemas de vanguardia.',
  whatsapp: '0985136117',
  whatsappIntl: '+593985136117',
  whatsappMessage:
    'Hola, NovaSystec. Vengo desde su página web y quisiera información sobre sus servicios. ¿Me podrían ayudar?',
  whatsappLink:
    'https://wa.me/593985136117?text=' +
    encodeURIComponent(
      'Hola, NovaSystec. Vengo desde su página web y quisiera información sobre sus servicios. ¿Me podrían ayudar?'
    ),
  email: 'leonelteneta@gmail.com',
  emailLink: 'mailto:leonelteneta@gmail.com',
  location: 'Ecuador · Atención Nacional',
  tiktok: 'https://www.tiktok.com/@novasystec',
  instagram: 'https://www.instagram.com/novasystec',
}

export type Category = {
  id: string
  name: string
  emoji: string
}

export const CATEGORIES: Category[] = [
  { id: 'soporte', name: 'Soporte Técnico', emoji: '🛠️' },
  { id: 'software', name: 'Software', emoji: '💻' },
]

export type Product = {
  id: string
  name: string
  category: string
  price: number
  priceNote?: string
  emoji: string
  image: string
  images?: string[]
  description: string
  tag?: 'Nuevo' | 'Popular' | 'Oferta'
}

// Precios referenciales de lanzamiento para Ecuador (Guayaquil), en USD.
export const PRODUCTS: Omit<Product, 'image'>[] = [
  {
    id: 'soporte-1',
    name: 'Soporte Técnico Mensual',
    category: 'soporte',
    price: 25,
    priceNote: '/mes',
    emoji: '🛠️',
    description: 'Atención remota y presencial para tus equipos durante todo el mes.',
    tag: 'Popular',
  },
  {
    id: 'soporte-2',
    name: 'Instalación de Sistema de Facturación',
    category: 'soporte',
    price: 99,
    emoji: '🧾',
    description: 'Configuración e implementación completa en tu negocio.',
  },
  {
    id: 'soporte-3',
    name: 'Mantenimiento de Equipos',
    category: 'soporte',
    price: 20,
    priceNote: '/equipo',
    emoji: '🔧',
    description: 'Limpieza, actualización y optimización de tu computadora.',
  },
  {
    id: 'soporte-4',
    name: 'Soporte Remoto Rápido',
    category: 'soporte',
    price: 10,
    emoji: '💻',
    description: 'Resolución de problemas en línea sin salir de tu oficina.',
  },
  {
    id: 'software-1',
    name: 'Página Web Profesional',
    category: 'software',
    price: 199,
    emoji: '🌐',
    description: 'Diseño moderno, responsivo y optimizado para tu negocio.',
    tag: 'Popular',
  },
  {
    id: 'software-2',
    name: 'Sistema de Contabilidad Digital',
    category: 'software',
    price: 149,
    emoji: '📊',
    description: 'Gestiona tu contabilidad en línea con reportes automáticos.',
  },
  {
    id: 'software-3',
    name: 'Aplicación Móvil de Gestión',
    category: 'software',
    price: 499,
    emoji: '📱',
    description: 'Tu negocio al alcance de un toque, en iOS y Android.',
    tag: 'Nuevo',
  },
  {
    id: 'software-4',
    name: 'Sistema de Inventario y Ventas',
    category: 'software',
    price: 249,
    emoji: '🗂️',
    description: 'Control de stock, ventas y reportes en tiempo real.',
  },
]

export const PROJECTS = [
  {
    id: 1,
    title: 'Sistema de Facturación Electrónica',
    category: 'Facturación',
    image: 'images/project1.webp',
    description: 'Comprobantes autorizados, inventarios y reportes fiscales en tiempo real.',
  },
  {
    id: 2,
    title: 'Plataforma Contable Integral',
    category: 'Contabilidad',
    image: 'images/project2.webp',
    description:
      'Libro diario, mayor, balances, conciliaciones bancarias y cálculo de impuestos automatizados.',
  },
  {
    id: 3,
    title: 'Sitio Web Corporativo',
    category: 'Páginas Web',
    image: 'images/project3.webp',
    description: 'Diseño premium, tiendas en línea y posicionamiento en buscadores.',
  },
  {
    id: 4,
    title: 'Aplicación Móvil de Gestión',
    category: 'Apps Móviles',
    image: 'images/project4.webp',
    description: 'Apps Android e iOS con interfaz moderna y experiencia fluida.',
  },
]

export type Plan = {
  id: string
  title: string
  icon: 'receipt' | 'calculator' | 'globe' | 'smartphone'
  tagline: string
  price: number
  priceNote: string
  features: string[]
  message: string
}

// Precios referenciales de lanzamiento para Ecuador (Guayaquil), en USD.
export const PLANS: Plan[] = [
  {
    id: 'facturacion',
    title: 'Facturación electrónica',
    icon: 'receipt',
    tagline: 'Para emitir comprobantes y controlar tus ventas sin trabajo manual.',
    price: 99,
    priceNote: 'implementación',
    features: [
      'Instalación y configuración',
      'Comprobantes autorizados',
      'Inventario y bodegas',
      'Reportes de ventas y fiscales',
      'Soporte técnico',
    ],
    message:
      'Hola, NovaSystec. Me interesa el plan de Facturación electrónica. ¿Me pueden enviar una cotización?',
  },
  {
    id: 'contabilidad',
    title: 'Contabilidad digital',
    icon: 'calculator',
    tagline: 'Para ordenar tus finanzas y cerrar el mes con información clara.',
    price: 149,
    priceNote: 'implementación',
    features: [
      'Libro diario y mayor',
      'Conciliaciones bancarias',
      'Balances automatizados',
      'Cálculo de impuestos',
      'Reportes financieros',
    ],
    message:
      'Hola, NovaSystec. Me interesa el plan de Contabilidad digital. ¿Me pueden enviar una cotización?',
  },
  {
    id: 'web',
    title: 'Página web profesional',
    icon: 'globe',
    tagline: 'Para que tus clientes te encuentren y te contacten fácilmente.',
    price: 199,
    priceNote: 'pago único',
    features: [
      'Diseño web a medida',
      'Adaptada a celulares y PC',
      'SEO y buen rendimiento',
      'Catálogo o tienda en línea',
      'Botón directo a WhatsApp',
    ],
    message:
      'Hola, NovaSystec. Me interesa el plan de Página web profesional. ¿Me pueden enviar una cotización?',
  },
  {
    id: 'movil',
    title: 'App o sistema a medida',
    icon: 'smartphone',
    tagline: 'Para digitalizar procesos específicos de tu operación.',
    price: 499,
    priceNote: 'proyecto',
    features: [
      'Android e iOS',
      'Interfaz clara y fácil de usar',
      'Notificaciones y datos',
      'Inventario y ventas',
      'Acompañamiento y soporte',
    ],
    message:
      'Hola, NovaSystec. Me interesa el plan de App o sistema a medida. ¿Me pueden enviar una cotización?',
  },
]

export type FaqItem = {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Atienden en todo Ecuador?',
    answer:
      'Sí. Damos soporte remoto a nivel nacional y atención presencial coordinada según la ubicación. Nuestra base está en Ecuador y atendemos negocios de distintas ciudades.',
  },
  {
    question: '¿Qué incluye la instalación de un sistema?',
    answer:
      'Incluye la configuración del sistema, la puesta en marcha en tu negocio y el acompañamiento durante la implementación. El alcance exacto se define en la cotización.',
  },
  {
    question: '¿El sistema de facturación incluye soporte?',
    answer:
      'Sí. Ofrecemos soporte técnico remoto y presencial, además de acompañamiento durante la implementación y después de la entrega.',
  },
  {
    question: '¿Puedo contratar solo una página web o una app?',
    answer:
      'Sí. Cada servicio se puede contratar por separado o combinar con facturación y contabilidad según lo que necesite tu negocio.',
  },
  {
    question: '¿Cómo se calcula el precio?',
    answer:
      'Publicamos precios referenciales de lanzamiento en USD, sin IVA. El valor final se calcula según el alcance: módulos, usuarios, integraciones y tiempo de implementación. Escríbenos por WhatsApp y te enviamos una propuesta sin compromiso.',
  },
  {
    question: '¿Cuánto tarda la implementación?',
    answer:
      'Depende del alcance del proyecto. Después de revisar lo que necesitas, te compartimos un tiempo estimado junto con la propuesta.',
  },
  {
    question: '¿Cómo puedo pedir una cotización?',
    answer:
      'Tienes tres opciones: escribirnos por WhatsApp, usar el formulario de contacto de esta página o enviarnos un correo. Te respondemos con los siguientes pasos y una propuesta.',
  },
  {
    question: '¿Los sistemas se adaptan a mi negocio?',
    answer:
      'Sí. Partimos de cómo opera tu negocio para configurar o desarrollar la solución que mejor se ajuste a tu tamaño y necesidades.',
  },
]

export const SERVICES = [
  {
    id: 'facturacion',
    title: 'Sistemas de Facturación',
    description:
      'Software de facturación electrónica completo, con comprobantes autorizados, control de inventario y reportes fiscales en tiempo real.',
    icon: 'receipt',
    features: ['Facturación electrónica', 'Inventarios y bodegas', 'Reportes fiscales'],
  },
  {
    id: 'contabilidad',
    title: 'Sistemas Contables',
    description:
      'Plataformas contables automatizadas: libro diario, mayor, balances, conciliaciones bancarias, impuestos y análisis financiero con precisión de nivel profesional.',
    icon: 'calculator',
    features: ['Libro diario y mayor', 'Conciliaciones bancarias', 'Balances automatizados', 'Cálculo de impuestos'],
  },
  {
    id: 'web',
    title: 'Páginas Web Profesionales',
    description:
      'Sitios web modernos, rápidos y con diseño premium. Posicionamiento en buscadores, tiendas en línea y presencia corporativa.',
    icon: 'globe',
    features: ['Diseño premium', 'Tiendas en línea', 'SEO y rendimiento'],
  },
  {
    id: 'movil',
    title: 'Aplicaciones Móviles',
    description:
      'Apps para Android e iOS nativas o multiplataforma, con interfaces fluidas y experiencia de usuario de alto nivel.',
    icon: 'smartphone',
    features: ['Android e iOS', 'UI/UX profesional', 'Notificaciones y datos'],
  },
]

import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data'
import { useConfig } from '../lib/config'
import ResolvedImage from './ResolvedImage'
import BrandWordmark from './BrandWordmark'

type LegalKind = 'privacidad' | 'terminos'

const privacySections = [
  {
    title: 'Responsable del tratamiento',
    body: [
      'NovaSystec es el responsable de los datos personales que se gestionan a través de este sitio web. Puedes contactarnos por WhatsApp al 0985136117 o por correo electrónico para cualquier consulta relacionada con tu información.',
    ],
  },
  {
    title: 'Datos que recopilamos',
    body: [
      'Datos que nos envías voluntariamente: cuando completas el formulario de contacto o nos escribes por WhatsApp o correo, recibimos tu nombre, el servicio de interés, tu mensaje y los datos de contacto que decidas compartir.',
      'Datos técnicos de uso: registramos visitas, vistas de productos y clics en botones de contacto de forma agregada para conocer el funcionamiento del sitio. No se utilizan para identificarte personalmente.',
      'Almacenamiento local: el navegador guarda preferencias técnicas y la configuración del panel de administración cuando corresponde. La contraseña del panel no se envía a la nube.',
    ],
  },
  {
    title: 'Para qué usamos los datos',
    body: [
      'Usamos la información para responder tus consultas, preparar cotizaciones, coordinar la prestación de nuestros servicios, mantener estadísticas básicas del sitio y mejorar la experiencia de navegación. No vendemos ni alquilamos tus datos personales.',
    ],
  },
  {
    title: 'Almacenamiento y terceros',
    body: [
      'El contenido de la tienda y las estadísticas se almacenan en Firebase Firestore (Google). Si decides contactarnos por WhatsApp, aplican también las políticas de Meta. Las tipografías del sitio se cargan desde Google Fonts y, en producción, podemos usar Google Analytics 4 para métricas agregadas de tráfico y dispositivo. Cada servicio externo tiene sus propias políticas de privacidad.',
    ],
  },
  {
    title: 'Conservación y derechos',
    body: [
      'Conservamos tus datos únicamente durante el tiempo necesario para atender tu consulta o mantener la relación comercial. Puedes solicitar el acceso, la actualización o la eliminación de tus datos escribiéndonos por correo electrónico o WhatsApp a los canales publicados en esta página.',
    ],
  },
  {
    title: 'Cookies y almacenamiento local',
    body: [
      'No utilizamos cookies publicitarias propias. El sitio usa almacenamiento local del navegador para recordar preferencias y la sesión del panel de administración. Algunos servicios de terceros, como Firebase o Google Fonts, pueden procesar datos técnicos según sus propias condiciones.',
    ],
  },
  {
    title: 'Cambios en esta política',
    body: [
      'Podemos actualizar esta política para reflejar cambios en nuestros servicios o en la normativa aplicable. La versión vigente estará siempre publicada en esta página.',
    ],
  },
]

const termsSections = [
  {
    title: 'Servicios ofrecidos',
    body: [
      'NovaSystec presta servicios de implementación y desarrollo de sistemas de facturación electrónica, contabilidad digital, páginas web profesionales, aplicaciones móviles, sistemas de inventario y soporte técnico, principalmente para negocios en Ecuador.',
    ],
  },
  {
    title: 'Cotizaciones y precios',
    body: [
      'Los precios publicados en este sitio son valores referenciales de lanzamiento expresados en dólares de los Estados Unidos (USD). No incluyen el IVA del 15% ni costos de terceros como dominio, hosting, licencias o certificados de firma electrónica, salvo que la cotización indique lo contrario.',
      'El valor final de cada proyecto se determina según el alcance, los módulos, los usuarios y el tiempo de implementación acordados por WhatsApp o correo electrónico.',
    ],
  },
  {
    title: 'Alcance y entregables',
    body: [
      'Cada proyecto se define en una propuesta o cotización aceptada por el cliente. Los cambios o funcionalidades adicionales que no estén incluidos en esa propuesta se cotizan por separado antes de realizarse.',
    ],
  },
  {
    title: 'Plazos, pagos y soporte',
    body: [
      'Los plazos de entrega, la forma de pago y las condiciones de soporte se acuerdan en cada cotización. El soporte técnico incluido depende del plan o servicio contratado y se detalla en la propuesta correspondiente.',
    ],
  },
  {
    title: 'Uso del sitio web',
    body: [
      'El contenido de este sitio es informativo y puede actualizarse sin previo aviso. No está permitido usar el sitio para actividades ilícitas, intentar afectar su funcionamiento ni copiar su contenido sin autorización. Los enlaces a sitios externos se ofrecen como referencia y no implican responsabilidad sobre su contenido.',
    ],
  },
  {
    title: 'Propiedad intelectual',
    body: [
      'La marca NovaSystec, su logotipo, textos, diseños y elementos gráficos de este sitio pertenecen a sus respectivos titulares y no pueden reproducirse sin autorización previa.',
    ],
  },
  {
    title: 'Limitación de responsabilidad',
    body: [
      'Hacemos nuestro mejor esfuerzo para que la información publicada sea precisa y el sitio esté disponible, pero no garantizamos que no existan interrupciones, errores o cambios en servicios de terceros. La información publicada no constituye una oferta contractual hasta que se confirme en una cotización.',
    ],
  },
  {
    title: 'Legislación aplicable',
    body: [
      'Estos términos se rigen por las leyes de la República del Ecuador. Cualquier controversia se procurará resolver de manera directa y de buena fe entre las partes.',
    ],
  },
]

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { config } = useConfig()
  const isPrivacy = kind === 'privacidad'
  const sections = isPrivacy ? privacySections : termsSections
  const Icon = isPrivacy ? ShieldCheck : FileText

  return (
    <div className="min-h-screen bg-grid">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3">
            <ResolvedImage
              src={config.logoImage || PROFILE.logo}
              alt={`Logo de ${config.brandName}`}
              width={44}
              height={44}
              className="h-11 w-11 rounded-2xl object-cover ring-1 ring-aqua-400/25"
            />
            <BrandWordmark
              name={config.brandName}
              className="font-display text-lg font-bold tracking-tight"
            />
          </a>
          <a
            href="#inicio"
            className="pressable inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-aqua-400/50 hover:text-white"
          >
            <ArrowLeft size={15} />
            Volver a la web
          </a>
        </div>

        <main className="mt-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-500/10 text-aqua-400">
            <Icon size={24} />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {isPrivacy ? 'Política de privacidad' : 'Términos y condiciones'}
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Última actualización: diciembre de 2026 · {config.brandName}
          </p>

          <div className="mt-8 space-y-6">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-2xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur"
              >
                <h2 className="font-display text-lg font-semibold text-white">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-400">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-aqua-500/20 bg-aqua-500/[0.05] p-6 text-sm text-zinc-300">
            <p className="font-semibold text-white">¿Tienes preguntas?</p>
            <p className="mt-1.5">
              Escríbenos por WhatsApp al{' '}
              <a
                href={PROFILE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-aqua-300 hover:text-aqua-200"
              >
                {PROFILE.whatsapp}
              </a>{' '}
              o al correo{' '}
              <a
                href={`mailto:${config.email}`}
                className="font-medium text-aqua-300 hover:text-aqua-200"
              >
                {config.email}
              </a>
              .
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}

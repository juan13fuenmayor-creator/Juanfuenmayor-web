import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  MessageCircle,
  ShieldCheck,
  PiggyBank,
  GraduationCap,
  Calendar,
  Dumbbell,
  Briefcase,
  Clock,
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

// Server function: runs only on the server (Vercel), never ships the Brevo
// API key to the browser. Adds/updates the contact in Brevo and sends Juan
// a quick heads-up email. Both Brevo calls are best-effort — a hiccup on the
// notification email should never block the visitor's signup from counting.
const subscribeLead = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    const { name, email } = (data ?? {}) as { name?: string; email?: string }
    const cleanEmail = (email ?? '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Correo inválido')
    }
    return { name: (name ?? '').trim().slice(0, 100), email: cleanEmail }
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.BREVO_API_KEY
    if (!apiKey) throw new Error('Falta configurar BREVO_API_KEY en Vercel')
    const listId = process.env.BREVO_LIST_ID
    const notifyEmail = process.env.NOTIFY_EMAIL || 'juan13fuenmayor@gmail.com'

    const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        email: data.email,
        attributes: data.name ? { FIRSTNAME: data.name } : undefined,
        listIds: listId ? [Number(listId)] : undefined,
        updateEnabled: true,
      }),
    })
    if (!contactRes.ok) {
      console.error('Brevo contact error', contactRes.status, await contactRes.text())
      throw new Error('No se pudo registrar el contacto')
    }

    try {
      await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': apiKey,
          'content-type': 'application/json',
          accept: 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Web Juan Fuenmayor', email: 'juan13fuenmayor@gmail.com' },
          to: [{ email: notifyEmail }],
          subject: 'Nuevo registro en juanfuenmayor.com',
          htmlContent: `<p>Nuevo contacto desde la página web:</p><p><strong>Nombre:</strong> ${
            data.name || '(sin nombre)'
          }<br/><strong>Correo:</strong> ${data.email}</p>`,
        }),
      })
    } catch (err) {
      console.error('Brevo notify error', err)
    }

    return { ok: true as const }
  })

const WHATSAPP_URL =
  'https://wa.me/17867247937?text=Quiero%20mi%20asesor%C3%ADa%20sin%20ning%C3%BAn%20costo'
const CALENDLY_URL = 'https://calendly.com/juan13fuenmayor/1hour'
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@juanfuenmayor'
const YOUTUBE_UPLOADS_EMBED =
  'https://www.youtube.com/embed/videoseries?list=UU3vtnMuOegobHB7FsRt1TPg'
const INSTAGRAM_URL = 'https://instagram.com/juanfuenmayor13'
const TIKTOK_URL = 'https://www.tiktok.com/@juanfuenmayor13'
const FACEBOOK_URL = 'https://facebook.com/256715287520182'
const LINKEDIN_URL = 'https://www.linkedin.com/in/juan-fuenmayor-455b3713b'
const ELITEXPRO_URL = 'https://www.elitexpro.com'
const IMG_PORTRAIT =
  'https://assets.macaly-user-data.dev/cr0nu8qrnga7m5w5suxn20hi/y48z4bxlpjkuolomo9rr9h8e/37ah32vmb7t6tSxer82PE/juan-podcast-flaYWf18.png'
const IMG_BRAND =
  'https://assets.macaly-user-data.dev/cr0nu8qrnga7m5w5suxn20hi/y48z4bxlpjkuolomo9rr9h8e/vt_nJcFRaZFKUSJGc3Q00/juan-brand-aZT98wT0.png'
const IMG_DISCIPLINA =
  'https://assets.macaly-user-data.dev/cr0nu8qrnga7m5w5suxn20hi/y48z4bxlpjkuolomo9rr9h8e/71-7u4RhZYLKsJH0BRZsn/juan-disciplina-G8SAo4fA.png'

const NAV_LINKS = [
  { href: '#quien-soy', label: 'Quién soy' },
  { href: '#servicios', label: 'Qué hago' },
  { href: '#atletas', label: 'EliteX · Atletas' }, { href: '#contenido', label: 'Contenido' },
  { href: '#preguntas-frecuentes', label: 'Preguntas frecuentes' },
  { href: '#contacto', label: 'Contacto' },
]

const SOCIAL_LINKS = [
  { href: INSTAGRAM_URL, label: 'Instagram', Icon: Instagram },
  { href: TIKTOK_URL, label: 'TikTok', Icon: TikTokIcon },
  { href: YOUTUBE_CHANNEL_URL, label: 'YouTube', Icon: Youtube },
  { href: LINKEDIN_URL, label: 'LinkedIn', Icon: Linkedin },
  { href: FACEBOOK_URL, label: 'Facebook', Icon: Facebook },
]

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82c-.9-.62-1.53-1.6-1.72-2.72h-2.78v13.1c0 1.36-1.1 2.46-2.46 2.46a2.46 2.46 0 0 1 0-4.92c.24 0 .48.03.7.1V10.9a5.24 5.24 0 0 0-.7-.05 5.26 5.26 0 1 0 5.26 5.26V9.03a7.6 7.6 0 0 0 4.4 1.4V7.66a4.85 4.85 0 0 1-2.7-1.84z" />
    </svg>
  )
}

function SocialRow({ size = 'default' }: { size?: 'default' | 'lg' }) {
  const dim = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  const iconDim = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'
  return (
    <div className="flex items-center gap-3">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={`${dim} inline-flex items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground`}
        >
          <Icon className={iconDim} />
        </a>
      ))}
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <QuienSoy />
      <Servicios />
      <Atletas />      <Contenido />
      <Quote />
      <PreguntasFrecuentes />
      <Contacto />
      <SiteFooter />
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-serif text-lg font-semibold tracking-tight">
          Juan Fuenmayor
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </Button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[0.95fr_1.05fr] md:py-20">
        <div className="overflow-hidden rounded-lg border border-primary-foreground/15 shadow-2xl">
          <img
            src={IMG_BRAND}
            alt="Juan Fuenmayor en su estudio Finanza con Propósito, junto a su camiseta de la Selección de Venezuela"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
            Juan Fuenmayor · Finanza con Propósito
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-semibold sm:text-5xl md:text-6xl">
            De la cancha
            <br />
            al liderazgo.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Exjugador de la Selección Nacional de Venezuela, contador público, y hoy
            Vicepresidente Regional en Primerica. Uso la misma disciplina que aprendí
            en 26 años de carrera profesional — 11 de ellos vistiendo la Vinotinto —
            para ayudar a familias a proteger su futuro financiero, sin letra pequeña.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-gold text-primary hover:bg-gold/90"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Escríbeme por WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer">
                <Calendar className="h-4 w-4" />
                Agenda una asesoría sin ningún costo
              </a>
            </Button>
          </div>
          <div className="mt-10">
            <SocialRow />
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-8 sm:grid-cols-4">
          <StatCard value="26" label="años de carrera profesional" />
          <StatCard value="11" label="años en la Selección de Venezuela" />
          <StatCard value="Houston" label="y Katy, Texas" accent />
          <StatCard value="15 min" label="asesoría inicial, sin ningún costo" />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  value,
  label,
  accent = false,
}: {
  value: string
  label: string
  accent?: boolean
}) {
  return (
    <div
      className={`rounded-lg border p-5 ${
        accent
          ? 'border-gold/40 bg-gold/10'
          : 'border-primary-foreground/15 bg-primary-foreground/5'
      }`}
    >
      <p className={`font-serif text-3xl font-semibold ${accent ? 'text-gold' : 'text-primary-foreground'}`}>
        {value}
      </p>
      <p className="mt-1 text-sm text-primary-foreground/70">{label}</p>
    </div>
  )
}

function QuienSoy() {
  return (
    <section id="quien-soy" className="mx-auto max-w-6xl px-6 py-20">
      <SectionKicker>Quién soy</SectionKicker>
      <div className="mt-6 grid items-start gap-10 md:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <p className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
            La carrera deportiva no dura para siempre — pero las responsabilidades
            sí. Eso puede ser tu mayor ventaja, o tu mayor riesgo, según la
            estructura que construyas.
          </p>
          <p>
            Soy exjugador de la Selección Nacional de Venezuela — 11 años vistiendo
            la Vinotinto, dentro de una carrera profesional de 26 años en Europa
            y Estados Unidos. Soy contador público, y hoy Vicepresidente Regional
            en Primerica bajo{' '}
            <span className="text-foreground">Finanza con Propósito</span>.
          </p>
          <p>
            Aquí comparto lo que aprendí en la cancha y cómo lo aplico hoy para
            ayudar a familias a proteger su futuro financiero: protección de
            ingresos, manejo de deudas y educación financiera real, sin letra
            pequeña.
          </p>
          <p>
            Si quieres una asesoría financiera sin ningún costo y sin
            compromiso, escríbeme por WhatsApp.
          </p>
        </div>
        <figure className="overflow-hidden rounded-lg border border-border">
          <img
            src={IMG_PORTRAIT}
            alt="Juan Fuenmayor en su estudio de podcast, con un cartel que dice: disciplina, propósito, fe y acción crean legado"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
          <figcaption className="border-t border-border bg-card px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Disciplina, propósito, fe y acción crean legado.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      {children}
    </p>
  )
}

const SERVICIOS = [
  {
    Icon: ShieldCheck,
    title: 'Protección de ingresos',
    body: 'Qué pasa con tu familia si tú faltas mañana — un plan real, no un producto.',
  },
  {
    Icon: PiggyBank,
    title: 'Deudas cubiertas',
    body: 'Cuánto de lo que pagas hoy es solo interés, y cómo cambiar esa ecuación.',
  },
  {
    Icon: GraduationCap,
    title: 'Educación financiera',
    body: 'Que puedas explicar tu plan completo en un minuto — sin letra pequeña.',
  },
]

function Servicios() {
  return (
    <section id="servicios" className="border-y border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionKicker>Qué hago por las familias</SectionKicker>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl font-semibold sm:text-4xl">
          ¿Qué significa proteger a una familia?
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          No es solo un seguro. Es un plan real, con tres piezas que casi nadie
          conecta.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {SERVICIOS.map(({ Icon, title, body }) => (
            <div
              key={title}
              className="rounded-lg border border-border bg-background p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs leading-relaxed text-muted-foreground">
          Este contenido tiene fines educativos e informativos generales y no
          constituye asesoría de inversión personalizada ni una oferta o
          recomendación de ningún producto específico.
        </p>
      </div>
    </section>
  )
}

function Contenido() {
  return (
    <section id="contenido" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionKicker>Contenido</SectionKicker>
          <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
            Últimos videos
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Se actualiza solo cada vez que sale un video nuevo en el canal.
            Sígueme también en el resto de las redes.
          </p>
        </div>
        <SocialRow size="lg" />
      </div>
      <div className="mt-10 overflow-hidden rounded-lg border border-border bg-black">
        <div className="aspect-video w-full">
          <iframe
            className="h-full w-full"
            src={YOUTUBE_UPLOADS_EMBED}
            title="Últimos videos de Juan Fuenmayor en YouTube"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section aria-label="Lo que hoy disfrutamos se construyó en silencio" className="border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[0.45fr_0.55fr]">
        <img
          src={IMG_DISCIPLINA}
          alt="Póster con la frase: lo que hoy disfrutamos se construyó en silencio, sobre una foto de Juan entrenando en la playa"
          className="mx-auto w-full max-w-xs rounded-lg border border-border shadow-lg md:max-w-sm"
          loading="lazy"
        />
        <div>
          <SectionKicker>Mentalidad</SectionKicker>
          <p className="mt-4 font-serif text-3xl leading-snug font-semibold sm:text-4xl">
            Lo que hoy <span className="text-gold">disfrutamos</span> se construyó
            en silencio.
          </p>
          <div className="mt-8 space-y-6">
            <QuotePoint icon="athlete">
              Detrás de cada <span className="font-semibold text-foreground">atleta profesional</span> hay
              años de trabajo invisible.
            </QuotePoint>
            <QuotePoint icon="briefcase">
              <span className="font-semibold text-foreground">En los negocios</span> pasa lo mismo.
            </QuotePoint>
            <QuotePoint icon="clock">
              La gente pierde la motivación cuando en{' '}
              <span className="font-semibold text-gold">2 meses</span> no ve resultados.
            </QuotePoint>
          </div>
        </div>
      </div>
    </section>
  )
}

function QuotePoint({
  icon,
  children,
}: {
  icon: 'athlete' | 'briefcase' | 'clock'
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-4 border-l-2 border-gold/40 pl-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
        {icon === 'athlete' ? (
          <Dumbbell className="h-5 w-5" />
        ) : icon === 'briefcase' ? (
          <Briefcase className="h-5 w-5" />
        ) : (
          <Clock className="h-5 w-5" />
        )}
      </div>
      <p className="pt-1.5 leading-relaxed text-muted-foreground">{children}</p>
    </div>
  )
}

function PreguntasFrecuentes() { const preguntas = [ { pregunta: "¿Ofreces asesoría financiera en Houston y Katy?", respuesta: "Sí. Acompaño a familias en Houston y Katy, Texas, con asesorías 1:1 para organizar sus finanzas, proteger a su familia y planificar su retiro e inversiones según sus metas." }, { pregunta: "¿La llamada inicial tiene algún costo?", respuesta: "No. La llamada inicial es sin ningún costo y sin compromiso: conversamos sobre tu situación, tus metas y los próximos pasos que podrían tener sentido para ti." }, { pregunta: "¿Qué es un seguro de vida a término?", respuesta: "Es una cobertura de seguro de vida por un período determinado. En la asesoría revisamos si encaja con tu familia, y el monto y el plazo adecuados según tu presupuesto y tus responsabilidades." }, { pregunta: "¿Cómo empiezo un plan de retiro?", respuesta: "Empezamos revisando tu situación actual, tu edad, tus metas y tu horizonte de tiempo. Con eso armamos un plan paso a paso y lo ajustamos a medida que cambia tu vida." }, { pregunta: "¿También me puedes orientar sobre inversiones?", respuesta: "Sí, te oriento de forma educativa sobre opciones de inversión y cómo se relacionan con tus metas y tu tolerancia al riesgo, sin promesas de resultados." }, { pregunta: "¿Tengo que comprometerme a contratar algo?", respuesta: "No. La asesoría inicial es sin ningún costo y no te obliga a contratar ningún producto. Tú decides si quieres avanzar y con qué." }, { pregunta: "¿Cómo trabajas la nutrición para atletas?", respuesta: "Como parte de un plan integral del deportista: hábitos de alimentación y disciplina diaria acordes con su rutina, junto a su agencia, sus finanzas y su vida después del deporte. Es orientación general, sin promesas de resultados deportivos ni de salud, y no sustituye la orientación de profesionales de la salud. Puedes conocer más en EliteX Pro (elitexpro.com) o escribirme por WhatsApp." }, { pregunta: "¿Qué hace tu agencia para el futbolista o deportista?", respuesta: "Acompaño al futbolista y al deportista a ordenar decisiones de su carrera y su representación, y a conectarlas con su nutrición, sus finanzas y su vida después del deporte, en conjunto con EliteX Pro, la entrada a la agencia en elitexpro.com. Empezamos con una asesoría sin ningún costo y sin compromiso, sin promesas de resultados deportivos ni de ingresos." } ]; return ( <section id="preguntas-frecuentes" className="mx-auto max-w-6xl px-6 py-20"> <SectionKicker>Preguntas frecuentes</SectionKicker> <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">Preguntas frecuentes</h2> <div className="mt-10 grid gap-6 md:grid-cols-2"> {preguntas.map((item) => ( <article key={item.pregunta} className="rounded-lg border border-border bg-card p-6"> <h3 className="font-serif text-xl font-semibold">{item.pregunta}</h3> <p className="mt-3 text-muted-foreground">{item.respuesta}</p> </article> ))} </div> </section> ) } function NewsletterForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      await subscribeLead({ data: { name, email } })
      setStatus('success')
      setName('')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-gold/40 bg-gold/10 p-6 text-sm text-foreground">
        ¡Gracias{name ? `, ${name}` : ''}! Ya quedaste registrado — pronto vas a
        recibir contenido de valor directo a tu correo.
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-border bg-card p-6"
    >
      <h3 className="font-serif text-xl font-semibold">
        Recibe contenido de valor
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Déjame tu nombre y correo para enviarte contenido sobre protección
        financiera y disciplina — sin spam.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <input
          type="email"
          required
          placeholder="Tu correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
        <Button
          type="submit"
          disabled={status === 'loading'}
          className="bg-gold text-primary hover:bg-gold/90"
        >
          {status === 'loading' ? 'Enviando…' : 'Suscribirme'}
        </Button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-sm text-destructive">
          Hubo un problema al registrarte. Intenta de nuevo o escríbeme por
          WhatsApp.
        </p>
      )}
    </form>
  )
}

function Contacto() {
  useEffect(() => {
    if (document.getElementById('calendly-widget-script')) return
    const script = document.createElement('script')
    script.id = 'calendly-widget-script'
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-20">
      <SectionKicker>Contacto</SectionKicker>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-xl font-serif text-3xl font-semibold sm:text-4xl">
          ¿Hablamos de cómo se ve esto para tu familia?
        </h2>
        <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" />
            Escríbeme por WhatsApp
          </a>
        </Button>
      </div>
      <p className="mt-3 max-w-xl text-muted-foreground">
        15 minutos, sin ningún costo y sin compromiso. O agenda directo aquí abajo:
      </p>
      <div className="mt-8">
        <NewsletterForm />
      </div>
      <div className="mt-8 overflow-hidden rounded-lg border border-border">
        <div
          className="calendly-inline-widget"
          data-url={CALENDLY_URL}
          style={{ minWidth: '320px', height: '700px' }}
        />
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg font-semibold">Juan Fuenmayor</p>
            <p className="text-sm text-muted-foreground">
              Vicepresidente Regional · Finanza con Propósito
            </p>
          </div>
          <SocialRow />
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Este sitio tiene fines educativos e informativos generales y no
          constituye asesoría de inversión personalizada ni una oferta o
          recomendación de ningún producto específico.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Juan Fuenmayor. Todos los derechos reservados. <a href={ELITEXPRO_URL} target="_blank" rel="noreferrer" className="underline">EliteX Pro</a> · <a href="https://www.juanfuenmayor.com" className="underline">Finanza con Propósito</a>
        </p>
      </div>
    </footer>
  )
}

const ATLETAS = [
  {
    Icon: Briefcase,
    title: 'Agencia y representación del deportista',
    body: 'EliteX Pro es la entrada a la agencia: acompañamiento para ordenar decisiones de carrera, representación y próximos pasos del futbolista y del deportista, con criterio y sin letra pequeña.',
  },
  {
    Icon: Dumbbell,
    title: 'Nutrición para atletas',
    body: 'Hábitos de alimentación y disciplina diaria pensados para la rutina del atleta, como parte de un plan integral y sin promesas de resultados.',
  },
  {
    Icon: PiggyBank,
    title: 'Finanzas del deportista',
    body: 'Organizar ingresos, deudas y protección familiar durante la carrera, empezando con una asesoría sin ningún costo y sin compromiso.',
  },
  {
    Icon: GraduationCap,
    title: 'Vida después del deporte',
    body: 'Preparar desde hoy la transición fuera de la cancha: formación, metas y una estructura financiera para la siguiente etapa.',
  },
]

function Atletas() {
  return (
    <section id="atletas" className="border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
          Nutrición y agencia para atletas · EliteX Pro
        </p>
        <h2 className="mt-4 max-w-3xl font-serif text-3xl font-semibold sm:text-4xl">
          Agencia, nutrición y finanzas: un solo sistema para el deportista.
        </h2>
        <p className="mt-4 max-w-2xl text-primary-foreground/80">
          Soy Juan Fuenmayor y, junto a EliteX Pro, conecto la agencia y
          representación del deportista con la nutrición para atletas, las
          finanzas y la vida después del deporte. Todo en conjunto, dentro y
          fuera de la cancha.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ATLETAS.map(({ Icon, title, body }) => (
            <article
              key={title}
              className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                {body}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button
            asChild
            size="lg"
            className="bg-gold text-primary hover:bg-gold/90"
          >
            <a href={ELITEXPRO_URL} target="_blank" rel="noreferrer">
              <Briefcase className="h-4 w-4" />
              Entrar a la agencia en EliteX Pro
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Asesoría sin ningún costo por WhatsApp
            </a>
          </Button>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-primary-foreground/60">
          Contenido educativo e informativo general. No promete resultados
          deportivos, de salud ni de ingresos, y no sustituye la orientación
          de profesionales de la salud.
        </p>
      </div>
    </section>
  )
}

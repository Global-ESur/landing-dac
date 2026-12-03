"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Shield, Users, AlertTriangle, Clock, ChevronRight } from "lucide-react"
import Image from "next/image"

const translations = {
  es: {
    nav: {
      benefits: "Beneficios",
      about: "Sobre IP.Arte",
      terms: "Términos y Condiciones", // Added Tarifas to navigation
      faq: "Preguntas Frecuentes",
      contact: "Contacto",
    },
    hero: {
      badge: "Empresa autorizada por DAC",
      title: "Hacé uso legal de tus pantallas y dale vida a tu negocio", // Updated hero title
      subtitle:
        "Obtené una licencia para el uso de obras audiovisuales y asegurate que los autores sean recompensados.", // Updated hero subtitle
      cta: "Tu licencia en OneClick",
      authorized: "Empresa autorizada por DAC (Directores Argentinos Cinematográficos)",
    },
    benefits: {
      title: "Beneficios", // Changed from "Cómo funciona" to match navbar
      subtitle: "La forma más simple de cumplir con la ley y apoyar a los creadores",
      card1: {
        title: "Uso legítimo de obras protegidas",
        description: "Obtené las garantías legales necesarias para el uso de obras protegidas, cumpliendo con la normativa vigente en materia de propiedad intelectual en Argentina.",
      },
      card2: {
        title: "Apoyá a los creadores argentinos y extranjeros", // Added "y extranjeros"
        description: "Cada licencia asegura que los directores reciban la compensación justa por su trabajo.",
        linkText: "Ver acuerdos internacionales",
        repertoireButton: "REPERTORIO AUDIOVISUAL ONLINE",
      },
      card3: {
        title: "Evitá sanciones por uso indebido",
        description: "El incumplimiento en el pago de los aranceles correspondientes no solo genera deudas por el uso de la obra, sino que incrementa significativamente los montos a abonar al incluirse honorarios profesionales, costas y costos judiciales.",
      },
      card4: {
        title: "Obtené tu licencia online en minutos",
        description: "Proceso 100% digital, rápido y sin complicaciones. Todo desde tu computadora.",
      },
    },
    about: {
      title: "Sobre IP.Arte",
      description:
        "IP.Arte simplifica el cumplimiento de derechos de autor en comercios y empresas. Como entidad autorizada por DAC (Directores Argentinos Cinematográficos), gestionamos y recaudamos regalías para directores audiovisuales argentinos y extranjeros a través de convenios internacionales.", // Added "y extranjeros a través de convenios internacionales"
      description2:
        "Nuestro objetivo es que el contenido audiovisual sea un aliado de los comercios para mejorar la experiencia de sus clientes, garantizando que los autores sean justamente recompensados.",
    },
    terms: {
      title: "Términos y Condiciones", // Added terms section translations
    },
    rates: {
      // Added Tarifas section translations
      title: "Tarifas",
      header1: "Tipo de uso",
      header2: "Cálculo de tarifa",
      row1: {
        type: "Proyección pública (cines, salas, eventos)",
        rate: "2% de la taquilla o valor equivalente si es gratuita.",
      },
      row2: {
        type: "Televisión abierta",
        rate: "2% de los ingresos brutos mensuales (incluye publicidad).",
      },
      row3: {
        type: "TV por cable, satélite o codificada",
        rate: "2% de los ingresos brutos por suscripciones y publicidad.",
      },
      row4: {
        type: "Eventos o espacios con público",
        rate: "2% del total de entradas o valor equivalente.",
      },
      row5: {
        type: "Establecimientos de alojamiento y hospedaje",
        rate: "30 cafés/mes por cada televisor o pantalla en espacios comunes.",
      },
      row6: {
        type: "Centros de salud (hospitales, clínicas, residencias)",
        rate: "30 cafés/mes por cada televisor o pantalla en espacios comunes.",
      },
      row7: {
        type: "Transporte de pasajeros",
        rate: "0,10% del valor de cada pasaje. Mínimo: 2 pasajes por unidad/mes.",
      },
      row8: {
        type: "Bares, restaurantes y locales gastronómicos",
        rate: "15 cafés/mes por televisor. 20 cafés/mes por pantalla o proyector.",
      },
      discountText: "Obtené descuentos exclusivos",
      discountButton: "licenciándote en OneClick",
    },
    faq: {
      title: "Preguntas Frecuentes",
      q1: {
        question: "¿Qué es una obra audiovisual?",
        answer:
          "Es toda creación expresada mediante una serie de imágenes asociadas (con o sin sonido incorporado) que transmite una sensación de movimiento, independientemente del soporte utilizado y del medio por el cual se comunique. Incluye películas, series, documentales, videoclips, cortometrajes y hasta piezas publicitarias. Hoy el término abarca todo tipo de formatos y plataformas, más allá del cine tradicional.",
      },
      q2: {
        question: "¿Por qué tengo que pagar una licencia para el uso de obras audiovisuales?",
        answer:
          "Porque al proyectar, exhibir o reproducir obras audiovisuales estás utilizando contenido protegido por derechos de autor. La licencia garantiza una retribución justa a los directores representados por DAC.",
      },
      q3: {
        question: "¿Qué pasa si no tengo una licencia para el uso de obras audiovisuales?",
        answer:
          "Usar obras sin licencia puede implicar infracciones a la Ley de Propiedad Intelectual y derivar en reclamos judiciales por parte de DAC y/u otros titulares de derechos de autor.",
      },
      q4: {
        question: "¿Cómo puedo pagar la licencia?",
        answer:
          "Al licenciarte en OneClick encontrarás las opciones de pago.",
      },
      q5: {
        question: "¿Con la licencia de DAC estoy totalmente cubierto para el uso de mis pantallas?",
        answer:
          "Sí, siempre que las obras correspondan al repertorio administrado por DAC y los usos estén dentro del alcance de la licencia contratada.",
      },
      q6: {
        question: "¿Qué duración tiene mi licencia?",
        answer:
          "Al licenciarte en OneClick podés elegir una licencia trimestral, semestral o anual, según las necesidades de tu negocio.",
      },
      q7: {
        question: "¿Qué hacen con el dinero recaudado?",
        answer:
          "DAC distribuye los fondos recaudados entre sus directores representados, tanto argentinos como extranjeros. Esta gestión se realiza en cumplimiento de los convenios de reciprocidad suscriptos con sociedades de gestión de todo el mundo, garantizando que cada autor perciba la compensación correspondiente por el uso de su obra.",
      },
    },
    cta: {
      title: "Tu licencia en OneClick",
      subtitle: "Fácil, rápida y 100% legal",
      button: "Solicitar Licencia",
    },
    footer: {
      contact: "Contacto",
      legal: `© ${new Date().getFullYear()} IP.Arte. Todos los derechos reservados.`,
      authorized: "Empresa autorizada por",
    },
  },
  en: {
    nav: {
      benefits: "Benefits",
      about: "About IP.Arte",
      terms: "Terms and Conditions", // Added Rates to navigation
      faq: "FAQ",
      contact: "Contact",
    },
    hero: {
      badge: "Authorized by DAC",
      title: "Make legal use of your screens and bring your business to life", // Updated hero title translation
      subtitle: "Get a license for the use of audiovisual works and ensure that authors are rewarded.", // Updated hero subtitle translation
      cta: "Get Your License in OneClick",
      authorized: "Company authorized by DAC (Argentine Film Directors)",
    },
    benefits: {
      title: "Benefits", // Changed from "How it works" to match navbar
      subtitle: "The simplest way to comply with the law and support creators",
      card1: {
        title: "Legitimate use of protected works",
        description: "Obtain the necessary legal guarantees for the use of protected works, complying with current intellectual property regulations in Argentina.",
      },
      card2: {
        title: "Support Argentine and foreign creators", // Added "and foreign"
        description: "Each license ensures directors receive fair compensation for their work.",
        linkText: "See international agreements",
        repertoireButton: "AUDIOVISUAL REPERTOIRE ONLINE",
      },
      card3: {
        title: "Avoid penalties for improper use",
        description: "Failure to pay the corresponding fees not only generates debts for the use of the work, but also significantly increases the amounts to be paid by including professional fees, costs, and court expenses.",
      },
      card4: {
        title: "Get your license online in minutes",
        description: "100% digital process, fast and hassle-free. Everything from your computer.",
      },
    },
    about: {
      title: "About IP.Arte",
      description:
        "IP.Arte simplifies copyright compliance for businesses and companies. As an entity authorized by DAC (Argentine Film Directors), we manage and collect royalties for Argentine and foreign audiovisual directors through international agreements.", // Added "and foreign audiovisual directors through international agreements"
      description2:
        "Our goal is for audiovisual content to be an ally for businesses to improve their customers' experience, ensuring that authors are fairly compensated.",
    },
    terms: {
      title: "Terms and Conditions", // Added terms section translations
    },
    rates: {
      // Added Rates section translations
      title: "Rates",
      header1: "Type of use",
      header2: "Rate calculation",
      row1: {
        type: "Public screening (cinemas, halls, events)",
        rate: "2% of box office or equivalent value if free.",
      },
      row2: {
        type: "Open television",
        rate: "2% of monthly gross income (includes advertising).",
      },
      row3: {
        type: "Cable, satellite or encoded TV",
        rate: "2% of gross income from subscriptions and advertising.",
      },
      row4: {
        type: "Events or spaces with public",
        rate: "2% of total tickets or equivalent value.",
      },
      row5: {
        type: "Accommodation and lodging establishments",
        rate: "30 cafés/month per TV or screen in common areas.",
      },
      row6: {
        type: "Health centers (hospitals, clinics, residences)",
        rate: "30 cafés/month per TV or screen in common areas.",
      },
      row7: {
        type: "Passenger transport",
        rate: "0.10% of each ticket value. Minimum: 2 tickets per unit/month.",
      },
      row8: {
        type: "Bars, restaurants and gastronomic venues",
        rate: "15 cafés/month per TV. 20 cafés/month per screen or projector.",
      },
      discountText: "Get exclusive discounts",
      discountButton: "by licensing with OneClick",
    },
    faq: {
      title: "Frequently Asked Questions",
      q1: {
        question: "What is an audiovisual work?",
        answer:
          "It is any creation expressed through a series of associated images (with or without incorporated sound) that conveys a sense of movement, regardless of the medium used and the means by which it is communicated. It includes films, series, documentaries, music videos, short films, and even advertising pieces. Today the term encompasses all types of formats and platforms, beyond traditional cinema.",
      },
      q2: {
        question: "Why do I have to pay a license for the use of audiovisual works?",
        answer:
          "Because when you project, exhibit, or reproduce audiovisual works, you are using content protected by copyright. The license guarantees fair compensation to the directors represented by DAC.",
      },
      q3: {
        question: "What happens if I don't have a license for the use of audiovisual works?",
        answer:
          "Using works without a license may involve violations of Intellectual Property Law and lead to legal claims by DAC and/or other copyright holders.",
      },
      q4: {
        question: "How can I pay for the license?",
        answer:
          "By licensing with OneClick, you will find the payment options.",
      },
      q5: {
        question: "With the DAC license, am I fully covered for the use of my screens?",
        answer:
          "Yes, as long as the works belong to the repertoire managed by DAC and the uses are within the scope of the contracted license.",
      },
      q6: {
        question: "How long does my license last?",
        answer:
          "By licensing with OneClick, you can choose a quarterly, semi-annual, or annual license, according to your business needs.",
      },
      q7: {
        question: "What do you do with the money collected?",
        answer:
          "DAC distributes the collected funds among its represented directors, both Argentine and foreign. This management is carried out in compliance with reciprocity agreements signed with management societies worldwide, ensuring that each author receives the corresponding compensation for the use of their work.",
      },
    },
    cta: {
      title: "Your License in OneClick",
      subtitle: "Easy, fast and 100% legal",
      button: "Request License",
    },
    footer: {
      contact: "Contact",
      legal: `© ${new Date().getFullYear()} IP.Arte. All rights reserved.`,
      authorized: "Company authorized by",
    },
  },
  pt: {
    nav: {
      benefits: "Benefícios",
      about: "Sobre IP.Arte",
      terms: "Termos e Condições", // Added Tarifas to navigation
      faq: "Perguntas Frequentes",
      contact: "Contato",
    },
    hero: {
      badge: "Empresa autorizada pela DAC",
      title: "Faça uso legal de suas telas e dê vida ao seu negócio", // Updated hero title translation
      subtitle: "Obtenha uma licença para o uso de obras audiovisuais e garanta que os autores sejam recompensados.", // Updated hero subtitle translation
      cta: "Sua licença em OneClick",
      authorized: "Empresa autorizada pela DAC (Diretores Argentinos Cinematográficos)",
    },
    benefits: {
      title: "Benefícios", // Changed from "Como funciona" to match navbar
      subtitle: "A forma mais simples de cumprir a lei e apoiar os criadores",
      card1: {
        title: "Uso legítimo de obras protegidas",
        description: "Obtenha as garantias legais necessárias para o uso de obras protegidas, cumprindo a regulamentação vigente em matéria de propriedade intelectual na Argentina.",
      },
      card2: {
        title: "Apoie os criadores argentinos e estrangeiros", // Added "e estrangeiros"
        description: "Cada licença garante que os diretores recebam compensação justa pelo seu trabalho.",
        linkText: "Ver acordos internacionais",
        repertoireButton: "REPERTÓRIO AUDIOVISUAL ONLINE",
      },
      card3: {
        title: "Evite sanções por uso indevido",
        description: "O descumprimento no pagamento das taxas correspondentes não apenas gera dívidas pelo uso da obra, mas também aumenta significativamente os valores a pagar ao incluir honorários profissionais, custas e despesas judiciais.",
      },
      card4: {
        title: "Obtenha sua licença online em minutos",
        description: "Processo 100% digital, rápido e sem complicações. Tudo do seu computador.",
      },
    },
    about: {
      title: "Sobre IP.Arte",
      description:
        "IP.Arte simplifica o cumprimento de direitos autorais em comércios e empresas. Como entidade autorizada pela DAC (Diretores Argentinos Cinematográficos), gerenciamos e arrecadamos royalties para diretores audiovisuais argentinos e estrangeiros através de convênios internacionais.", // Added "e estrangeiros através de convênios internacionais"
      description2:
        "Nosso objetivo é que o conteúdo audiovisual seja um aliado dos comércios para melhorar a experiência de seus clientes, garantindo que os autores sejam justamente recompensados.",
    },
    terms: {
      title: "Termos e Condições", // Added terms section translations
    },
    rates: {
      // Added Tarifas section translations
      title: "Tarifas",
      header1: "Tipo de uso",
      header2: "Cálculo de tarifa",
      row1: {
        type: "Projeção pública (cines, salas, eventos)",
        rate: "2% da bilheteria ou valor equivalente se gratuito.",
      },
      row2: {
        type: "Televisão aberta",
        rate: "2% da receita bruta mensal (inclui publicidade).",
      },
      row3: {
        type: "TV a cabo, satélite ou codificada",
        rate: "2% da receita bruta de assinaturas e publicidade.",
      },
      row4: {
        type: "Eventos ou espaços com público",
        rate: "2% do total de ingressos ou valor equivalente.",
      },
      row5: {
        type: "Estabelecimentos de alojamento e hospedagem",
        rate: "30 cafés/mês por cada televisor ou tela em espaços comuns.",
      },
      row6: {
        type: "Centros de saúde (hospitais, clínicas, residências)",
        rate: "30 cafés/mês por cada televisor ou tela em espaços comuns.",
      },
      row7: {
        type: "Transporte de passageiros",
        rate: "0,10% do valor de cada passagem. Mínimo: 2 passagens por unidade/mês.",
      },
      row8: {
        type: "Bares, restaurantes e locais gastronômicos",
        rate: "15 cafés/mês por televisor. 20 cafés/mês por tela ou projetor.",
      },
      discountText: "Obtenha descontos exclusivos",
      discountButton: "licenciando-se no OneClick",
    },
    faq: {
      title: "Perguntas Frequentes",
      q1: {
        question: "O que é uma obra audiovisual?",
        answer:
          "É toda criação expressa através de uma série de imagens associadas (com ou sem som incorporado) que transmite uma sensação de movimento, independentemente do suporte utilizado e do meio pelo qual é comunicada. Inclui filmes, séries, documentários, videoclipes, curtas-metragens e até peças publicitárias. Hoje o termo abrange todo tipo de formatos e plataformas, além do cinema tradicional.",
      },
      q2: {
        question: "Por que tenho que pagar uma licença para o uso de obras audiovisuais?",
        answer:
          "Porque ao projetar, exibir ou reproduzir obras audiovisuais você está utilizando conteúdo protegido por direitos autorais. A licença garante uma retribuição justa aos diretores representados pela DAC.",
      },
      q3: {
        question: "O que acontece se eu não tiver uma licença para o uso de obras audiovisuais?",
        answer:
          "Usar obras sem licença pode implicar infrações à Lei de Propriedade Intelectual e resultar em ações judiciais por parte da DAC e/ou outros titulares de direitos autorais.",
      },
      q4: {
        question: "Como posso pagar a licença?",
        answer:
          "Ao se licenciar no OneClick, você encontrará as opções de pagamento.",
      },
      q5: {
        question: "Com a licença da DAC estou totalmente coberto para o uso das minhas telas?",
        answer:
          "Sim, desde que as obras correspondam ao repertório administrado pela DAC e os usos estejam dentro do alcance da licença contratada.",
      },
      q6: {
        question: "Qual é a duração da minha licença?",
        answer:
          "Ao se licenciar no OneClick você pode escolher uma licença trimestral, semestral ou anual, de acordo com as necessidades do seu negócio.",
      },
      q7: {
        question: "O que vocês fazem com o dinheiro arrecadado?",
        answer:
          "A DAC distribui os fundos arrecadados entre seus diretores representados, tanto argentinos como estrangeiros. Esta gestão é realizada em cumprimento dos convênios de reciprocidade assinados com sociedades de gestão de todo o mundo, garantindo que cada autor receba a compensação correspondente pelo uso de sua obra.",
      },
    },
    cta: {
      title: "Sua licença em OneClick",
      subtitle: "Fácil, rápida e 100% legal",
      button: "Solicitar Licença",
    },
    footer: {
      contact: "Contato",
      legal: `© ${new Date().getFullYear()} IP.Arte. Todos os direitos reservados.`,
      authorized: "Empresa autorizada pela",
    },
  },
}

export default function IPArteLanding() {
  const [lang, setLang] = useState<"es" | "en" | "pt">("es")
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const backgroundImages = ["/hero-background-new.png", "/hero-background-gym-new.png", "/hero-background-cafe.png"]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const t = translations[lang]

  const whatsappNumber = "5491151269843"
  const whatsappMessage = encodeURIComponent("Hola, quiero consultar sobre las licencias de IP.Arte")
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo-iparte.svg" alt="IP.Arte" width={120} height={40} className="h-10 w-auto" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#benefits"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              {t.nav.benefits}
            </a>
            <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              {t.nav.about}
            </a>
            <a href="#terms" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              {t.nav.terms}
            </a>
            <a href="#faq" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              {t.nav.faq}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-muted rounded-full p-1">
              <button
                onClick={() => setLang("es")}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  lang === "es" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ES
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("pt")}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  lang === "pt" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                PT
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((image, index) => (
            <Image
              key={image}
              src={image || "/placeholder.svg"}
              alt="Background"
              fill
              className={`object-cover transition-opacity duration-1000 ${
                index === currentBgIndex ? "opacity-100" : "opacity-0"
              }`}
              priority={index === 0}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/40 via-brand-secondary/30 to-brand-primary/40" />
        </div>

        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance leading-tight animate-fade-in-up">
            {t.hero.title}
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto text-pretty leading-relaxed animate-fade-in-up">
            {t.hero.subtitle}
          </p>

          <Button
            size="lg"
            className="bg-white text-brand-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all animate-fade-in-up"
            asChild
          >
            <a href="https://arancelesdac.org.ar/" target="_blank" rel="noopener noreferrer">
              {t.hero.cta}
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </Button>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/80 animate-fade-in">
            <span>Empresa autorizada por</span>
            <a
              href="https://dac.org.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block hover:opacity-80 transition-opacity"
            >
              <Image
                src="/logo-dac.svg"
                alt="DAC"
                width={60}
                height={20}
                className="h-5 w-auto brightness-0 invert opacity-90"
              />
            </a>
            <span>{""}</span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">{t.benefits.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">{t.benefits.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 hover:border-brand-primary transition-all hover:shadow-lg group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t.benefits.card1.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.benefits.card1.description}</p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand-secondary transition-all hover:shadow-lg group h-full">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-brand-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-7 w-7 text-brand-secondary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t.benefits.card2.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">{t.benefits.card2.description}</p>
                <a
                  href="https://dac.org.ar/es/gestion-internacional"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-secondary font-semibold text-base hover:gap-2 transition-all"
                >
                  {t.benefits.card2.linkText}
                  <ChevronRight className="h-4 w-4" />
                </a>
                <div className="mt-6">
                  <Button
                    className="bg-brand-secondary text-white hover:bg-brand-secondary/90 font-semibold px-6 py-5 rounded-full shadow-md hover:shadow-lg transition-all"
                    asChild
                  >
                    <a href="https://dac.org.ar/es/repertorio" target="_blank" rel="noopener noreferrer">
                      {t.benefits.card2.repertoireButton}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand-primary transition-all hover:shadow-lg group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <AlertTriangle className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t.benefits.card3.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.benefits.card3.description}</p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand-secondary transition-all hover:shadow-lg group">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-brand-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="h-7 w-7 text-brand-secondary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t.benefits.card4.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{t.benefits.card4.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance text-center mb-8">
            {t.about.title}
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-pretty">{t.about.description}</p>
            <p className="text-pretty">{t.about.description2}</p>
            <div className="flex justify-center pt-4">
              <a
                href="https://dac.org.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image src="/logo-dac.svg" alt="DAC" width={100} height={35} className="h-9 w-auto" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Terms and Conditions Section */}
      <section id="terms" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance text-center mb-8">
            {t.terms.title}
          </h2>
          <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
            <iframe
              src="https://docs.google.com/document/d/1eBJnvrQLnDJufT5u88_A9Phu--yDC96sBBzzEqAl9PA/preview"
              className="w-full h-[600px] border-0"
              title={t.terms.title}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center text-balance">
            {t.faq.title}
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q1.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q1.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q2.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q2.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q3.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q3.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q4.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q4.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q5.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q5.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q6.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q6.answer}</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {t.faq.q7.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{t.faq.q7.answer}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-brand-primary to-brand-secondary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">{t.cta.title}</h2>
          <p className="text-xl text-white/90 mb-8">{t.cta.subtitle}</p>
          <Button
            size="lg"
            className="bg-white text-brand-primary hover:bg-white/90 font-semibold px-10 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all"
            asChild
          >
            <a href="https://arancelesdac.org.ar/" target="_blank" rel="noopener noreferrer">
              {t.cta.button}
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-brand-dark text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <Image
                src="/logo-iparte.svg"
                alt="IP.Arte"
                width={100}
                height={32}
                className="h-8 w-auto brightness-0 invert"
              />
              <p className="text-sm text-white/60">{t.footer.legal}</p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-3">
              <p className="text-sm text-white/80">{t.footer.authorized}</p>
              <a
                href="https://dac.org.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/logo-dac.svg"
                  alt="DAC"
                  width={120}
                  height={42}
                  className="h-10 w-auto brightness-0 invert"
                />
              </a>
              <p className="text-xs text-white/60 text-center">Directores Argentinos Cinematográficos</p>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all hover:scale-110 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  )
}

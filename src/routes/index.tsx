import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useHeaderScroll } from "@/hooks/use-header-scroll";
import { Menu, X, Star, ChevronDown, MapPin, ArrowRight } from "lucide-react";
// Fotos e vídeo originais do cliente, copiados para public/images: arquivos reais no repositório.
const logo = "/images/logo-jose-leal.webp";
const video = "/images/salao-video-2-web.mp4";
const videoPoster = "/images/salao-video-2-poster.webp";
const fotoSobre = "/images/cabelo-liso-escuro-maquiagem.webp";
const mechasIluminadas = "/images/mechas-iluminadas.webp";
const ruivo = "/images/ruivo-cobre.webp";
const noivaVestidoBordado = "/images/noiva-vestido-bordado.jpg";
const maquiagemDelineado = "/images/maquiagem-delineado.jpg";
const noivaBuque = "/images/noiva-buque.jpg";
const noivaVeu = "/images/noiva-veu.webp";
const noivaVestido = "/images/noiva-vestido.jpg";
const cachos = "/images/cachos-volume.jpg";
const pixie = "/images/corte-pixie.jpg";
const corteCurto = "/images/cliente-corte-curto.webp";
const adAlisado = "/images/antes-depois-alisado.jpg";
const adEscova = "/images/antes-depois-escova.jpg";

const SITE_URL = "https://www.salaojoseleal.com.br/";
const BUSINESS_NAME = "Casa Salão José Leal";
const PHONE = "+5591981517903";
const STREET_ADDRESS = "R. Rio Tapajós, 46, Maracangalha";
const CITY = "Belém";
const STATE = "PA";
const POSTAL_CODE = "66110-135";
const WHATS = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent("Olá, vim pelo site e queria agendar um horário no salão")}`;
const WHATS_PRODUTOS = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent("Olá, vim pelo site e queria saber mais sobre os produtos Home Care")}`;
const INSTA = "https://www.instagram.com/salaojoseleal/";
const MAPS = "https://www.google.com/maps/place/Casa+Sal%C3%A3ojoseleal/@-1.4041885,-48.4879795,17z/data=!3m1!4b1!4m6!3m5!1s0x92a4893a92abe171:0x19d1d69e52e42e1!8m2!3d-1.4041939!4d-48.4854046!16s%2Fg%2F11h52s0qcr?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";
const MAPS_EMBED = "https://www.google.com/maps?cid=116281506035286753&output=embed&hl=pt-BR";

const title = "Casa Salão José Leal | Mechas, correção de cor e maquiagem em Belém";
const description = "Mechas, correção de cor, maquiagem e cronoterapia capilar na Casa Salão José Leal, em Belém PA. Nota 5,0 no Google. Agende pelo WhatsApp.";
const socialTitle = "Casa Salão José Leal, Belém PA";
const socialDescription = "Mechas, correção de cor e maquiagem na Casa Salão José Leal. Atendimento com hora marcada.";
const socialImage = new URL("/images/mechas-belem-casa-salao-jose-leal.jpg", SITE_URL).href;
const socialImageAlt = `Cabelo loiro com mechas suaves na ${BUSINESS_NAME}`;

const servicosCapilares = [
  "Coloração e transformação capilar",
  "Mechas e loiros personalizados",
  "Cortes com visagismo",
  "Tratamentos profissionais",
  "Hidratação e reconstrução capilar",
  "Alinhamento e controle de frizz",
  "Cuidados e manutenção dos fios em casa",
];
const servicosMaquiagem = [
  "Maquiagem para noivas",
  "Maquiagem para formandas",
  "Maquiagem para 15 anos",
  "Maquiagem para eventos e ocasiões especiais",
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "@id": `${SITE_URL}#negocio`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  image: [socialImage],
  logo: new URL(logo, SITE_URL).href,
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: STREET_ADDRESS,
    addressLocality: CITY,
    addressRegion: STATE,
    postalCode: POSTAL_CODE,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -1.4041939, longitude: -48.4854046 },
  hasMap: MAPS,
  areaServed: `${CITY}, ${STATE}`,
  sameAs: [INSTA, MAPS],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: [...servicosCapilares, "Correção de cor", "Cronoterapia capilar", ...servicosMaquiagem].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDescription },
      { property: "og:image", content: socialImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: socialImageAlt },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
      { name: "twitter:image:alt", content: socialImageAlt },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preload", as: "image", href: videoPoster, fetchPriority: "high" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function WhatsIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.45 9.43zm8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.4l5.82-1.53a11.3 11.3 0 0 0 5.63 1.43h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}
function InstaIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  );
}

const nav = [
  ["#sobre", "Sobre"],
  ["#servicos", "Mechas e cor"],
  ["#resultados", "Resultados"],
  ["#como-funciona", "Como funciona"],
  ["#depoimentos", "Depoimentos"],
  ["#contato", "Contato"],
] as const;

const depoimentos = [
  ["Gleyce Monteiro de Oliveira", "Trabalho irretocável e de qualidade."],
  ["Flávia Almeida", "Profissional incrível, ambiente bom e atendimento maravilhoso!"],
  ["Liliam Duarte", "Serviço de qualidade com ótimo atendimento."],
] as const;

const galeria = [
  { src: noivaVestidoBordado, alt: "Noiva com maquiagem suave, acessório floral no cabelo e vestido branco bordado", w: 1200, h: 1600 },
  { src: maquiagemDelineado, alt: "Maquiagem com delineado esfumado e gloss rosado", w: 1200, h: 1600 },
  { src: noivaBuque, alt: "Noiva sorrindo com maquiagem profissional e buquê branco", w: 1072, h: 1424 },
  { src: ruivo, alt: "Cabelo ruivo acobreado com ondas, vista de costas", w: 1000, h: 1778 },
  { src: adAlisado, alt: "Antes e depois de alinhamento dos fios, liso com brilho", w: 1271, h: 1238 },
  { src: cachos, alt: "Cliente com cachos longos e volume definido", w: 1086, h: 1448 },
  { src: noivaVeu, alt: "Penteado de noiva com véu sendo finalizado", w: 1000, h: 1775 },
  { src: pixie, alt: "Corte curto estilo pixie em cabelo escuro", w: 1215, h: 2160 },
  { src: adEscova, alt: "Antes e depois de cronoterapia capilar com escova modelada", w: 1254, h: 1254 },
  { src: noivaVestido, alt: "Noiva de costas com véu e penteado preso", w: 1447, h: 2576 },
  { src: corteCurto, alt: "Corte curto repicado em tom castanho", w: 1000, h: 1778 },
];

const homeCarePhotos = [
  {
    src: "/images/shampoo-mascara-restore-pos-quimica.jpg",
    alt: "Shampoo e máscara Restore Pós-Química da Leal Professional em embalagens brancas",
    width: 1170,
    height: 1280,
    detail: {
      src: "/images/restore-pos-quimica-em-maos.jpg",
      alt: "Mulher segurando o shampoo e a máscara brancos Restore Pós-Química da Leal Profissional",
    },
  },
  {
    src: "/images/shampoo-mascara-hair-cycle-stop-metal.jpg",
    alt: "Shampoo e máscara Hair Cycle Stop Metal da Leal Professional em embalagens pretas",
    width: 1170,
    height: 1280,
    detail: {
      src: "/images/hair-cycle-stop-metal-em-maos.jpg",
      alt: "Mulher segurando o shampoo e a máscara pretos Hair Cycle Stop Metal da Leal Profissional",
    },
  },
  {
    src: "/images/crystal-oil-reparador-de-pontas.jpg",
    alt: "Crystal Oil, reparador de pontas da Leal Professional, em frasco com laço preto",
    width: 960,
    height: 1280,
    detail: {
      src: "/images/crystal-oil-aplicacao.jpg",
      alt: "Mãos usando a válvula do Crystal Oil da Leal Profissional para dosar o reparador de pontas na palma",
    },
  },
];

const passos = [
  ["01", "Chame no WhatsApp", "Conte o que você quer fazer e, se tiver, mande uma foto do seu cabelo hoje."],
  ["02", "Combine o horário", "O atendimento é com hora marcada, então seu horário fica reservado só pra você."],
  ["03", "Avaliação no salão", "Antes de qualquer química, avaliamos a saúde do fio e explicamos o caminho até a cor."],
  ["04", "Resultado e cuidado", "Você sai com o cabelo pronto e com orientação de como manter em casa."],
];

const duvidas = [
  ["Preciso agendar antes de ir?", "Sim. O atendimento é com horário agendado, e o jeito mais rápido de marcar é pelo WhatsApp."],
  ["Vocês corrigem cor feita em outro lugar?", "Sim, correção de cor é uma das especialidades da casa. A avaliação no salão define quantas sessões o seu fio precisa."],
  ["Quais formas de pagamento vocês aceitam?", "Cartão de crédito, cartão de débito e pagamento por aproximação no celular."],
  [
    "Fazem maquiagem para noivas e eventos?",
    <>
      Trabalhamos com maquiagem profissional, valorizando seus traços, sua essência e o seu estilo, para que você se sinta linda, confiante e radiante em cada ocasião.
      <br />
      👰🏻‍♀️ {servicosMaquiagem[0]}
      <br />
      ✨ {servicosMaquiagem[1]}
      <br />
      💖 {servicosMaquiagem[2]}
      <br />
      🥂 {servicosMaquiagem[3]}
    </>,
  ],
] as const;

function Btn({ href, children, variant = "cacau", className = "", ref }: { href: string; children: React.ReactNode; variant?: "cacau" | "tinta" | "coral" | "claro"; className?: string; ref?: React.Ref<HTMLAnchorElement> }) {
  const v = {
    cacau: "bg-cacau text-claro hover:brightness-90 px-10 py-5 text-[17px]",
    tinta: "bg-tinta text-claro hover:brightness-125 px-7 py-3.5 text-[15px]",
    coral: "bg-coral text-claro hover:brightness-95 px-7 py-3.5 text-[15px]",
    claro: "bg-areia-clara text-cacau hover:brightness-95 px-7 py-3.5 text-[15px]",
  }[variant];
  const ext = href.startsWith("http");
  return (
    <a ref={ref} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex items-center justify-center gap-2 tracking-[0.02em] transition ${v} ${className}`}>
      {children}
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-4 text-[13px] uppercase tracking-[0.2em] ${light ? "text-claro/85" : "text-[#8A8A8A]"}`}>{children}</p>;
}
const h2 = "font-serif font-normal text-[clamp(28px,3.2vw,40px)] leading-[1.2]";
const wrap = "mx-auto max-w-[1280px] px-5 sm:px-6";

function Index() {
  const [open, setOpen] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const { heroCtaRef, scrolled, heroCtaPassed } = useHeaderScroll();

  return (
    <div className="bg-background text-corpo">
      <div className="flex h-12 items-center justify-center bg-background px-4 text-center font-serif text-[14px] tracking-[0.03em] text-tinta">
        <a href={WHATS} target="_blank" rel="noopener noreferrer">Atendimento com hora marcada em Belém. Agende pelo WhatsApp →</a>
      </div>

      <header className={`fixed inset-x-0 z-40 transition-colors duration-200 motion-reduce:transition-none ${scrolled ? "top-0 bg-cacau" : "top-12 bg-transparent"}`}>
        <div className={`${wrap} grid h-20 grid-cols-[1fr_auto_1fr] items-center lg:flex lg:gap-10`}>
          <button className="text-claro lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu className="size-7" /></button>
          <a href="#inicio" className="justify-self-center lg:justify-self-auto"><img src={logo} alt={BUSINESS_NAME} width={384} height={256} className="h-14 w-auto" /></a>
          <nav className="hidden flex-1 gap-8 text-[17px] text-claro lg:flex">
            {nav.map(([h, l]) => <a key={h} href={h} className="hover:text-creme">{l}</a>)}
          </nav>
          <div className="flex items-center justify-self-end gap-4">
            <a href={INSTA} target="_blank" rel="noopener noreferrer" aria-label="Instagram do salão" className="text-claro hover:text-creme"><InstaIcon /></a>
            <a href={WHATS} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp do salão" className="text-claro hover:text-creme"><WhatsIcon /></a>
            <a href={WHATS} target="_blank" rel="noopener noreferrer" className="hidden bg-areia-clara px-5 py-2.5 text-[15px] text-cacau lg:inline-block">Agendar</a>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-cacau px-9 py-6">
          <div className="flex justify-end"><button onClick={() => setOpen(false)} className="text-claro" aria-label="Fechar menu"><X className="size-7" /></button></div>
          <nav className="mt-6 flex flex-col">
            {nav.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2.5 text-[16px] leading-normal text-creme">{l}</a>)}
            <a href={WHATS} target="_blank" rel="noopener noreferrer" className="py-2.5 text-[16px] font-medium text-claro">Agendar horário</a>
          </nav>
        </div>
      )}

      <main>
        {/* HERO */}
        <section id="inicio" className="relative flex min-h-[85vh] items-center justify-center overflow-hidden md:min-h-[calc(100svh-3rem)]">
          <video className="absolute inset-0 size-full object-cover object-[50%_65%] md:object-[50%_45%]" src={video} poster={videoPoster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
          <div className="absolute inset-0 bg-tinta/55" />
          <div className="relative mx-auto max-w-[900px] px-5 py-24 text-center">
            <div className="rise" style={{ animationDelay: "0.15s" }}>
              <Eyebrow light>Centro de Beleza Especializado</Eyebrow>
            </div>
            <h1 className="rise m-0 mb-4 font-serif text-[clamp(36px,7.5vw,68px)] font-normal leading-[1.05] tracking-[0.5px] text-claro" style={{ animationDelay: "0.32s" }}>
              Mechas e correção de cor com quem entende de fio
            </h1>
            <p className="rise mx-auto max-w-[800px] text-[19px] leading-[1.55] tracking-[0.6px] text-claro" style={{ animationDelay: "0.47s" }}>
              Especializado em cabelo e maquiagem, com hora marcada.
            </p>
            <div className="rise mt-10 flex flex-col items-center justify-center gap-3 min-[600px]:flex-row min-[600px]:gap-[18px]" style={{ animationDelay: "0.62s" }}>
              <Btn ref={heroCtaRef} href={WHATS} className="w-full max-w-[320px] min-[600px]:w-[318px]">Agendar horário</Btn>
              <Btn href="#resultados" className="w-full max-w-[320px] min-[600px]:w-[318px]">Ver resultados</Btn>
            </div>
          </div>
        </section>

        {/* CREDIBILIDADE */}
        <div className="bg-areia-clara">
          <a href={MAPS} target="_blank" rel="noopener noreferrer" className={`${wrap} flex flex-col items-center justify-center gap-2 py-6 text-center sm:flex-row sm:gap-4`}>
            <span className="flex gap-1 text-cacau" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-5 fill-current" />)}</span>
            <span className="font-serif text-[22px] text-tinta">5,0 no Google</span>
            <span className="text-[15px]">nota máxima em todas as 8 avaliações</span>
          </a>
        </div>

        {/* DEPOIMENTOS */}
        <section id="depoimentos" className="bg-cacau py-16 md:py-28">
          <div className={wrap}>
            <div className="text-center"><Eyebrow light>Quem já sentou na cadeira</Eyebrow><h2 className={`${h2} text-claro`}>O que as clientes contam</h2></div>
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {depoimentos.map(([n, t]) => (
                <figure key={n} className="text-center">
                  <span className="block font-serif text-[64px] leading-none text-creme" aria-hidden="true">“</span>
                  <div className="my-3 flex justify-center gap-1 text-creme" aria-label="5 estrelas">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}</div>
                  <blockquote className="font-serif text-[22px] leading-snug text-claro">{t}</blockquote>
                  <figcaption className="mt-4 text-[14px] text-creme">{n}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="grid md:grid-cols-2">
          <div className="relative aspect-[9/16] md:aspect-auto">
            <img src={fotoSobre} alt="Mulher com cabelo liso e escuro e maquiagem em tons neutros" width={473} height={1227} loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
          </div>
          <div className="flex flex-col justify-center bg-areia px-6 py-16 md:px-16 md:py-24">
            <Eyebrow>Quem cuida de você</Eyebrow>
            <h2 className={`${h2} text-cacau`}>Beleza Que Brilha, Confiança Que Transforma!</h2>
            <p className="mt-6 text-[16px] leading-[1.6]">
              Seja bem-vinda a casa salãoJoséLeal, um espaço dedicado à beleza, autoestima e cuidado pessoal.
            </p>
            <p className="mt-4 text-[16px] leading-[1.6]">
              Nossa missão é proporcionar experiências únicas, valorizando a beleza de cada cliente com profissionalismo, dedicação e técnicas modernas.
            </p>
            <p className="mt-4 text-[16px] leading-[1.6]">
              Mais do que transformar cabelos, queremos despertar confiança, elevar a autoestima e fazer você se sentir ainda mais linda.
            </p>
            <h3 className="mt-6 font-serif text-[21px] text-tinta">Nossos serviços</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[16px] leading-[1.6] marker:text-cacau">
              {servicosCapilares.map((servico) => <li key={servico}>{servico}</li>)}
            </ul>
            <h3 className="mt-6 font-serif text-[21px] text-tinta">Nossa essência</h3>
            <p className="mt-2 text-[16px] leading-[1.6]">
              Cada cliente tem uma beleza única. Por isso, trabalhamos com atenção aos detalhes, qualidade e amor pelo que fazemos.
            </p>
            <p className="mt-4 text-[16px] font-semibold leading-[1.6] text-cacau">Sua beleza merece esse cuidado!</p>
            <div className="mt-8"><Btn href={WHATS} variant="tinta">Conversar com a gente</Btn></div>
          </div>
        </section>

        {/* DESTAQUE MECHAS */}
        <section id="servicos" className="py-16 md:py-28">
          <div className={`${wrap} grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16`}>
            <img src={mechasIluminadas} alt="Loiro iluminado com mechas suaves, feito no salão" width={1000} height={1778} loading="lazy" className="aspect-[9/16] w-full max-w-[460px] object-cover md:justify-self-end" />
            <div>
              <Eyebrow>O carro chefe da casa</Eyebrow>
              <h2 className={`${h2} text-cacau`}>Mechas e correção de cor</h2>
              <p className="mt-6 text-[16px] leading-[1.6]">
                Loiro que ficou amarelo, mecha manchada, cor que desbotou rápido. Boa parte de quem chega aqui vem de uma química que não deu certo. Começamos pela avaliação do fio e montamos o caminho até a cor que você quer, sem queimar o cabelo pra chegar lá.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {[["Mechas e iluminado", "Loiro, morena iluminada e acobreado com transição suave."], ["Correção de cor", "Para quem precisa recuperar uma cor que saiu do controle."], ["Cronoterapia capilar", "Tratamento que devolve força e brilho antes e depois da química."], ["Corte e redirecionamento", "Corte que acompanha o caimento natural do seu fio."]].map(([t, d]) => (
                  <li key={t} className="bg-areia-clara p-6">
                    <h3 className="font-serif text-[21px] text-tinta">{t}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6]">{d}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8"><Btn href={WHATS} variant="cacau" className="!px-8 !py-4 !text-[16px]">Quero avaliar meu cabelo <ArrowRight className="size-4" /></Btn></div>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section id="resultados" className="bg-areia py-16 md:py-28">
          <div className={wrap}>
            <div className="text-center"><Eyebrow>Direto da cadeira</Eyebrow><h2 className={`${h2} text-cacau`}>Resultados de cabelo e maquiagem</h2></div>
            <div className="mt-12 columns-2 gap-3 md:columns-3 lg:columns-4">
              {galeria.map((g) => (
                <img key={g.src} src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="mb-3 h-auto w-full break-inside-avoid" />
              ))}
            </div>
            <div className="mt-10 text-center"><Btn href={INSTA} variant="tinta"><InstaIcon className="size-4" /> Ver mais no Instagram</Btn></div>
          </div>
        </section>

        {/* HOME CARE */}
        <section id="home-care" className="py-16 md:py-28">
          <div className={`${wrap} text-center`}>
            <Eyebrow>LEAL PROFISSIONAL</Eyebrow>
            <h2 className={`${h2} text-cacau`}>Conheça nossos produtos profissionais Home Care</h2>
            <p className="mt-6 text-[16px] leading-[1.6]">Cuide dos seus fios em casa com shampoo, máscara e o finalizador Crystal Oil da Leal Professional.</p>
            <div className="mx-auto mt-8 grid max-w-[960px] grid-cols-3 gap-2 sm:gap-6">
              {homeCarePhotos.map(({ src, alt, width, height, detail }) => (
                <div key={src} className="space-y-2 sm:space-y-3">
                  <img src={src} alt={alt} width={width} height={height} loading="lazy" className="aspect-[3/4] w-full bg-white object-contain object-bottom" />
                  <img src={detail.src} alt={detail.alt} width={960} height={1440} loading="lazy" className="h-auto w-full" />
                </div>
              ))}
            </div>
            <div className="mt-8"><Btn href={WHATS_PRODUTOS} variant="tinta">Quero saber mais</Btn></div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="py-16 md:py-28">
          <div className={wrap}>
            <div className="text-center"><Eyebrow>Simples assim</Eyebrow><h2 className={`${h2} text-cacau`}>Como funciona o atendimento</h2></div>
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {passos.map(([n, t, d]) => (
                <div key={n} className="border border-[#E5E5E5] bg-card p-7 transition hover:-translate-y-1 hover:border-[#BDBDBD] hover:shadow-[0_12px_24px_rgba(0,0,0,.12)]">
                  <span className="block text-[48px] font-light leading-none text-[#CFCFCF]">{n}</span>
                  <h3 className="mt-5 font-serif text-[21px] text-tinta">{t}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BANNER */}
        <section id="destaque" className="relative flex min-h-[420px] items-center justify-center overflow-hidden md:h-[480px]">
          <img src={noivaBuque} alt="" width={1072} height={1424} loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_25%]" />
          <div className="absolute inset-0 bg-tinta/45" />
          <div className="relative max-w-[720px] px-5 py-16 text-center">
            <Eyebrow light>Noivas e eventos</Eyebrow>
            <h2 className={`${h2} text-claro`}>O seu grande dia merece ser simplesmente inesquecível!</h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-claro">
              O Dia da Noiva é muito mais do que beleza: é um momento de amor, cuidado, emoção e preparação para viver um dos capítulos mais especiais da sua história. ❤️
            </p>
            <p className="mt-4 text-[16px] leading-[1.6] text-claro">
              No nosso salão, cada detalhe é pensado com carinho para que você se sinta linda, confiante e radiante ao dizer o tão esperado SIM! 💍
            </p>
            <div className="mt-8"><Btn href={WHATS} variant="coral" className="w-full sm:w-auto">Reservar minha data</Btn></div>
          </div>
        </section>

        {/* DUVIDAS */}
        <section id="duvidas" className="py-16 md:py-28">
          <div className="mx-auto max-w-[820px] px-5">
            <h2 className={`${h2} text-center text-cacau`}>Dúvidas frequentes</h2>
            <div className="mt-10 border-t border-[#DDD]">
              {duvidas.map(([q, a], i) => (
                <div key={q} className="border-b border-[#DDD]">
                  <button type="button" onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} aria-controls={`resposta-${i}`} className="flex w-full items-center gap-4 py-5 text-left text-[16px] text-tinta">
                    <span className="flex size-6 shrink-0 items-center justify-center border border-cacau text-[13px] text-cacau" aria-hidden="true">?</span>
                    <span className="min-w-0 flex-1">{q}</span>
                    <ChevronDown className={`size-5 shrink-0 transition ${faq === i ? "rotate-180" : ""}`} />
                  </button>
                  <p id={`resposta-${i}`} hidden={faq !== i} className="pb-6 pl-10 text-[15px] leading-[1.6]">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCALIZACAO */}
        <section className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center bg-cacau px-6 py-16 text-claro md:px-16">
            <Eyebrow light>Onde estamos</Eyebrow>
            <h2 className={`${h2} text-claro`}>Venha conhecer a casa</h2>
            <address className="mt-6 flex items-start gap-3 text-[16px] leading-[1.6] not-italic"><MapPin className="mt-1 size-5 shrink-0" aria-hidden="true" /><span>{STREET_ADDRESS}<br />{CITY} {STATE}, {POSTAL_CODE}</span></address>
            <p className="mt-4 text-[16px] leading-[1.6] text-creme">Atendimento com horário agendado. Aceitamos crédito, débito e aproximação.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={WHATS} variant="claro"><WhatsIcon className="size-4" /> Agendar</Btn>
              <Btn href={MAPS} variant="claro"><MapPin className="size-4" /> Abrir no mapa</Btn>
            </div>
          </div>
          <div className="relative aspect-square w-full bg-areia-clara md:aspect-auto md:min-h-[480px]">
            <iframe
              title="Prévia do mapa da Casa Salão José Leal"
              src={MAPS_EMBED}
              loading="lazy"
              aria-hidden="true"
              inert
              className="pointer-events-none absolute inset-0 size-full border-0"
            />
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir no Maps a ficha da Casa Salão José Leal"
              className="group absolute inset-0 flex items-end p-4 pb-9 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cacau"
            >
              <span className="inline-flex items-center gap-2 bg-tinta px-4 py-3 text-[15px] font-medium text-claro group-hover:brightness-125">
                <MapPin className="size-4" aria-hidden="true" /> Abrir no Maps
              </span>
            </a>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[720px] bg-cacau-dark px-6 py-14 text-center sm:px-12">
            <h2 className={`${h2} text-claro`}>Sua próxima cor começa numa conversa</h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-creme">Mande uma foto do seu cabelo hoje e conte onde quer chegar.</p>
            <div className="mt-8"><Btn href={WHATS} variant="coral" className="w-full sm:w-auto"><WhatsIcon className="size-4" /> Falar no WhatsApp</Btn></div>
          </div>
        </section>
      </main>

      <footer id="contato" className="bg-cacau pb-28 pt-16 text-creme md:pb-16">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-9 sm:px-6 md:grid-cols-[1fr_1fr_1fr_auto]">
          <div>
            <h2 className="font-serif text-[18px] text-claro">Explore</h2>
            <ul className="mt-4">
              {nav.map(([h, l]) => <li key={h}><a href={h} className="block py-2.5 text-[16px] leading-normal md:py-1.5 md:text-[15px]">{l}</a></li>)}
              <li><a href={WHATS} target="_blank" rel="noopener noreferrer" className="block py-2.5 text-[16px] font-medium text-claro md:py-1.5 md:text-[15px]">Agendar horário</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-[18px] text-claro">Horários</h2>
            <p className="mt-4 font-bold text-claro">{BUSINESS_NAME}</p>
            <p className="text-[15px] leading-[1.9]">Atendimento com horário agendado<br />Marque pelo WhatsApp</p>
          </div>
          <div>
            <h2 className="font-serif text-[18px] text-claro">Fale conosco</h2>
            <p className="mt-4 font-bold text-claro">Endereço</p>
            <address className="text-[15px] leading-[1.7] not-italic">{STREET_ADDRESS}<br />{CITY} {STATE}</address>
            <div className="mt-4 flex gap-4">
              <a href={WHATS} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-claro"><WhatsIcon className="size-6" /></a>
              <a href={INSTA} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-claro"><InstaIcon className="size-6" /></a>
            </div>
            <a href={WHATS} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline">Fale conosco</a>
          </div>
          <img src={logo} alt={BUSINESS_NAME} width={384} height={256} loading="lazy" className="h-24 w-auto md:justify-self-end" />
        </div>
      </footer>

      {/* Mobile fixed CTA + floating WhatsApp */}
      {heroCtaPassed && <a href={WHATS} target="_blank" rel="noopener noreferrer" className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-center bg-cacau text-[16px] text-claro md:hidden">Agendar horário</a>}
      <a href={WHATS} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp" className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center bg-[#25D366] text-claro shadow-[0_8px_20px_rgba(0,0,0,.2)] md:flex">
        <WhatsIcon className="size-7" />
      </a>
    </div>
  );
}

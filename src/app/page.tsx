"use client";

import { useState, useEffect } from "react";

import {
  Moon,
  Sun,
  Terminal,
  Zap,
  Eye,
  ShieldCheck,
  TrendingUp,
  CheckCircle,
  Heart,
  DollarSign,
  Gift,
  MapPin,
  Coins,
  Monitor,
  Globe,
  Stethoscope,
  ArrowUpRight,
  ArrowUp,
  MessageSquare,
  Calendar,
  Mail,
  FolderGit2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
  Card,
  Panel,
  Button,
  IconBox,
  Divider,
} from "@/components/ui";

import type { Tone } from "@/components/ui";

/* =====================================================
1. TIPOS
===================================================== */

type Theme = "dark" | "light" | "terminal" | "phosphor" | "a11y";

type ThemeOption = {
  id: Theme;
  label: string;
  icon: LucideIcon;
};

type Value = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: Tone;
};

type Project = {
  id: string;
  title: string;
  description: string;
  content?: string | null;
  link?: string | null;
  published: boolean;
  createdAt: Date | string;
};

/* =====================================================
2. TEMAS
===================================================== */

const themes: ThemeOption[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "terminal", label: "Terminal", icon: Terminal },
  { id: "phosphor", label: "Phosphor", icon: Zap },
  { id: "a11y", label: "A11y", icon: Eye },
];

/* =====================================================
3. VALORES DE LA EMPRESA
===================================================== */

const values: Value[] = [
  {
    title: "Honorable",
    description:
      "We do the right thing for our teammates, customers, and the teams around us, building trust through honest actions and focused outcomes.",
    icon: ShieldCheck,
  },
  {
    title: "Accelerating",
    description:
      "We move quickly and efficiently, striving to create the space for great generations and to overcome whatever obstacles might be lurking in the shadows.",
    icon: TrendingUp,
  },
  {
    title: "Reliable",
    description:
      "We drive clarity via communication, showing up reliably to create a sense of dependability and ease for our customers and teammates.",
    icon: CheckCircle,
  },
  {
    title: "Direct",
    description:
      "We are kind-but-direct, giving feedback to our coworkers so that they may develop the best they can, and helping us all get better.",
    icon: Heart,
  },
];

/* =====================================================
4. BENEFICIOS
===================================================== */

const benefits: Benefit[] = [
  {
    title: "Competitive salary",
    description:
      "The problems we're trying to solve will require all your brainpower, therefore financial issues shouldn't be a thing.",
    icon: DollarSign,
    tone: "success",
  },
  {
    title: "Unlimited PTO",
    description:
      "We value your space. Some companies tout unlimited PTO, pff. With us, you NEED to take minimum 2 weeks and 1 full week at a time.",
    icon: Gift,
    tone: "secondary",
  },
  {
    title: "Work from anywhere",
    description:
      "We're autonomous, async heavy, and hire globally. Pick a place, a beach, or any space. We happily support wherever you are.",
    icon: MapPin,
    tone: "info",
  },
  {
    title: "Stock options",
    description:
      "As an early employee, you get a wagon of the train. When we say we're all owners, we mean it. Plus a 10yr exercise window.",
    icon: Coins,
    tone: "warning",
  },
  {
    title: "First-class hardware",
    description:
      "We trust you. Buy what you need to be effective. This is your company as much as ours.",
    icon: Monitor,
    tone: "primary",
  },
  {
    title: "Continuous growth",
    description:
      "Buy books. Learn skills. You're helping us grow the company, and we hope the company can help grow you.",
    icon: TrendingUp,
    tone: "cyan",
  },
  {
    title: "Biannual retreats",
    description:
      "It's nice to see each other every now and then to not talk about work, play, and meet each other and have a good time.",
    icon: Globe,
    tone: "info",
  },
  {
    title: "Dental and medical",
    description:
      "Universal healthcare wherever you are. 20% coverage. Limited Platinum. Done. Don't worry about it.",
    icon: Stethoscope,
    tone: "danger",
  },
];

/* =====================================================
5. FRASES MARQUESINA HORIZONTAL
===================================================== */

const marqueePhrases: string[] = [
  "Diseño con intención",
  "Desarrollo con curiosidad",
  "Interfaces que responden",
  "Código simple y claro",
  "Sistemas que funcionan",
  "Lógica con propósito",
  "Procesos bien pensados",
  "Soluciones que escalan",
  "Tecnología útil y limpia",
  "Software hecho a medida",
];

/* =====================================================
6. COMPONENTE PRINCIPAL
===================================================== */

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState<boolean>(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch("/projects");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data: Project[] = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Error al cargar proyectos:", err);
        setProjects([]);
      } finally {
        setLoadingProjects(false);
      }
    }
    loadProjects();
  }, []);

  return (
    <main
      id="top"
      data-theme={theme}
      className="min-h-screen bg-background text-foreground"
    >
      {/* HERO DE PANTALLA COMPLETA CON MARQUESINA AL BORDE INFERIOR */}
      <div className="flex min-h-[100dvh] w-full flex-col justify-between">
        {/* TOPBAR EXPANDIDA */}
        <header className="mx-auto flex w-full max-w-[96vw] flex-wrap items-center justify-center gap-4 px-4 pt-6 pb-4 md:px-6 lg:justify-between xl:max-w-[1500px]">
          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-muted-foreground md:gap-6 lg:justify-start"
          >
            <a href="#proyectos" className="hover:text-foreground">
              Trabajo
            </a>
            <a href="#about" className="hover:text-foreground">
              Trayectoria
            </a>
            <a href="#about" className="hover:text-foreground">
              Ahora
            </a>
            <a href="#proyectos" className="hover:text-foreground">
              Contacto
            </a>
            <a href="#proyectos" className="hover:text-foreground">
              Proyectos
            </a>
            <a href="#about" className="hover:text-foreground">
              Escritos
            </a>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Disponible · 2026</span>
            </span>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-end">
            <div className="hidden items-center gap-2 font-mono text-[11px] text-muted-foreground lg:flex">
              <span className="border border-border bg-surface px-2 py-0.5">
                Systems
              </span>
              <span className="border border-border bg-surface px-2 py-0.5">
                Cloud
              </span>
              <span className="border border-border bg-surface px-2 py-0.5">
                ES
              </span>
            </div>

            <div
              className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-border bg-surface p-1"
              aria-label="Seleccionar apariencia"
            >
              {themes.map(({ id, label, icon: Icon }) => {
                const selected = theme === id;

                return (
                  <Button
                    key={id}
                    type="button"
                    tone={selected ? "primary" : undefined}
                    aria-pressed={selected}
                    aria-label={`Cambiar a tema ${label}`}
                    onClick={() => setTheme(id)}
                    className={[
                      "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs",
                      selected ? "" : "bg-transparent text-muted-foreground",
                    ].join(" ")}
                  >
                    <Icon size={13} strokeWidth={1.8} />
                    <span>{label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </header>

        {/* CUERPO DEL HERO */}
        <section className="mx-auto my-auto grid w-full max-w-[96vw] grid-cols-1 items-center gap-8 px-4 py-6 md:px-6 lg:grid-cols-12 lg:items-start lg:gap-8 xl:max-w-[1500px]">
          {/* COLUMNA IZQUIERDA: NOMBRE MÁS GRANDE */}
          <div className="flex min-w-0 flex-col items-center gap-6 text-center lg:col-span-8 lg:items-start lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground lg:justify-start">
              <span>// INGENIERA DE SOFTWARE</span>
              <span>·</span>
              <span>FULL-STACK & SYSTEMS</span>
              <span className="border border-border bg-surface px-2 py-0.5 text-foreground">
                TRABAJO DESDE CUALQUIER LUGAR
              </span>
              <span>BOGOTÁ (GMT-5)</span>
            </div>

            {/* NOMBRE GRANDE */}
            <div className="relative min-w-0 w-full py-1 select-none">
              <h1 className="flex max-w-full flex-col items-center font-black uppercase leading-[0.78] tracking-[-0.05em] lg:items-start">
                <span className="block break-words text-[clamp(4.5rem,16.5vw,7.5rem)] text-primary sm:text-[clamp(6rem,14.5vw,9.5rem)] lg:text-[clamp(6.75rem,10.2vw,11.5rem)]">
                  MICHELLE
                </span>
                <span className="block break-words text-[clamp(4.5rem,16.5vw,7.5rem)] text-foreground sm:text-[clamp(6rem,14.5vw,9.5rem)] lg:text-[clamp(6.75rem,10.2vw,11.5rem)]">
                  MOLANO
                </span>
              </h1>
            </div>

            <p className="max-w-2xl text-lg font-medium leading-relaxed text-foreground sm:text-xl lg:text-2xl">
              Diseño y desarrollo productos web con foco en arquitectura, experiencia de usuario y soluciones técnicas bien construidas.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 border border-border bg-surface px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-border-strong"
              >
                <MessageSquare size={15} />
                <span>WHATSAPP</span>
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-border bg-surface-secondary px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-border-strong"
              >
                <Calendar size={15} />
                <span>GITHUB</span>
              </a>

              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 border border-border bg-surface px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-foreground hover:border-border-strong"
              >
                <Mail size={15} />
                <span>ESCRÍBEME</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* COLUMNA DERECHA: FOTOS EN EL HERO */}
          <div className="relative flex min-w-0 flex-col items-center pt-4 lg:col-span-4 lg:items-stretch lg:pt-0">
            {/* MARCO 01 PRINCIPAL */}
            <div
              aria-label="Fotografía principal del hero"
              className="flex aspect-[4/5] w-full max-w-sm flex-col justify-between border border-border bg-surface p-4 sm:p-5 lg:ml-auto"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                <span>EXHIBICIÓN_01</span>
                <span>FOTO PRINCIPAL</span>
              </div>

              <div className="my-3 h-full w-full overflow-hidden border border-border bg-surface-secondary">
                <img
                  src="/img/BogotaFoto.jpg"
                  alt="Michelle Molano — fotografía principal"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-end justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                <span>AVAILABLE FOR CRAFTING SYSTEM ARCHITECTURE</span>
                <span className="border border-border bg-surface-secondary px-2 py-1 text-foreground">
                  [ 2026 ]
                </span>
              </div>
            </div>

            {/* MARCO 02 SECUNDARIO SUPERPUESTO */}
            <div
              aria-label="Fotografía secundaria del hero"
              className="relative z-10 -mt-16 flex aspect-square w-40 flex-col justify-between border-2 border-border bg-surface-secondary p-3 shadow-2xl sm:-mt-24 sm:w-48 lg:-ml-6 lg:-mt-28"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>EXHIBICIÓN_02</span>
                <span>FOTO</span>
              </div>

              <div className="my-2 h-full w-full overflow-hidden border border-border bg-surface">
                <img
                  src="/img/BogotaFoto.jpg"
                  alt="Michelle Molano — fotografía secundaria"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                <span>MARCO</span>
                <span>[ 02 ]</span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUESINA HORIZONTAL ABAJO AL BORDE DEL HERO */}
        <div
          aria-label="Frases destacadas"
          className="marquee-wrapper w-full border-y border-border bg-surface py-3.5"
        >
          <div className="marquee-track font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {[...marqueePhrases, ...marqueePhrases].map((phrase, idx) => (
              <div key={`${phrase}-${idx}`} className="marquee-item">
                <span className="px-5 text-foreground">{phrase}</span>
                <span className="text-primary">
                  {idx % 2 === 0 ? "|" : "·"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECCIÓN DE PROYECTOS PRISMA (DESPUÉS DEL HERO) */}
      <section
        id="proyectos"
        className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 pt-20 pb-24"
      >
        <div className="mb-10 text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Portafolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Proyectos Destacados
          </h2>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            Sistemas y aplicaciones construidas con Next.js, Prisma y Supabase.
          </p>
        </div>

        {loadingProjects ? (
          <Panel className="p-8 text-center font-mono text-xs uppercase text-muted-foreground">
            Cargando proyectos desde la base de datos...
          </Panel>
        ) : projects.length === 0 ? (
          <Panel className="p-8 text-center font-mono text-xs uppercase text-muted-foreground">
            No hay proyectos publicados en este momento.
          </Panel>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="flex flex-col justify-between p-6 transition-all hover:border-border-strong"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <FolderGit2 className="size-6 text-primary" />
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                {project.link && (
                  <div className="mt-6 border-t border-border pt-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline"
                    >
                      Ver Proyecto
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 pt-8 pb-24"
      >
        <Panel className="mx-auto max-w-4xl p-6 md:p-10">
          <p className="text-center text-base leading-8 text-muted-foreground md:text-lg">
            Railway was born in 2020 with the tagline
            &ldquo;Infrastructure, instantly.&rdquo; From this founding
            concept, we&apos;ve rebuilt the entire cloud computing
            stack to help usher in a new golden age of software
            creation. We&apos;re a team of 47 across 18 countries,
            shipping weekly to 2,000,000+ users, backed by the
            best people in the industry.
          </p>
        </Panel>
      </section>

      {/* VALUES */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-24">
        <div className="mb-10 text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            What drives us
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our values
          </h2>

          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            What keeps our engine running
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, description, icon: Icon }) => (
            <Card
              key={title}
              className="flex flex-col p-6"
            >
              <IconBox className="mb-5 flex size-11 items-center justify-center">
                <Icon size={20} strokeWidth={1.7} />
              </IconBox>

              <h3 className="text-lg font-semibold">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center lg:text-left">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-75"
          >
            See open positions
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="positions"
        className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 pb-28"
      >
        <Divider className="mb-16" />

        <div className="mb-10 text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Life at Railway
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Perks and benefits
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground md:text-base lg:mx-0">
            Focus on doing your best work, we&apos;ll take care of the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {benefits.map(
            ({ title, description, icon: Icon, tone }) => (
              <Card
                key={title}
                tone={tone}
                className="flex gap-4 p-5 md:p-6"
              >
                <IconBox
                  tone={tone}
                  className="flex size-11 shrink-0 items-center justify-center"
                >
                  <Icon size={19} strokeWidth={1.8} />
                </IconBox>

                <div className="min-w-0">
                  <h3 className="text-base font-semibold">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </Card>
            ),
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:text-left">
          <span className="text-lg font-bold tracking-tight">
            Railway
          </span>

          <span className="text-xs text-muted-foreground">
            © 2026 Railway. Built for the future.
          </span>

          <a
            href="#top"
            className="inline-flex items-center text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Back to top
            <ArrowUp size={13} className="ml-1" />
          </a>
        </div>
      </footer>
    </main>
  );
}
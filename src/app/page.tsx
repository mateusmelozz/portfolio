import { ArrowUpRight, Briefcase, Check, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  siCss,
  siFramer,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZod,
  type SimpleIcon,
} from "simple-icons";
import { CommandPalette, PaletteButton, type PaletteItem } from "@/components/CommandPalette";
import { CopyEmail, Effects } from "@/components/Effects";
import { NetworkCanvas } from "@/components/NetworkCanvas";
import { Terminal } from "@/components/Terminal";
import { codeSample, highlights, practices, profile, projects, skills, terminal, timeline, type Project } from "@/content/profile";

const CV_URL = "/curriculo-mateus-melo.pdf";

// ---------------------------------------------------------------------------
// Ícones
// ---------------------------------------------------------------------------
function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={icon.path} />
    </svg>
  );
}
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const stackIcons: { icon: SimpleIcon; name: string }[] = [
  { icon: siNextdotjs, name: "Next.js" },
  { icon: siReact, name: "React" },
  { icon: siTypescript, name: "TypeScript" },
  { icon: siJavascript, name: "JavaScript" },
  { icon: siTailwindcss, name: "Tailwind CSS" },
  { icon: siNodedotjs, name: "Node.js" },
  { icon: siSupabase, name: "Supabase" },
  { icon: siPostgresql, name: "PostgreSQL" },
  { icon: siVercel, name: "Vercel" },
  { icon: siGit, name: "Git" },
  { icon: siGithub, name: "GitHub" },
  { icon: siFramer, name: "Framer Motion" },
  { icon: siZod, name: "Zod" },
  { icon: siHtml5, name: "HTML" },
  { icon: siCss, name: "CSS" },
];

// ---------------------------------------------------------------------------
// Realce de SQL simples (o código é nosso, não vem do usuário)
// ---------------------------------------------------------------------------
function highlightSql(code: string) {
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const kw = /\b(create|function|returns|language|security|invoker|as|begin|end|insert|into|select|from|cross|join|where|and|on|conflict|do|nothing|default|int|uuid)\b/g;
  return code
    .split("\n")
    .map((line) => {
      const ci = line.indexOf("--");
      const body = ci >= 0 ? line.slice(0, ci) : line;
      const comment = ci >= 0 ? `<span class="tok-c">${esc(line.slice(ci))}</span>` : "";
      const html = esc(body)
        .replace(/'[^']*'/g, (m) => `<span class="tok-s">${m}</span>`)
        .replace(/\b(\d+)\b/g, '<span class="tok-n">$1</span>')
        .replace(kw, '<span class="tok-k">$1</span>')
        .replace(/\b(generate_subscription_charges|subscription_due_date|generate_series)\b/g, '<span class="tok-f">$1</span>');
      return html + comment;
    })
    .join("\n");
}

// ---------------------------------------------------------------------------
// Peças
// ---------------------------------------------------------------------------
const navItems = [
  { href: "#projetos", label: "Projetos" },
  { href: "#como-construo", label: "Como construo" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#contato", label: "Contato" },
];

function SectionTitle({ eyebrow, title, id, text }: { eyebrow: string; title: ReactNode; id: string; text?: string }) {
  return (
    <div className="mb-12 max-w-3xl" data-reveal>
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-accent-400 uppercase">
        <span className="h-px w-8 bg-gradient-to-r from-accent-500 to-transparent" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

function BrowserFrame({ src, alt, url, sizes, priority }: { src: Project["cover"]; alt: string; url?: string; sizes: string; priority?: boolean }) {
  if (!src) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,.85)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.04] px-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {url && <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[0.7rem] text-muted">{url}</span>}
      </div>
      <Image src={src} alt={alt} sizes={sizes} placeholder="blur" priority={priority} className="h-auto w-full" />
    </div>
  );
}

function ProjectCase({ p, index }: { p: Project; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <article data-reveal data-spotlight className="surface overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs tracking-[0.18em] text-accent-400 uppercase">
          <span className="text-muted">0{index + 1} /</span> {p.kind}
        </p>
        <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-muted">{p.year}</span>
      </div>

      <div className={`grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        {p.cover ? (
          <div className="group relative pr-[13%] pb-[8%]">
            <div className="transition duration-700 group-hover:-translate-y-1.5">
              <BrowserFrame src={p.cover} alt={`Tela do projeto ${p.name}`} url={p.url?.label} sizes="(min-width: 1024px) 620px, 92vw" priority={index === 0} />
            </div>
            {p.mobile && (
              <div className="absolute right-0 bottom-0 w-[25%] rounded-[1.4rem] bg-gradient-to-b from-[#2b2e38] to-[#0b0d12] p-[2.4%] shadow-[0_24px_60px_rgba(0,0,0,.75)] ring-1 ring-white/10 transition duration-700 group-hover:translate-y-1.5">
                <Image src={p.mobile} alt={`${p.name} no celular`} sizes="160px" placeholder="blur" className="h-auto w-full rounded-[1.05rem]" />
              </div>
            )}
          </div>
        ) : (
          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-accent-600/25 via-ink-850 to-ink-900">
            <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
            <div className="relative text-center">
              {p.logo ? (
                <Image src={p.logo} alt={`Logo do ${p.name}`} sizes="96px" className="mx-auto h-auto w-20 drop-shadow-[0_0_30px_rgba(79,125,255,.45)] sm:w-24" />
              ) : (
                <GraduationCap className="mx-auto size-10 text-accent-400" />
              )}
              <p className="mt-4 font-display text-3xl font-semibold tracking-tight">{p.name}</p>
              <p className="mt-1 font-mono text-xs tracking-[0.2em] text-muted uppercase">Trabalho de Conclusão de Curso</p>
            </div>
          </div>
        )}

        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
          <p className="mt-4 leading-relaxed text-fg/85">{p.summary}</p>

          {p.features.length > 0 && (
            <ul className="mt-6 grid gap-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-fg/90">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-accent-400">
                    <Check className="size-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          {p.stack.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[0.72rem] text-fg/80">
                  {s}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {p.url && (
              <a
                href={p.url.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex h-11 items-center gap-2 rounded-full bg-accent-600 px-5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(79,125,255,.7)] transition hover:-translate-y-0.5 hover:bg-accent-500"
              >
                Ver projeto no ar
                <ArrowUpRight className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}
            {p.note && <p className="text-xs text-muted">{p.note}</p>}
          </div>
        </div>
      </div>

      {/* Estudo de caso */}
      <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3">
        {[
          ["Desafio", p.challenge],
          ["Solução", p.solution],
          ["Resultado", p.result],
        ].map(([k, v]) => (
          <div key={k} className="bg-ink-900/95 p-5">
            <dt className="font-mono text-[0.7rem] tracking-[0.2em] text-accent-400 uppercase">{k}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-fg/85">{v}</dd>
          </div>
        ))}
      </dl>

      {p.gallery && p.gallery.length > 0 && (
        <div className={`mt-8 grid gap-5 ${p.gallery.length > 1 ? "sm:grid-cols-2" : "sm:mx-auto sm:max-w-2xl"}`}>
          {p.gallery.map((g) => (
            <figure key={g.caption}>
              <BrowserFrame src={g.src} alt={`${p.name}: ${g.caption}`} url={p.url?.label} sizes="(min-width: 640px) 45vw, 92vw" />
              <figcaption className="mt-2.5 text-center text-xs text-muted">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Página
// ---------------------------------------------------------------------------
export default function Home() {
  const paletteItems: PaletteItem[] = [
    ...projects.map((p) => ({ id: `p-${p.slug}`, label: `Projeto: ${p.name}`, group: "Navegar" as const, href: "#projetos" })),
    { id: "n-como", label: "Como eu construo", group: "Navegar", href: "#como-construo" },
    { id: "n-traj", label: "Formação e experiência", group: "Navegar", href: "#trajetoria" },
    { id: "n-cont", label: "Contato", group: "Navegar", href: "#contato" },
    { id: "a-copy", label: "Copiar e-mail", group: "Ações", hint: profile.email, copy: profile.email },
    { id: "a-cv", label: "Baixar currículo (PDF)", group: "Ações", href: CV_URL, download: true },
    { id: "l-gh", label: "GitHub", group: "Links", hint: "mateusmelozz", href: profile.github, external: true },
    { id: "l-li", label: "LinkedIn", group: "Links", href: profile.linkedin, external: true },
    { id: "l-ermax", label: "ERMAX", group: "Links", hint: "ermax.com.br", href: profile.company.url, external: true },
  ];

  return (
    <>
      <Effects />
      <CommandPalette items={paletteItems} />

      {/* Topo */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
        <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#inicio" className="flex items-center gap-2.5 font-display font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-cyan-glow font-mono text-[0.8rem] text-ink-950">MM</span>
            <span className="hidden sm:inline">Mateus Melo</span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-muted lg:flex">
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5">
            <PaletteButton />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex size-9 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg">
              <BrandIcon icon={siGithub} className="size-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex size-9 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg">
              <LinkedInIcon className="size-[17px]" />
            </a>
          </div>
        </nav>
      </header>

      <main id="inicio">
        {/* Abertura */}
        <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:min-h-[100svh] lg:pb-28">
          <div aria-hidden className="absolute inset-0 opacity-70">
            <NetworkCanvas />
          </div>
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div aria-hidden className="absolute -top-48 left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[150px]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="fade-up inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-1.5 font-mono text-xs tracking-[0.14em] text-emerald-200 uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Disponível para projetos
              </p>
              <h1 className="fade-up mt-7 font-display text-5xl leading-[0.98] font-semibold tracking-[-0.045em] [animation-delay:80ms] sm:text-7xl">
                {profile.name}
                <span className="text-gradient mt-3 block pb-1">{profile.role}</span>
              </h1>
              <p className="fade-up mt-7 max-w-xl text-lg leading-relaxed text-fg/85 [animation-delay:160ms] sm:text-xl">{profile.headline}</p>
              <p className="fade-up mt-4 max-w-xl leading-relaxed text-muted [animation-delay:200ms]">{profile.intro}</p>
              <div className="fade-up mt-9 flex flex-wrap items-center gap-3 [animation-delay:260ms]">
                <a href="#projetos" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-600 px-6 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(79,125,255,.85)] transition hover:-translate-y-0.5 hover:bg-accent-500">
                  Ver projetos
                </a>
                <a href={CV_URL} download className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 text-sm font-medium transition hover:bg-white/[0.07]">
                  <Download className="size-4" /> Baixar currículo
                </a>
              </div>
              <p className="fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted [animation-delay:320ms]">
                <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" /> {profile.location}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="size-4" /> Co-fundador da{" "}
                  <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-white/20 underline-offset-4 hover:decoration-accent-400">
                    {profile.company.name}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5"><GraduationCap className="size-4" /> Ciência da Computação</span>
              </p>
            </div>

            <div className="fade-up [animation-delay:300ms]">
              <Terminal lines={terminal} />
            </div>
          </div>
        </section>

        {/* Números */}
        <section aria-label="Números" className="relative border-y border-white/[0.06] bg-ink-900/40">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <div key={h.label} data-reveal className={`px-5 py-8 ${i % 2 === 1 ? "border-l border-white/[0.06]" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-white/[0.06] lg:border-t-0" : ""}`}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-gradient font-display text-4xl font-semibold tracking-tight sm:text-5xl">{h.value}</dd>
                <dd className="mt-2 text-sm text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Projetos */}
        <section aria-labelledby="projetos-title" id="projetos" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              id="projetos-title"
              eyebrow="Projetos selecionados"
              title={<>Projetos reais, <span className="text-gradient">no ar.</span></>}
              text="Do levantamento de requisitos ao deploy — cada projeto com o desafio, a solução e o resultado."
            />
            <div className="space-y-10">
              {projects.map((p, i) => (
                <ProjectCase key={p.slug} p={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Como eu construo */}
        <section aria-labelledby="como-title" id="como-construo" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="como-title" eyebrow="Como eu construo" title={<>Engenharia por trás <span className="text-gradient">das telas.</span></>} />
            <div className="grid gap-5 lg:grid-cols-3">
              <div data-reveal data-spotlight className="surface overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-3">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
                  <span className="truncate font-mono text-xs text-muted">{codeSample.file}</span>
                  <span className="rounded border border-white/10 px-1.5 font-mono text-[0.65rem] text-muted uppercase">{codeSample.lang}</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[0.78rem] leading-relaxed text-fg/85">
                  <code dangerouslySetInnerHTML={{ __html: highlightSql(codeSample.code) }} />
                </pre>
                <p className="border-t border-white/[0.07] px-5 py-3 text-xs text-muted">
                  Trecho real (simplificado) do sistema financeiro da ERMAX — mensalidades geradas automaticamente no banco, sem duplicar cobranças.
                </p>
              </div>
              {practices.map((pr, i) => (
                <div key={pr.title} data-reveal data-spotlight className="surface rounded-2xl p-6">
                  <p className="font-mono text-xs text-accent-400">0{i + 1}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">{pr.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pr.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tecnologias */}
        <section aria-label="Tecnologias" className="marquee-wrap overflow-hidden border-y border-white/[0.06] bg-ink-900/40 py-10 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="marquee flex w-max items-center gap-12">
            {[...stackIcons, ...stackIcons].map((s, i) => (
              <li key={`${s.name}-${i}`} className="flex items-center gap-3 text-muted transition-colors hover:text-fg" aria-hidden={i >= stackIcons.length}>
                <BrandIcon icon={s.icon} className="size-6" />
                <span className="font-mono text-sm whitespace-nowrap">{s.name}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Trajetória + competências */}
        <section aria-labelledby="trajetoria-title" id="trajetoria" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionTitle id="trajetoria-title" eyebrow="Trajetória" title="Formação e experiência" />
              <ol className="relative space-y-5 border-l border-white/10 pl-8">
                {timeline.map((t) => (
                  <li key={t.title} className="relative" data-reveal>
                    <span aria-hidden className="absolute top-6 -left-[37px] size-3 rounded-full border-2 border-ink-950 bg-accent-500 shadow-[0_0_0_4px_rgba(79,125,255,.18)]" />
                    <div data-spotlight className="surface rounded-2xl p-6">
                      <p className="font-mono text-xs tracking-[0.16em] text-accent-400 uppercase">{t.period}</p>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{t.title}</h3>
                      <p className="text-fg/80">{t.place}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div id="competencias">
              <SectionTitle id="competencias-title" eyebrow="Competências" title="Com o que eu trabalho" />
              <div className="space-y-5">
                {skills.map((s) => (
                  <div key={s.group} data-reveal data-spotlight className="surface rounded-2xl p-6">
                    <h3 className="font-display text-base font-semibold">{s.group}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.items.map((i) => (
                        <li key={i} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-sm text-fg/85">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section aria-labelledby="contato-title" id="contato" className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-6xl px-5">
            <div data-reveal className="surface relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-24">
              <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
              <div aria-hidden className="absolute -bottom-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent-600/30 blur-[120px]" />
              <div className="relative">
                <p className="font-mono text-xs tracking-[0.22em] text-accent-400 uppercase">Contato</p>
                <h2 id="contato-title" className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
                  Vamos construir algo <span className="text-gradient">juntos?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg text-muted">Aberto a projetos, parcerias e oportunidades na área de desenvolvimento.</p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <a href={`mailto:${profile.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-600 px-6 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(79,125,255,.85)] transition hover:-translate-y-0.5 hover:bg-accent-500">
                    <Mail className="size-4" /> Enviar e-mail
                  </a>
                  <CopyEmail email={profile.email} />
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium transition hover:bg-white/5">
                    <LinkedInIcon className="size-4" /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium transition hover:bg-white/5">
                    <BrandIcon icon={siGithub} className="size-4" /> GitHub
                  </a>
                </div>
                <p className="mt-6 font-mono text-xs text-muted">{profile.email}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row">
          <p>© 2026 {profile.fullName}</p>
          <p className="flex items-center gap-2 font-mono text-xs">
            Next.js · TypeScript · Vercel <span className="text-white/20">|</span>
            <span>
              Pressione <kbd className="rounded border border-white/10 px-1">Ctrl K</kbd>
            </span>
          </p>
        </div>
      </footer>
    </>
  );
}

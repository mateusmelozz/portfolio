import { ArrowUpRight, Briefcase, Check, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { highlights, profile, projects, skills, timeline, type Project } from "@/content/profile";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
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

const navItems = [
  { href: "#projetos", label: "Projetos" },
  { href: "#trajetoria", label: "Trajetória" },
  { href: "#competencias", label: "Competências" },
  { href: "#contato", label: "Contato" },
];

function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: ReactNode; id: string }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs tracking-[0.22em] text-accent-400 uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function BrowserFrame({ src, alt, url, sizes }: { src: Project["cover"]; alt: string; url?: string; sizes: string }) {
  if (!src) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.04] px-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {url && <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[0.7rem] text-muted">{url}</span>}
      </div>
      <Image src={src} alt={alt} sizes={sizes} placeholder="blur" className="h-auto w-full" />
    </div>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <article className="surface relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
      <div className={`grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        {/* Imagens */}
        {p.cover ? (
          <div className="relative pr-[13%] pb-[8%]">
            <BrowserFrame src={p.cover} alt={`Tela do projeto ${p.name}`} url={p.url?.label} sizes="(min-width: 1024px) 620px, 92vw" />
            {p.mobile && (
              <div className="absolute right-0 bottom-0 w-[25%] rounded-[1.4rem] bg-gradient-to-b from-[#2b2e38] to-[#0b0d12] p-[2.4%] shadow-[0_24px_60px_rgba(0,0,0,.75)] ring-1 ring-white/10">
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

        {/* Texto */}
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-accent-400 uppercase">
            {p.kind} · {p.year}
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
          <p className="mt-4 leading-relaxed text-fg/85">{p.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <strong className="font-medium text-fg/90">Meu papel:</strong> {p.role}
          </p>

          {p.features.length > 0 && (
            <ul className="mt-6 space-y-2.5">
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
                <li key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.72rem] text-fg/80">
                  {s}
                </li>
              ))}
            </ul>
          )}

          {p.url && (
            <a
              href={p.url.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-accent-600 px-5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(79,125,255,.7)] transition hover:-translate-y-0.5 hover:bg-accent-500"
            >
              Ver projeto no ar
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          {p.note && <p className="mt-4 text-xs text-muted">{p.note}</p>}
        </div>
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <div className={`mt-10 grid gap-5 ${p.gallery.length > 1 ? "sm:grid-cols-2" : "sm:mx-auto sm:max-w-2xl"}`}>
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

export default function Home() {
  return (
    <>
      {/* Topo */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink-950/75 backdrop-blur-xl">
        <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" className="font-display text-lg font-semibold tracking-tight">
            Mateus<span className="text-accent-400">.</span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex size-9 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg">
              <GitHubIcon className="size-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex size-9 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-fg">
              <LinkedInIcon className="size-[17px]" />
            </a>
          </div>
        </nav>
      </header>

      <main id="inicio">
        {/* Abertura */}
        <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div aria-hidden className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent-600/20 blur-[140px]" />
          <div className="relative mx-auto max-w-6xl px-5">
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs tracking-[0.16em] text-fg/80 uppercase">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              Disponível para projetos
            </p>
            <h1 className="fade-up mt-7 font-display text-5xl leading-[1.02] font-semibold tracking-[-0.04em] [animation-delay:80ms] sm:text-7xl">
              {profile.name}
              <span className="text-gradient mt-2 block">{profile.role}</span>
            </h1>
            <p className="fade-up mt-7 max-w-2xl text-lg leading-relaxed text-fg/85 [animation-delay:160ms] sm:text-xl">{profile.headline}</p>
            <p className="fade-up mt-4 max-w-2xl leading-relaxed text-muted [animation-delay:200ms]">{profile.intro}</p>
            <div className="fade-up mt-9 flex flex-wrap items-center gap-3 [animation-delay:260ms]">
              <a href="#projetos" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-600 px-6 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(79,125,255,.8)] transition hover:-translate-y-0.5 hover:bg-accent-500">
                Ver projetos
              </a>
              <a href={`mailto:${profile.email}`} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition hover:bg-white/5">
                <Mail className="size-4" /> Fale comigo
              </a>
            </div>
            <p className="fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted [animation-delay:320ms]">
              <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" /> {profile.location}</span>
              <span className="inline-flex items-center gap-1.5"><Briefcase className="size-4" /> Co-fundador da <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-accent-300">{profile.company.name}</a></span>
              <span className="inline-flex items-center gap-1.5"><GraduationCap className="size-4" /> Ciência da Computação</span>
            </p>

            <dl className="fade-up mt-16 grid max-w-3xl grid-cols-1 gap-4 [animation-delay:380ms] sm:grid-cols-3">
              {highlights.map((h) => (
                <div key={h.label} className="surface rounded-2xl px-5 py-4">
                  <dt className="sr-only">{h.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight">{h.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Projetos */}
        <section aria-labelledby="projetos-title" id="projetos" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="projetos-title" eyebrow="Projetos" title={<>Projetos reais, <span className="text-gradient">no ar.</span></>} />
            <div className="space-y-8">
              {projects.map((p, i) => (
                <ProjectCard key={p.slug} p={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Trajetória */}
        <section aria-labelledby="trajetoria-title" id="trajetoria" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="trajetoria-title" eyebrow="Trajetória" title="Formação e experiência" />
            <ol className="relative space-y-6 border-l border-white/10 pl-8">
              {timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span aria-hidden className="absolute top-2 -left-[37px] size-3 rounded-full border-2 border-ink-950 bg-accent-500 shadow-[0_0_0_4px_rgba(79,125,255,.18)]" />
                  <div className="surface rounded-2xl p-6">
                    <p className="font-mono text-xs tracking-[0.16em] text-accent-400 uppercase">{t.period}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{t.title}</h3>
                    <p className="text-fg/80">{t.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Competências */}
        <section aria-labelledby="competencias-title" id="competencias" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="competencias-title" eyebrow="Competências" title="Com o que eu trabalho" />
            <div className="grid gap-5 sm:grid-cols-2">
              {skills.map((s) => (
                <div key={s.group} className="surface rounded-2xl p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Sparkles className="size-4 text-accent-400" /> {s.group}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <li key={i} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-fg/85">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section aria-labelledby="contato-title" id="contato" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="surface relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
              <div aria-hidden className="absolute -bottom-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent-600/25 blur-[120px]" />
              <div className="relative">
                <p className="font-mono text-xs tracking-[0.22em] text-accent-400 uppercase">Contato</p>
                <h2 id="contato-title" className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                  Vamos construir algo <span className="text-gradient">juntos?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-muted">Aberto a projetos, parcerias e oportunidades na área de desenvolvimento.</p>
                <div className="mt-9 flex flex-wrap justify-center gap-3">
                  <a href={`mailto:${profile.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-600 px-6 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-accent-500">
                    <Mail className="size-4" /> {profile.email}
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition hover:bg-white/5">
                    <LinkedInIcon className="size-4" /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition hover:bg-white/5">
                    <GitHubIcon className="size-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row">
          <p>© 2026 {profile.fullName}</p>
          <p>
            Feito com Next.js · <a href="#inicio" className="hover:text-fg">voltar ao topo ↑</a>
          </p>
        </div>
      </footer>
    </>
  );
}

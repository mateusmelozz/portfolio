"use client";

import { useEffect, useState } from "react";

export interface TerminalLine {
  cmd: string;
  out: string[];
}

/**
 * Terminal que "digita" comandos e mostra as respostas.
 * Sem JavaScript ou com "reduzir movimento", tudo aparece pronto de uma vez.
 */
export function Terminal({ lines, title = "mateus@portfolio: ~" }: { lines: TerminalLine[]; title?: string }) {
  // step = quantos comandos já terminaram; typed = caracteres do comando atual
  const [step, setStep] = useState(lines.length);
  const [typed, setTyped] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Começa a "digitar" logo depois de montar (sem JS, o conteúdo já aparece pronto).
    const t = setTimeout(() => {
      setStep(0);
      setTyped(0);
      setStarted(true);
    }, 250);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started || step >= lines.length) return;
    const cmd = lines[step]!.cmd;
    if (typed < cmd.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), 38 + Math.random() * 40);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setTyped(0);
    }, 420);
    return () => clearTimeout(t);
  }, [started, step, typed, lines]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/85 shadow-[0_40px_100px_-30px_rgba(0,0,0,.9),0_0_0_1px_rgba(79,125,255,.08)] backdrop-blur-xl">
      <div className="flex h-10 items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-4">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="min-h-[19rem] p-5 font-mono text-[0.8rem] leading-relaxed sm:text-[0.85rem]" aria-label="Apresentação em formato de terminal">
        {lines.map((l, i) => {
          if (i > step) return null;
          const current = i === step;
          return (
            <div key={l.cmd} className="mb-3 last:mb-0">
              <p>
                <span className="text-emerald-400">➜</span> <span className="text-cyan-glow">~</span>{" "}
                <span className="text-fg">{current ? l.cmd.slice(0, typed) : l.cmd}</span>
                {current && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent-400" />}
              </p>
              {!current &&
                l.out.map((o) => (
                  <p key={o} className="pl-4 text-muted" dangerouslySetInnerHTML={{ __html: o }} />
                ))}
            </div>
          );
        })}
        {step >= lines.length && (
          <p>
            <span className="text-emerald-400">➜</span> <span className="text-cyan-glow">~</span>{" "}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent-400" />
          </p>
        )}
      </div>
    </div>
  );
}

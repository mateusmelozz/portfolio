"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Efeitos globais leves:
 * - "spotlight": a borda/fundo dos cards com [data-spotlight] acompanha o mouse;
 * - "reveal": elementos com [data-reveal] aparecem ao entrar na tela.
 * Sem JavaScript, tudo continua visível (a classe .js só é colocada aqui).
 */
export function Effects() {
  useEffect(() => {
    document.documentElement.classList.add("js");

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);
  return null;
}

/** Botão "copiar e-mail" com confirmação. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium transition hover:bg-white/5"
      aria-live="polite"
    >
      {done ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
      {done ? "E-mail copiado!" : "Copiar e-mail"}
    </button>
  );
}

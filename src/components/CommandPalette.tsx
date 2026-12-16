"use client";

import { ArrowRight, Command, Copy, Download, ExternalLink, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface PaletteItem {
  id: string;
  label: string;
  group: "Navegar" | "Ações" | "Links";
  hint?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  copy?: string;
}

/** Paleta de comandos (Ctrl+K / ⌘K): navega pelas seções, copia o e-mail e abre os links. */
export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(t)) : items;
  }, [q, items]);

  const show = useCallback(() => {
    setQ("");
    setActive(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, [show]);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);

  const run = async (item: PaletteItem) => {
    dialog.current?.close();
    if (item.copy) {
      try {
        await navigator.clipboard.writeText(item.copy);
        setToast("E-mail copiado!");
      } catch {
        setToast(item.copy);
      }
      setTimeout(() => setToast(null), 2200);
      return;
    }
    if (!item.href) return;
    if (item.external || item.download) {
      const a = document.createElement("a");
      a.href = item.href;
      if (item.download) a.download = "";
      else {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.click();
    } else {
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", item.href);
    }
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      void run(filtered[active]!);
    }
  };

  const icon = (i: PaletteItem) =>
    i.copy ? <Copy className="size-4" /> : i.download ? <Download className="size-4" /> : i.external ? <ExternalLink className="size-4" /> : <ArrowRight className="size-4" />;

  return (
    <>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-ink-850/95 p-0 text-fg shadow-[0_40px_120px_rgba(0,0,0,.8)] outline-none backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        aria-label="Paleta de comandos"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
          <Search className="size-4 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Digite um comando ou procure…"
            className="h-14 flex-1 bg-transparent text-[0.95rem] outline-none placeholder:text-muted"
            aria-label="Buscar comando"
          />
          <kbd className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">ESC</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">Nada encontrado.</li>}
          {filtered.map((item, idx) => {
            const header = idx === 0 || filtered[idx - 1]!.group !== item.group;
            return (
              <li key={item.id}>
                {header && <p className="px-3 pt-3 pb-1.5 font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">{item.group}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === active}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => void run(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${idx === active ? "bg-accent-500/15 text-fg" : "text-fg/80"}`}
                >
                  <span className={idx === active ? "text-accent-400" : "text-muted"}>{icon(item)}</span>
                  <span className="flex-1">{item.label}</span>
                  {item.hint && <span className="font-mono text-xs text-muted">{item.hint}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5 font-mono text-[0.68rem] text-muted">
          <span>↑↓ navegar · ↵ abrir</span>
          <span className="inline-flex items-center gap-1">
            <Command className="size-3" /> K para abrir de qualquer lugar
          </span>
        </div>
      </dialog>
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-white/10 bg-ink-800/95 px-5 py-2.5 text-sm shadow-xl backdrop-blur">
          {toast}
        </div>
      )}
    </>
  );
}

/** Botão que abre a paleta (para quem não usa o atalho). */
export function PaletteButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-palette"))}
      className={`inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pr-2 pl-3 text-sm text-muted transition hover:border-white/20 hover:text-fg ${className}`}
      aria-label="Abrir paleta de comandos (Ctrl+K)"
    >
      <Search className="size-3.5" />
      <span className="hidden sm:inline">Buscar</span>
      <kbd className="rounded border border-white/10 px-1.5 font-mono text-[0.65rem]">Ctrl K</kbd>
    </button>
  );
}

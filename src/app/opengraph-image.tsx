import { ImageResponse } from "next/og";

export const alt = "Mateus Melo — Desenvolvedor Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem que aparece ao compartilhar o link (LinkedIn, WhatsApp etc.). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(circle at 75% 0%, rgba(79,125,255,.45), transparent 55%), #05060a",
          color: "#f3f5fa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg,#4f7dff,#35d4ff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#05060a",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            MM
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, color: "#a7f3d0", border: "1px solid rgba(52,211,153,.3)", borderRadius: 999, padding: "8px 18px" }}>
            ● disponível para projetos
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Mateus Melo</div>
          <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -2, marginTop: 10, color: "#7fa3ff" }}>Desenvolvedor Full Stack</div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#9ba3b4" }}>Next.js · React · TypeScript · Supabase · PostgreSQL · Vercel</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9ba3b4" }}>
          <span>Co-fundador da ERMAX · Ciência da Computação</span>
          <span style={{ color: "#f3f5fa" }}>mateus-melo.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}

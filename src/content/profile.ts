import type { StaticImageData } from "next/image";
import ermaxCelular from "@/assets/projetos/ermax-celular.webp";
import ermaxCli from "@/assets/projetos/ermax-cli.webp";
import ermaxFin from "@/assets/projetos/ermax-fin.webp";
import ermaxMens from "@/assets/projetos/ermax-mens.webp";
import ermaxSite from "@/assets/projetos/ermax-site.webp";
import ermaxSolucoes from "@/assets/projetos/ermax-solucoes.webp";
import hosteeLogo from "@/assets/projetos/hostee-logo.png";
import rsCelular from "@/assets/projetos/rs-parfum-inicio-celular.webp";
import rsInicio from "@/assets/projetos/rs-parfum-inicio.webp";
import rsProduto from "@/assets/projetos/rs-parfum-produto.webp";

/** Tudo o que aparece no portfólio fica aqui — edite este arquivo, não os componentes. */
export const profile = {
  name: "Mateus Melo",
  fullName: "Mateus Melo dos Santos",
  role: "Desenvolvedor Full Stack",
  location: "São Paulo, SP",
  headline: "Crio sites, e-commerces e sistemas web que resolvem problemas reais de negócios.",
  intro:
    "Sou co-fundador da ERMAX e estudante de Ciência da Computação. Cuido do ciclo completo de um projeto: entendo o problema do cliente, desenho a solução, desenvolvo, coloco no ar e dou manutenção.",
  email: "mateussmeloo07@gmail.com",
  linkedin: "https://www.linkedin.com/in/mateus-melo-9476a63a7",
  github: "https://github.com/mateusmelozz",
  company: { name: "ERMAX", url: "https://www.ermax.com.br" },
};

export const highlights = [
  { value: "4", label: "projetos desenvolvidos" },
  { value: "+1.600", label: "produtos em um e-commerce entregue" },
  { value: "+50", label: "testes automatizados de banco de dados" },
  { value: "3 anos", label: "de formação técnica em informática" },
];

/** Linhas do terminal animado da abertura (HTML simples permitido nas respostas). */
export const terminal = [
  { cmd: "whoami", out: ['<span class="text-fg">Mateus Melo</span> — Desenvolvedor Full Stack'] },
  { cmd: "cat stack.txt", out: ["Next.js · React · TypeScript · Tailwind CSS", "Supabase · PostgreSQL · Node.js · Vercel"] },
  { cmd: "ls projetos/", out: ['<span class="text-accent-300">rs-parfum/</span>  <span class="text-accent-300">ermax-site/</span>  <span class="text-accent-300">ermax-financeiro/</span>  <span class="text-accent-300">hostee/</span>'] },
  { cmd: "status", out: ['<span class="text-emerald-400">●</span> disponível para projetos e oportunidades'] },
];

export interface Project {
  slug: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  role: string;
  features: string[];
  stack: string[];
  url?: { href: string; label: string };
  cover?: StaticImageData;
  logo?: StaticImageData;
  mobile?: StaticImageData;
  gallery?: { src: StaticImageData; caption: string }[];
  note?: string;
  challenge: string;
  solution: string;
  result: string;
}

export const projects: Project[] = [
  {
    slug: "rs-parfum",
    name: "RS Parfum",
    kind: "E-commerce · Cliente da ERMAX",
    year: "2026",
    summary:
      "Loja virtual de perfumes nacionais e importados com visual de alto padrão. O cliente encontra a fragrância, escolhe o tamanho e finaliza a compra pelo celular ou computador; a loja administra produtos, preços e pedidos por um painel próprio.",
    role: "Desenvolvimento completo: interface, catálogo, checkout, área do cliente, painel administrativo, banco de dados e publicação.",
    features: [
      "Catálogo com +1.600 perfumes, busca e filtros",
      "Página de produto com variações de tamanho",
      "Sacola e checkout em etapas",
      "Área do cliente e favoritos",
      "Painel administrativo com importação de catálogo",
      "Cálculo de frete integrado",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    url: { href: "https://www.rsparfum.com.br", label: "rsparfum.com.br" },
    challenge: "Vender on-line um catálogo grande — mais de 1.600 perfumes e 150 marcas — com uma experiência à altura de uma perfumaria premium.",
    solution: "E-commerce sob medida: busca e filtros, tamanhos do mesmo perfume agrupados, checkout em etapas, frete integrado e um painel para a loja administrar produtos e preços.",
    result: "Loja no ar em rsparfum.com.br, com catálogo completo e gestão feita pela própria cliente.",
    cover: rsInicio,
    mobile: rsCelular,
    gallery: [{ src: rsProduto, caption: "Página de produto" }],
  },
  {
    slug: "ermax-site",
    name: "ERMAX — Site institucional",
    kind: "Site · Empresa própria",
    year: "2026",
    summary:
      "Site da minha empresa, pensado para gerar contatos: apresenta as soluções, mostra demonstrações interativas e capta pedidos de orçamento direto no banco de dados.",
    role: "Design, desenvolvimento, SEO, formulário de captação com proteção anti-spam e painel administrativo.",
    features: [
      "Design premium e 100% responsivo",
      "Demonstrações interativas das soluções",
      "Formulário de contato salvo no banco com validação",
      "SEO técnico: metadados, sitemap e dados estruturados",
      "Painel administrativo protegido",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "Vercel"],
    url: { href: "https://www.ermax.com.br", label: "ermax.com.br" },
    challenge: "Apresentar uma empresa nova com credibilidade e transformar visitas em pedidos de orçamento.",
    solution: "Site com demonstrações interativas, SEO técnico e formulário integrado ao banco de dados, com validação no servidor e proteção anti-spam.",
    result: "Canal de captação no ar em ermax.com.br, com painel administrativo para acompanhar os contatos.",
    cover: ermaxSite,
    mobile: ermaxCelular,
    gallery: [{ src: ermaxSolucoes, caption: "Seção de soluções" }],
  },
  {
    slug: "ermax-financeiro",
    name: "ERMAX — Sistema de gestão financeira",
    kind: "Sistema web · Uso interno",
    year: "2026",
    summary:
      "Módulo financeiro do painel da ERMAX: registra vendas e mensalidades, acompanha o que entra e o que está atrasado, calcula custos e lucro por projeto e divide o resultado entre os sócios.",
    role: "Modelagem do banco, regras de negócio em SQL, segurança por linha (RLS), telas, testes e alertas automáticos.",
    features: [
      "Vendas com parcelas e mensalidades recorrentes geradas automaticamente",
      "Painel de recebimentos, atrasos e calendário",
      "Custos e lucro por projeto e por mês",
      "Lembretes de cobrança pelo WhatsApp e e-mail diário",
      "Banco testado com testes automatizados em SQL",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "SQL", "Zod", "Vercel Cron"],
    challenge: "Controlar vendas parceladas, mensalidades, custos e a divisão de lucro entre sócios — sem depender de planilhas.",
    solution: "Regras de negócio direto no PostgreSQL, segurança por linha (RLS), geração automática das mensalidades e alertas diários de cobrança.",
    result: "Visão em tempo real do que entra, do que está atrasado e do lucro de cada projeto, com mais de 50 testes automatizados no banco.",
    cover: ermaxFin,
    gallery: [
      { src: ermaxMens, caption: "Mensalidades" },
      { src: ermaxCli, caption: "Detalhe do cliente" },
    ],
    note: "Telas com dados ilustrativos.",
  },
  {
    slug: "hostee",
    name: "Hostee",
    logo: hosteeLogo,
    challenge: "Facilitar o agendamento de serviços oferecidos por várias empresas diferentes.",
    solution: "Uma plataforma única em que cada empresa publica seus serviços e horários e o cliente agenda on-line.",
    result: "Projeto apresentado como Trabalho de Conclusão de Curso, concluindo a formação técnica em 2025.",
    kind: "TCC · Técnico em Informática",
    year: "2025",
    summary:
      "Plataforma de agendamento on-line que reúne várias empresas em um só site: cada empresa divulga seus serviços e horários, e o cliente escolhe onde e quando quer ser atendido. Desenvolvido como Trabalho de Conclusão de Curso do Ensino Médio Técnico em Informática no Colégio Cruzeiro do Sul.",
    role: "Projeto de conclusão do curso técnico.",
    features: [
      "Várias empresas em uma única plataforma",
      "Agendamento on-line de serviços pelo cliente",
    ],
    stack: [],
  },
];

export const timeline = [
  {
    period: "Out 2026 — atual",
    title: "Co-fundador e Desenvolvedor Full Stack",
    place: "ERMAX",
    text: "Empresa de tecnologia que cria sites, e-commerces, agendamento on-line e sistemas de gestão para pequenas e médias empresas.",
  },
  {
    period: "2026 — atual",
    title: "Bacharelado em Ciência da Computação",
    place: "Universidade Cruzeiro do Sul",
    text: "Cursando — 3º semestre em 2027.",
  },
  {
    period: "2023 — 2025",
    title: "Ensino Médio Técnico em Informática",
    place: "Colégio Cruzeiro do Sul",
    text: "Formação técnica de 3 anos integrada ao ensino médio. TCC: Hostee.",
  },
];

export const skills = [
  { group: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML e CSS", "Framer Motion"] },
  { group: "Back-end e dados", items: ["Node.js", "Supabase", "PostgreSQL", "SQL", "Segurança RLS", "Zod", "APIs REST"] },
  { group: "Ferramentas", items: ["Git e GitHub", "Vercel", "Playwright", "ESLint", "Desenvolvimento assistido por IA"] },
  { group: "Negócio", items: ["Levantamento de requisitos", "Atendimento ao cliente", "SEO", "UI/UX"] },
];

/** Seção "Como eu construo": práticas reais usadas nos projetos. */
export const practices = [
  { title: "Do problema ao deploy", text: "Entendo o negócio antes do código: requisitos, protótipo, desenvolvimento, publicação e manutenção — o ciclo completo." },
  { title: "Dados seguros e testados", text: "Regras de negócio no PostgreSQL, segurança por linha (RLS) e testes automatizados no banco antes de cada entrega." },
  { title: "Deploy contínuo", text: "GitHub conectado à Vercel: cada mudança aprovada vai para o ar automaticamente, com prévia para testar antes." },
  { title: "Performance e SEO", text: "Páginas geradas de forma estática, imagens otimizadas, metadados, sitemap e dados estruturados." },
  { title: "Responsivo de verdade", text: "Cada tela é verificada no celular e no computador — sem rolagem lateral e com toque confortável." },
  { title: "IA no fluxo de trabalho", text: "Uso ferramentas de IA para acelerar o desenvolvimento, sempre com revisão, testes e responsabilidade sobre o resultado." },
];

/** Trecho real (simplificado) do sistema financeiro da ERMAX. */
export const codeSample = {
  file: "supabase/migrations/0002_vendas_recebimentos_custos.sql",
  lang: "sql",
  code: `-- Gera as próximas mensalidades de cada cliente,
-- sem duplicar o que já existe (idempotente).
create function generate_subscription_charges(
  p_sale_id uuid default null,
  p_months_ahead int default 6
) returns int
language plpgsql security invoker as $$
begin
  insert into sale_installments (sale_id, number, due_date, amount_cents)
  select s.id, n + 1,
         subscription_due_date(s.recurring_start, n, s.due_day),
         s.total_cents
  from sales s
  cross join generate_series(0, 120) as n
  where s.billing_type = 'mensalidade'
    and s.recurring_active
  on conflict (sale_id, number) do nothing;
  ...
end $$;`,
};

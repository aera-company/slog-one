"use client";

import { useState } from "react";
import Image from "next/image";
import { SignatureProto } from "@/components/direcao/SignatureProto";
import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "@/content/symbol";
import { MONTHLY } from "@/data/demo";
import { MEDIA } from "@/content/media";

/* Prancha V02 · Soft industrial intelligence. Tokens locais (não afetam a V01). */
const T = { mineral: "#E7E7E3", soft: "#F5F5F2", paper: "#FBFBF9", titanium: "#C5C7C5", steel: "#6B6F6C", carbon: "#202221" };
const SIGNALS = [
  { id: "#FF5C00", label: "Laranja do logo", note: "matiz 22°, o do arquivo oficial" },
  { id: "#EF532C", label: "Signal do briefing", note: "matiz 12°, mais vermelho" },
];

export function Board() {
  const [signal, setSignal] = useState(SIGNALS[0].id);
  const [serif, setSerif] = useState(true);
  return (
    <main style={{ background: T.soft, color: T.carbon, ["--signal" as string]: signal }} className="min-h-screen pb-24">
      {/* controles */}
      <div className="sticky top-0 z-20 border-b" style={{ background: T.soft, borderColor: T.titanium }}>
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 text-sm md:px-10">
          <span className="font-medium">SLOG ONE V02 · prancha de direção</span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <span style={{ color: T.steel }}>Sinal</span>
            {SIGNALS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={signal === s.id}
                onClick={() => setSignal(s.id)}
                className="flex min-h-10 items-center gap-2 rounded-full border px-3"
                style={{ borderColor: signal === s.id ? T.carbon : T.titanium, background: signal === s.id ? T.paper : "transparent" }}
              >
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: s.id }} />
                {s.label}
              </button>
            ))}
            <span className="ml-3" style={{ color: T.steel }}>
              Acento
            </span>
            <button type="button" aria-pressed={serif} onClick={() => setSerif((v) => !v)} className="min-h-10 rounded-full border px-3" style={{ borderColor: T.titanium }}>
              {serif ? "Com serifa itálica" : "Só sem serifa"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1320px] flex-col gap-20 px-5 pt-14 md:px-10">
        {/* conceito */}
        <header>
          <Label>Conceito</Label>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.6rem,6.4vw,5.5rem)] font-light leading-[0.98] tracking-[-0.035em]">
            Soft industrial <Em serif={serif}>intelligence</Em>.
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed" style={{ color: T.steel }}>
            A operação é pesada, a gestão não precisa ser. Matéria em fotografia e filme, inteligência em superfícies minerais e tipografia leve, e um único sinal de cor.
          </p>
        </header>

        {/* paleta */}
        <section>
          <Label>01 · Cor</Label>
          <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["Mineral", T.mineral, T.carbon],
              ["Soft white", T.soft, T.carbon],
              ["Titanium", T.titanium, T.carbon],
              ["Steel", T.steel, "#fff"],
              ["Carbon", T.carbon, "#fff"],
              ["Signal", signal, T.carbon],
            ].map(([n, c, fg]) => (
              <div key={n} className="flex aspect-[4/3] flex-col justify-end rounded-[14px] border p-4" style={{ background: c, color: fg, borderColor: T.titanium }}>
                <span className="text-sm font-medium">{n}</span>
                <span className="text-xs opacity-80" style={{ fontFamily: "var(--font-geist-mono)" }}>
                  {c}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 rounded-[24px] border p-6 md:grid-cols-[auto_1fr] md:items-center" style={{ borderColor: T.titanium, background: T.paper }}>
            <svg viewBox={SYMBOL_VIEWBOX} className="h-28 w-28">
              <path d={SYMBOL_PIECES.orangeBody} fill="#ff5c00" />
              <path d={SYMBOL_PIECES.orangeArc} fill="#ff5c00" />
              <path d={SYMBOL_PIECES.blueBody} fill="#002dc3" />
              <path d={SYMBOL_PIECES.blueArc} fill="#002dc3" />
            </svg>
            <div>
              <p className="font-medium">O sinal ao lado do símbolo oficial</p>
              <p className="mt-1 max-w-[60ch] text-sm" style={{ color: T.steel }}>
                Troque o sinal na barra acima e compare com o laranja do símbolo. Minha recomendação é o laranja do logo. Com o signal do briefing, o logo deve aparecer só em uma cor.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full px-5 py-2.5 text-sm font-medium" style={{ background: signal, color: T.carbon }}>
                  Ação de sinal
                </span>
                <span className="rounded-full px-5 py-2.5 text-sm font-medium text-white" style={{ background: T.carbon }}>
                  Conheça a solução
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <span className="h-2 w-2 rounded-full" style={{ background: signal }} /> 2 treinamentos vencidos
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* tipografia */}
        <section>
          <Label>02 · Tipografia</Label>
          <div className="mt-5 grid gap-10 border-t pt-8 lg:grid-cols-2" style={{ borderColor: T.titanium }}>
            <div>
              <p className="text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-[1.02] tracking-[-0.03em]">
                Uma plataforma. Toda a operação <Em serif={serif}>conectada</Em>.
              </p>
              <p className="mt-4 max-w-[48ch] leading-relaxed" style={{ color: T.steel }}>
                O SLOG ONE foi concebido para integrar os diferentes departamentos da SLOG CLEAN, centralizando informações e oferecendo uma visão estratégica do negócio.
              </p>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
              <dt style={{ color: T.steel }}>Título</dt>
              <dd className="text-2xl font-light tracking-tight">Geist 300 · caixa normal</dd>
              <dt style={{ color: T.steel }}>Acento</dt>
              <dd className="text-2xl" style={{ fontFamily: "var(--font-accent)", fontStyle: "italic" }}>
                Instrument Serif itálica
              </dd>
              <dt style={{ color: T.steel }}>Interface</dt>
              <dd className="text-base">Geist 400 e 500</dd>
              <dt style={{ color: T.steel }}>Dados</dt>
              <dd style={{ fontFamily: "var(--font-geist-mono)" }}>Geist Mono · 1.248 h · DEMO-0042 · 08/12</dd>
            </dl>
          </div>
        </section>

        {/* hero */}
        <section>
          <Label>03 · Hero · composição em camadas</Label>
          <div className="relative mt-5 overflow-hidden rounded-[24px] text-[#f5f5f2]" style={{ background: T.carbon, aspectRatio: "16 / 9" }}>
            <Frame />
            <div className="absolute bottom-[7%] right-[4%] top-[20%] w-[66%] overflow-hidden rounded-[18px]">
              {MEDIA.heroPoster && <Image src={MEDIA.heroPoster} alt="" fill sizes="900px" className="object-cover object-[70%_center]" style={{ filter: "saturate(.32) contrast(1.06) brightness(.92)" }} />}
              <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(32,34,33,.75), rgba(32,34,33,0) 45%)" }} />
              <Cota className="right-[8%] top-[16%]" a="Operação DEMO-0042" b="Dia 12 de 30" />
              <Cota className="bottom-[14%] right-[30%]" a="Equipe em campo" b="8 profissionais" />
            </div>
            <p className="absolute left-[4%] top-[13%] text-[clamp(2.4rem,11vw,10.5rem)] font-light leading-none tracking-[-0.05em]">
              SLOG ONE<span style={{ color: signal }}>.</span>
            </p>
            <div className="absolute bottom-[8%] left-[4%] w-[28%] min-w-[200px]">
              <p className="text-[clamp(.8rem,1.5vw,1.35rem)] leading-snug">
                Inteligência aplicada à gestão de <Em serif={serif}>operações industriais</Em>.
              </p>
              <p className="mt-2 hidden text-[clamp(.6rem,.9vw,.85rem)] leading-relaxed text-white/65 md:block">
                Uma plataforma integrada para gestão comercial, operacional e financeira, concebida a partir da realidade da SLOG CLEAN.
              </p>
              <span className="mt-3 inline-flex rounded-full bg-[#f5f5f2] px-4 py-2 text-[clamp(.6rem,.85vw,.8rem)] font-medium text-[#202221]">Conheça a solução</span>
            </div>
            <span className="absolute left-[4%] top-[5%] text-[clamp(.55rem,.8vw,.75rem)] text-white/60" style={{ fontFamily: "var(--font-geist-mono)" }}>
              SLOG CLEAN SERVICES · Discovery 08/12/2026
            </span>
            <span className="absolute right-[4%] top-[5%] text-[clamp(.55rem,.8vw,.75rem)] text-white/60" style={{ fontFamily: "var(--font-geist-mono)" }}>
              AERA
            </span>
          </div>
          <Note>
            Estudo com o material existente, dessaturado para a nova paleta. O quadro do filme cresce até a tela cheia com o scroll. Título, quadro e cotas se movem em velocidades diferentes.
          </Note>
        </section>

        {/* assinatura */}
        <section>
          <Label>04 · Animação assinatura · protótipo com a geometria oficial</Label>
          <div className="mt-5">
            <SignatureProto />
          </div>
          <Note>Quatro peças do símbolo, quatro palavras. No fim, o símbolo vira o ícone da janela do sistema. Na landing, o progresso vem do scroll.</Note>
        </section>

        {/* software */}
        <section>
          <Label>05 · Software · Central de operações</Label>
          <div className="mt-5 rounded-[24px] border p-3 shadow-[0_24px_60px_-32px_rgba(32,34,33,.28)] md:p-5" style={{ background: T.mineral, borderColor: T.titanium }}>
            <div className="grid gap-4 lg:grid-cols-[56px_1fr]">
              <nav aria-label="Áreas (amostra)" className="flex gap-2 lg:flex-col">
                {["C", "P", "R", "O", "$", "E", "IA"].map((n, i) => (
                  <span
                    key={n}
                    className="flex h-11 w-11 items-center justify-center rounded-full border text-xs"
                    style={{ background: i === 0 ? T.carbon : T.soft, color: i === 0 ? "#fff" : T.steel, borderColor: i === 0 ? T.carbon : T.titanium }}
                  >
                    {n}
                  </span>
                ))}
              </nav>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-end justify-between gap-3 px-1">
                  <div>
                    <p className="text-[28px] font-light tracking-tight">Central de operações</p>
                    <p className="text-[13px]" style={{ color: T.steel }}>
                      Visão geral · referência 08/12/2026
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[13px]">
                    {["Todas", "Offshore", "Onshore"].map((f, i) => (
                      <span key={f} className="rounded-full border px-3 py-1.5" style={{ background: i === 0 ? T.carbon : "transparent", color: i === 0 ? "#fff" : T.carbon, borderColor: i === 0 ? T.carbon : T.titanium }}>
                        {f}
                      </span>
                    ))}
                    <span className="rounded-full px-3 py-1.5" style={{ background: T.soft, color: T.steel, fontFamily: "var(--font-geist-mono)" }}>
                      demonstração
                    </span>
                  </div>
                </div>

                <div className="grid gap-px overflow-hidden rounded-[14px] border sm:grid-cols-2 xl:grid-cols-4" style={{ background: T.titanium, borderColor: T.titanium }}>
                  <Kpi label="Operações em campo" value="5" foot="12 na carteira" />
                  <Kpi label="Profissionais disponíveis" value="12" foot="de 42" />
                  <Kpi label="Executado a conferir" value="R$ 19.300" foot="1 operação em revisão" signal />
                  <Kpi label="Propostas no mês" value="16" foot="7 aprovadas" />
                </div>

                <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
                  <div className="rounded-[14px] border p-5" style={{ background: T.soft, borderColor: T.titanium }}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">Executado e medido</p>
                        <p className="text-[13px]" style={{ color: T.steel }}>
                          R$ mil por mês. A área hachurada indica valores ainda não incluídos em medição.
                        </p>
                      </div>
                      <p className="whitespace-nowrap text-[28px] font-light tracking-tight">
                        192 <span className="text-[13px]" style={{ color: T.steel }}>mil a conferir</span>
                      </p>
                    </div>
                    <LineChart signal={signal} />
                  </div>
                  <div className="rounded-[14px] border p-5" style={{ background: T.soft, borderColor: T.titanium }}>
                    <p className="font-medium">Equipe</p>
                    <Arcs signal={signal} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Note>Superfícies quase sem contraste, separadas por um fio. Números leves. Um único indicador recebe o sinal. Arcos e hachura substituem a rosca e a faixa cheia da V01.</Note>
        </section>

        {/* oportunidades */}
        <section>
          <Label>06 · Oportunidades · cartões do trilho</Label>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["01", "Controle de receita e rentabilidade", "Conferir o executado com o contratado e o medido, item a item, antes do faturamento.", "bars"],
              ["03", "Gestão de pessoas e mobilização", "Consultar disponibilidade, função e qualificações válidas no momento da demanda.", "arcs"],
              ["06", "Gestão de ativos e recursos", "Registrar uso, localização e manutenção de cada equipamento.", "tag"],
            ].map(([n, t, d, k]) => (
              <article key={n} className="flex min-h-[360px] flex-col justify-between rounded-[18px] border p-6" style={{ background: T.paper, borderColor: T.titanium }}>
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-light tracking-tight" style={{ color: T.titanium }}>
                    {n}
                  </span>
                  <Glyph kind={k} signal={signal} />
                </div>
                <div>
                  <h3 className="text-xl font-medium leading-snug tracking-tight">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: T.steel }}>
                    {d}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                    Ver no sistema <span aria-hidden>→</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

/* ---------- peças da prancha ---------- */
function Em({ children, serif }: { children: React.ReactNode; serif: boolean }) {
  return serif ? (
    <em style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontWeight: 400, letterSpacing: "-0.01em" }}>{children}</em>
  ) : (
    <span>{children}</span>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs" style={{ fontFamily: "var(--font-geist-mono)", color: T.steel }}>
      <span className="h-px w-8" style={{ background: T.carbon }} />
      {children}
    </p>
  );
}
function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 max-w-[78ch] text-sm leading-relaxed" style={{ color: T.steel }}>
      {children}
    </p>
  );
}
function Frame() {
  return (
    <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
      <rect x="2" y="3.5" width="96" height="93" fill="none" stroke="#f5f5f2" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
function Cota({ a, b, className }: { a: string; b: string; className: string }) {
  return (
    <div className={`absolute hidden border-l border-white/60 pl-2 text-[clamp(.5rem,.75vw,.72rem)] leading-tight sm:block ${className}`} style={{ fontFamily: "var(--font-geist-mono)" }}>
      <span className="block text-white">{a}</span>
      <span className="block text-white/70">{b}</span>
    </div>
  );
}
function Kpi({ label, value, foot, signal }: { label: string; value: string; foot: string; signal?: boolean }) {
  return (
    <div className="flex flex-col gap-1 p-5" style={{ background: signal ? "color-mix(in srgb, var(--signal) 12%, #F5F5F2)" : T.soft }}>
      <span className="flex items-center gap-2 text-[13px]" style={{ color: T.steel }}>
        {signal && <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--signal)" }} />}
        {label}
      </span>
      <span className="text-[40px] font-light leading-none tracking-[-0.03em]" style={{ fontVariantNumeric: "tabular-nums" }}>
        {value}
      </span>
      <span className="text-xs" style={{ fontFamily: "var(--font-geist-mono)", color: T.steel }}>
        {foot}
      </span>
    </div>
  );
}
function LineChart({ signal }: { signal: string }) {
  const W = 640,
    H = 230,
    L = 12,
    R = 12,
    Tp = 20,
    B = 30;
  const all = MONTHLY.flatMap((m) => [m.executado, m.medido]);
  const lo = Math.min(...all) - 40,
    hi = Math.max(...all) + 20;
  const x = (i: number) => L + (i / (MONTHLY.length - 1)) * (W - L - R);
  const y = (v: number) => Tp + (1 - (v - lo) / (hi - lo)) * (H - Tp - B);
  const line = (k: "executado" | "medido") => MONTHLY.map((m, i) => `${i ? "L" : "M"}${x(i)},${y(m[k])}`).join(" ");
  const band = `${line("executado")} ${[...MONTHLY].reverse().map((m, i) => `L${x(MONTHLY.length - 1 - i)},${y(m.medido)}`).join(" ")} Z`;
  const sel = 4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-label="Executado e medido por mês, com a diferença hachurada">
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={signal} strokeWidth="2.2" />
        </pattern>
      </defs>
      {MONTHLY.map((m, i) => (
        <g key={m.m}>
          <line x1={x(i)} x2={x(i)} y1={Tp} y2={H - B} stroke={T.titanium} strokeDasharray={i === sel ? "0" : "2 5"} />
          <circle cx={x(i)} cy={Tp} r="3" fill={i === sel ? T.carbon : T.titanium} />
          <text x={x(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === MONTHLY.length - 1 ? "end" : "middle"} fontSize="12" fill={T.steel} style={{ fontFamily: "var(--font-geist-mono)" }}>
            {m.m}
          </text>
        </g>
      ))}
      <path d={band} fill="url(#hatch)" opacity="0.55" />
      <path d={line("medido")} fill="none" stroke={T.steel} strokeWidth="1.6" />
      <path d={line("executado")} fill="none" stroke={T.carbon} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx={x(sel)} cy={y(MONTHLY[sel].executado)} r="5" fill={T.carbon} />
      <g transform={`translate(${x(sel) - 132} ${y(MONTHLY[sel].executado) - 46})`}>
        <rect width="120" height="38" rx="10" fill={T.carbon} />
        <text x="12" y="16" fontSize="10" fill="#c5c7c5" style={{ fontFamily: "var(--font-geist-mono)" }}>
          Nov · a conferir
        </text>
        <text x="12" y="31" fontSize="13" fill="#fff">
          R$ {MONTHLY[sel].executado - MONTHLY[sel].medido} mil
        </text>
      </g>
    </svg>
  );
}
function Arcs({ signal }: { signal: string }) {
  const parts = [
    { label: "Em campo", v: 26, r: 86, c: T.carbon },
    { label: "Disponíveis", v: 12, r: 64, c: signal },
    { label: "Outros", v: 4, r: 42, c: T.steel },
  ];
  const arc = (r: number, f: number) => {
    const a = Math.PI * (1 - f);
    return `M${100 - r} 100 A${r} ${r} 0 0 1 ${100 + r * Math.cos(a)} ${100 - r * Math.sin(a)}`;
  };
  return (
    <>
      <svg viewBox="0 0 200 112" className="mt-2 h-auto w-full" role="img" aria-label="26 em campo, 12 disponíveis, 4 em outras situações">
        {parts.map((p) => (
          <g key={p.label}>
            <path d={arc(p.r, 1)} fill="none" stroke={T.titanium} strokeWidth="8" strokeLinecap="round" opacity="0.5" />
            <path d={arc(p.r, p.v / 42)} fill="none" stroke={p.c} strokeWidth="8" strokeLinecap="round" />
          </g>
        ))}
        <text x="100" y="98" textAnchor="middle" fontSize="22" fontWeight="300" fill={T.carbon}>
          42
        </text>
      </svg>
      <ul className="mt-2 flex flex-col gap-1.5 text-[13px]">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center justify-between border-t pt-1.5" style={{ borderColor: T.titanium }}>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: p.c }} />
              {p.label}
            </span>
            <span style={{ fontFamily: "var(--font-geist-mono)" }}>{p.v}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
function Glyph({ kind, signal }: { kind: string; signal: string }) {
  const s = { fill: "none", stroke: T.carbon, strokeWidth: 1.4 };
  return (
    <svg viewBox="0 0 96 72" className="h-16 w-20" aria-hidden>
      {kind === "bars" && (
        <>
          <defs>
            <pattern id="h2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="5" stroke={signal} strokeWidth="1.8" />
            </pattern>
          </defs>
          <rect x="14" y="14" width="26" height="50" rx="6" {...s} />
          <rect x="52" y="26" width="26" height="38" rx="6" {...s} />
          <rect x="52" y="14" width="26" height="12" rx="4" fill="url(#h2)" stroke={signal} strokeWidth="1.2" />
        </>
      )}
      {kind === "arcs" && (
        <>
          <path d="M10 62 A38 38 0 0 1 86 62" {...s} />
          <path d="M24 62 A24 24 0 0 1 60 42" fill="none" stroke={signal} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="62" r="3" fill={T.carbon} />
        </>
      )}
      {kind === "tag" && (
        <>
          <path d="M12 20 H62 L84 36 L62 52 H12 Z" {...s} />
          <circle cx="64" cy="36" r="4" fill={signal} />
          <path d="M22 30 H46 M22 42 H38" {...s} />
        </>
      )}
    </svg>
  );
}

/* Testes de lógica pura · rodar com `npm test` (node --test, sem dependências).
   Node 24 remove tipos TypeScript nativamente. */
import { test } from "node:test";
import assert from "node:assert/strict";

import { OPERATIONS, PROFESSIONALS, DEMO_TODAY, ASSETS } from "../src/data/demo.ts";
import { DEPARTMENTS, DISCOVERY_QUESTIONS, DATAROOM_ITEMS } from "../src/data/discovery.ts";
import { PRICE_TABLES } from "../src/data/pricing.ts";
import { RECON_ITEMS } from "../src/data/revenue.ts";
import { EMERGENCY_DEMAND } from "../src/data/scenario.ts";
import { buildProposal, roundUpTo } from "../src/lib/proposal.ts";
import { reconRows, reconSummary } from "../src/lib/reconciliation.ts";
import { matchTeam, suggestSelection, expiringQualifications, evaluate } from "../src/lib/teamMatch.ts";
import {
  createSession,
  parseSession,
  toCsv,
  toMarkdown,
  csvField,
  discoveryProgress,
  dataroomProgress,
  SESSION_SCHEMA,
} from "../src/lib/session.ts";

const CATALOGS = { departments: DEPARTMENTS, questions: DISCOVERY_QUESTIONS, dataroom: DATAROOM_ITEMS };
const NOW = "2026-12-08T12:00:00.000Z";

/* ---------- dataset coerente com o master ---------- */
test("dataset: 12 operações (4 offshore / 8 onshore)", () => {
  assert.equal(OPERATIONS.length, 12);
  assert.equal(OPERATIONS.filter((o) => o.setting === "offshore").length, 4);
  assert.equal(OPERATIONS.filter((o) => o.setting === "onshore").length, 8);
});

test("dataset: 42 profissionais (26 mobilizados, 12 disponíveis, 4 outras)", () => {
  assert.equal(PROFESSIONALS.length, 42);
  assert.equal(PROFESSIONALS.filter((p) => p.status === "mobilizado").length, 26);
  assert.equal(PROFESSIONALS.filter((p) => p.status === "disponivel").length, 12);
  const teamSum = OPERATIONS.reduce((a, o) => a + o.team, 0);
  assert.equal(teamSum, 26, "equipes das operações somam os mobilizados");
  for (const o of OPERATIONS) {
    assert.equal(PROFESSIONALS.filter((p) => p.operationId === o.id).length, o.team, `equipe de ${o.id}`);
  }
  assert.equal(new Set(PROFESSIONALS.map((p) => p.id)).size, 42, "ids únicos");
});

test("dataset: DEMO-0042 e ficha do hidrojato conforme master", () => {
  const op = OPERATIONS.find((o) => o.id === "DEMO-0042")!;
  assert.deepEqual([op.day, op.totalDays, op.team], [12, 30, 8]);
  const hj = ASSETS.find((a) => a.tag === "DEMO-HJ-001")!;
  assert.deepEqual([hj.value, hj.hours, hj.operations], [50000, 1248, 34]);
  assert.equal(hj.nextMaintenance, "2026-12-20"); // 12 dias após DEMO_TODAY
  assert.equal(DEMO_TODAY, "2026-12-08");
});

/* ---------- conciliação ---------- */
test("conciliação: 185.000 / 198.500 / 179.200, diferença 19.300", () => {
  const s = reconSummary(reconRows(RECON_ITEMS), {});
  assert.equal(s.contracted, 185000);
  assert.equal(s.executed, 198500);
  assert.equal(s.measured, 179200);
  assert.equal(s.gap, 19300);
  assert.equal(s.gapByCategory.diarias, 8400);
  assert.equal(s.gapByCategory.volume, 6900);
  assert.equal(s.gapByCategory.adicional, 4000);
  assert.equal(s.inReview, 19300, "tudo começa em revisão");
});

test("conciliação: decisões redistribuem a diferença sem perder valor", () => {
  const rows = reconRows(RECON_ITEMS);
  const s = reconSummary(rows, { "R-02": "elegivel", "R-05": "nao_elegivel" });
  assert.equal(s.eligible, 6900);
  assert.equal(s.notEligible, 4000);
  assert.equal(s.inReview, 8400);
  assert.equal(s.eligible + s.notEligible + s.inReview, s.gap);
});

/* ---------- proposta ---------- */
const tableA = PRICE_TABLES.find((t) => t.clientId === "demo-a")!;
const base = {
  table: tableA,
  service: "Limpeza de tanque",
  setting: "offshore" as const,
  volumeM3: 200,
  residue: "lama" as const,
  days: 7,
  crew: { supervisor: 1, ajudante: 3 },
  includeReport: true,
  contingencyPct: 10,
};

test("proposta por m³: mobilização + volume × preço + relatório", () => {
  const r = buildProposal({ ...base, modality: "m3" });
  assert.equal(r.total, 20000 + 200 * 600 + 3000);
  assert.equal(r.warnings.length, 0);
});

test("proposta por diária: profissionais × dias × tarifa por função", () => {
  const r = buildProposal({ ...base, modality: "diaria" });
  const expected = 20000 + 1 * 7 * tableA.dailyByRole.supervisor + 3 * 7 * tableA.dailyByRole.ajudante + 3000;
  assert.equal(r.total, expected);
});

test("proposta lump sum: preço global arredondado a 500 com contingência", () => {
  const r = buildProposal({ ...base, modality: "lump_sum" });
  assert.ok(r.internalReference);
  const { subtotal, contingency } = r.internalReference!;
  assert.equal(r.total, roundUpTo(subtotal + contingency));
  assert.equal(r.total % 500, 0);
  assert.equal(r.lines.length, 1, "cliente vê só o preço global");
});

test("proposta: avisa quando faltam dados", () => {
  assert.ok(buildProposal({ ...base, modality: "m3", volumeM3: 0 }).warnings.length > 0);
  assert.ok(buildProposal({ ...base, modality: "diaria", crew: {} }).warnings.length > 0);
});

/* ---------- Team Match ---------- */
test("team match do cenário: preenche a demanda e explica exclusões", () => {
  const m = matchTeam(PROFESSIONALS, EMERGENCY_DEMAND);
  for (const r of m) assert.equal(r.shortfall, 0, `sem falta para ${r.requirement.role}`);
  const helpers = m.find((x) => x.requirement.role === "ajudante")!;
  const reasons = helpers.excluded.flatMap((c) => c.reasons).join(" | ");
  assert.match(reasons, /CBSP vencido/);
  assert.match(reasons, /NR-33 vencido|NR-33 vence/);
  // nunca sugere quem não está disponível
  const sel = suggestSelection(m);
  assert.equal(sel.length, 6);
  for (const id of sel) assert.equal(PROFESSIONALS.find((p) => p.id === id)!.status, "disponivel");
});

test("team match: qualificação que vence durante a mobilização exclui", () => {
  const pro = { ...PROFESSIONALS[0], status: "disponivel" as const, qualifications: [{ code: "CBSP" as const, expires: "2026-12-15" }] };
  const c = evaluate(pro, { role: pro.role, count: 1, quals: ["CBSP"] }, { start: "2026-12-13", days: 7, minRestDays: 0, requirements: [] });
  assert.equal(c.eligible, false);
  assert.match(c.reasons.join(), /vence durante/);
});

test("alertas de treinamento: vencidos primeiro, janela respeitada", () => {
  const a = expiringQualifications(PROFESSIONALS, DEMO_TODAY, 60);
  assert.ok(a.length > 0);
  for (let i = 1; i < a.length; i++) assert.ok(a[i - 1].daysLeft <= a[i].daysLeft);
  assert.ok(a.every((x) => x.daysLeft <= 60));
});

/* ---------- Discovery / Data Room ---------- */
test("catálogos completos e ids estáveis", () => {
  assert.equal(DISCOVERY_QUESTIONS.length, 40);
  assert.equal(DATAROOM_ITEMS.length, 17);
  assert.equal(new Set(DISCOVERY_QUESTIONS.map((q) => q.id)).size, 40);
  for (const q of DISCOVERY_QUESTIONS) assert.ok(DEPARTMENTS.some((d) => d.id === q.dept));
});

test("sessão: roundtrip JSON preserva registros", () => {
  const s = createSession(CATALOGS, NOW);
  s.discovery["COM-01"] = { ...s.discovery["COM-01"], status: "validado", answer: "E-mail e WhatsApp", owner: "Felipe", priority: "alta", updatedAt: NOW };
  s.dataroom["DR-05"] = { ...s.dataroom["DR-05"], status: "solicitado", due: "2026-12-15", notes: "Anonimizar nomes" };
  const r = parseSession(JSON.parse(JSON.stringify(s)), CATALOGS, NOW);
  assert.ok(r.ok);
  assert.deepEqual(r.session!.discovery["COM-01"], s.discovery["COM-01"]);
  assert.deepEqual(r.session!.dataroom["DR-05"], s.dataroom["DR-05"]);
  assert.equal(discoveryProgress(r.session!).done, 1);
  assert.equal(dataroomProgress(r.session!).done, 0);
});

test("sessão: importação rejeita schema estranho e versão futura", () => {
  assert.equal(parseSession({ schema: "outro" }, CATALOGS, NOW).ok, false);
  assert.equal(parseSession({ schema: SESSION_SCHEMA, version: 99 }, CATALOGS, NOW).ok, false);
  assert.equal(parseSession("texto", CATALOGS, NOW).ok, false);
});

test("sessão: importação sanitiza campos e ignora ids desconhecidos", () => {
  const r = parseSession(
    {
      schema: SESSION_SCHEMA,
      version: 1,
      discovery: {
        "COM-02": { status: "hackeado", answer: 42, owner: "x".repeat(500), priority: "urgente", nextStep: "<script>alert(1)</script>" },
        "XYZ-99": { status: "validado" },
      },
      dataroom: { "DR-01": { status: "recebido", due: "amanhã" } },
    },
    CATALOGS,
    NOW,
  );
  assert.ok(r.ok);
  const e = r.session!.discovery["COM-02"];
  assert.equal(e.status, "pendente");
  assert.equal(e.answer, "");
  assert.equal(e.owner.length, 160);
  assert.equal(e.priority, "");
  assert.equal(e.nextStep, "<script>alert(1)</script>", "texto fica como texto; React escapa na renderização");
  assert.deepEqual(r.ignored, ["XYZ-99"]);
  assert.equal(r.session!.dataroom["DR-01"].status, "recebido");
  assert.equal(r.session!.dataroom["DR-01"].due, "");
});

test("CSV: escapa aspas, quebras e neutraliza fórmulas", () => {
  assert.equal(csvField('Diz "olá"'), '"Diz ""olá"""');
  assert.equal(csvField("=SOMA(A1)"), `"'=SOMA(A1)"`);
  assert.equal(csvField("linha1\nlinha2"), '"linha1\nlinha2"');
  const s = createSession(CATALOGS, NOW);
  s.discovery["OPS-01"].notes = 'vírgula, "aspas"';
  const csv = toCsv(s, CATALOGS);
  assert.ok(csv.startsWith("﻿"));
  const lines = csv.trim().split("\r\n");
  assert.equal(lines.length, 1 + 40 + 17);
  assert.ok(csv.includes('"vírgula, ""aspas"""'));
});

test("Markdown: inclui todas as áreas, status e data room", () => {
  const s = createSession(CATALOGS, NOW);
  s.discovery["DIR-01"].answer = "Propostas mais rápidas";
  const md = toMarkdown(s, CATALOGS, NOW);
  for (const d of DEPARTMENTS) assert.ok(md.includes(d.name), d.name);
  assert.ok(md.includes("Propostas mais rápidas"));
  assert.ok(md.includes("| DR-17 |"));
  assert.ok(!md.includes("—"), "sem travessão");
});

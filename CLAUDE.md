# SLOG ONE · apresentação de discovery

App derivado de `../new-3d-landingbase` (Next.js 16 + React 19 + Tailwind v4 + Lenis + Framer). Antes de mudar algo, leia `README.md`. A fonte de verdade é `../SLOG_ONE_MASTER.md`.

## Regras do projeto

- **Dados**: tudo o que é demo sai de `src/data/` e é fictício. Ao mudar números, manter os testes de `tests/logic.test.ts` verdes. Eles travam os totais do master (12 operações, 42 pessoas, 185.000 / 198.500 / 179.200).
- **Lógica pura** em `src/lib/*.ts`, sem DOM e só com `import type` entre módulos, para rodar no `node --test`. Hooks de cliente ficam em arquivos separados (`use*.ts`).
- **Discovery e Data Room**: os IDs são estáveis e não se renumeram. Para mudar o schema da sessão, incrementar `SESSION_VERSION` e migrar em `parseSession`.
- **Nunca** importar no frontend a §13 do master (preços AERA), a transcrição (`../DISCOVERY/Transcricoes`) ou documentos da empresa.
- **Texto**: sentence case nos títulos, sem travessão em texto visível, PT-BR no conteúdo e títulos conceituais em inglês.
- **CSS**: classes de componente ficam em `@layer components`. CSS sem layer vence os utilitários do Tailwind v4.
- **Mídia**: assets aprovados vão para `public/media` e são ligados em `src/content/media.ts` (ver `../ASSET_MANIFEST.md`).
- **V02**: é a página principal (`/`, `src/app/page.tsx`), com componentes em `src/components/v02`; a V01 fica em `/v01`. Trabalho na branch `v02`. A pele vem da classe `.v2` em `globals.css`. Não levar falas da reunião para a V02. Merge na `main` e deploy só com ordem do Tiago.
- **V3**: refino na branch `v03` (tag `v02` guarda a V2). Paleta: cobalto `#082C9C`, navy `#071426`, branco `#F4F5F6`, carbono `#161B22`, laranja `#FF6000`. Não gerar mídia sem aprovação: pedidos ficam em `../ASSETS_REQUEST_V3.md`.
- **Publicação**: nada de deploy ou repositório sem ordem do Tiago. A seção "O que ouvimos" tem falas da reunião: só publicar com autenticação.
- **Direção do Tiago (04/12)**: sem fundo azul escuro, pouco inglês, menos texto, experiência dinâmica (parallax, rolagem horizontal, ícones clicáveis), foco no sistema (nada de marca ou marketing), painel com gráficos.

## Comandos

`npm run dev -- --port 3150` · `npm test` · `npm run lint` · `npm run build`

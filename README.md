# SLOG ONE · apresentação de discovery

Apresentação interativa **SLOG CLEAN SERVICES × AERA** para a reunião de 08/12/2026. Protótipo com dados de demonstração fictícios, não o sistema operacional.

## V3 · Creative Director's Cut (branch `v03`, local)

Refino criativo sobre a arquitetura da V02, sem mudar conteúdo, demonstrações nem os checklists. A V02 está preservada na tag `v02` e é o que está no ar.

- **Ritmo cromático**: azul cobalto `#082C9C` em grandes superfícies (demonstração e imersão), navy `#071426` na animação assinatura e no encerramento, branco industrial `#F4F5F6` nos demais capítulos, laranja `#FF6000` só como sinal. Tema novo `.v2 .theme-cobalt` em `globals.css`.
- **Creative Break 01** (`CreativeBreak01.tsx`), depois das oportunidades: foto em tela cheia com parallax e headline que entra palavra a palavra com o scroll.
- **Creative Break 02** (`CreativeBreak02.tsx`), antes da implementação: quadro sobre o cobalto que abre até a tela cheia, câmera recuando sobre o oceano, headline por máscara.
- **Movimento** (`motion.tsx` + classes `v3-*`): títulos de seção por máscara, entradas escalonadas, contagem dos indicadores, linhas e arcos que se desenham. Tudo respeita movimento reduzido.
- **Demonstrações**: janela com profundidade, superfícies brancas, azul da marca nos dados, transições de seleção nos gráficos. O aviso de dados fictícios continua visível.
- **Assets**: os breaks usam fotos que já existiam (`public/media/v03`). Melhorias opcionais em `../ASSETS_REQUEST_V3.md`.

## V02 · Soft Industrial Intelligence (branch `v02`, rota `/`)

Reformulação criativa, comercial e de UX. A V01 continua em `/v01` e na `main` (tag `v01`). `/v02` redireciona para `/`. Direção e copy em `../BRAND/Creative_Direction/V02/`.

| # | Seção | Arquivo |
|---|---|---|
| Hero | Filme em tela cheia e sequência presa de quatro planos com títulos | `components/v02/HeroFilm.tsx`, `content/heroFilm.ts` |
| 01 | Oportunidades estratégicas: sete cartões em trilho horizontal livre | `Opportunities.tsx`, `data/opportunities.ts` |
| | Animação assinatura: a geometria do logo monta e encaixa na janela do sistema | `Signature.tsx`, `SymbolStage.tsx`, `content/symbol.ts` |
| 02 | O sistema: dez frentes sobre a linha de integração (demanda a faturamento) | `SystemV2.tsx`, `data/modules.ts` |
| 03 | Demonstração: nova moldura, Central com gráficos, assistente com origem dos dados | `DemoV2.tsx`, `DashboardV2.tsx`, `Assistant.tsx` |
| 04 | Simulação comercial e operacional: seis etapas com registro rastreável | `Simulation.tsx` |
| 05 | Implementação: quatro etapas, sem prazos nem valores | `Implementation.tsx` |
| 06 | Imersão estratégica: mapa de departamentos e espaço de trabalho em diálogo | `Immersion.tsx` |
| 07 | Encerramento: próximos passos e exportação do registro | `ClosingV2.tsx` |

- **Pele**: a classe `.v2` (em `globals.css`) redefine as variáveis semânticas. As abas Pessoas, Propostas, Operação, Receita e Ativos são os componentes da V01 com a pele nova, sem mudança de lógica.
- **Cores**: Mineral `#E7E7E3`, Soft White `#F5F5F2`, Titanium `#C5C7C5`, Carbon `#202221` e o laranja do logo `#FF5C00` como único sinal. O azul oficial aparece só dentro do símbolo.
- **Tipografia**: Geist leve nos títulos, Instrument Serif itálica em uma palavra de destaque, Geist Mono em rótulos.
- **Texto**: sem falas da reunião na V02. `data/pains.ts` é usado só pela V01.
- **Mídia**: filme e planos em `public/media/v02`, gerados no Magnific e marcados como imagem ilustrativa (`../ASSET_MANIFEST.md`).
- **Navegação**: `V2Header` some na hero e na animação assinatura (`data-v2-immersive`).
- `/direcao` é a prancha interna de direção criativa.

## V01 (rota `/v01`)

**Segunda rodada de 04/12:** 8 seções em vez de 16, texto em português (inglês só pontual), base clara com blocos nas cores da marca, parallax, uma seção de rolagem horizontal e ícones clicáveis. Beyond Technology saiu: o foco é o sistema.

1. Início: wordmark gigante e filme em quadro diagonal (composição do moodboard).
2. O que ouvimos: trechos da conversa de 04/12, em rolagem horizontal (`src/data/pains.ts`). **Contém falas da reunião: manter a página privada.**
3. O sistema: dez frentes em ícones clicáveis.
4. Demonstração: moldura de aplicativo com barra de ícones. A aba Central (`Dashboard.tsx`) tem gráficos em SVG, sem biblioteca.
5. Sábado à noite: cenário guiado do pedido à proposta.
6. Etapas. 7. Discovery (perguntas + materiais). 8. Próximos passos.

## Rodar localmente

```bash
npm install
npm run dev -- --port 3150   # http://localhost:3150
npm test                     # 18 testes de lógica (node --test, sem dependências)
npm run lint
npm run build && npm start   # versão de produção local
```

Links diretos: `/#dores`, `/#sistema`, `/#demonstracao`, `/#cenario`, `/#etapas`, `/#discovery` (ids em `src/content/chapters.ts`).

## Estrutura

```
src/
├── app/                 layout (noindex), page (16 capítulos), globals.css (tokens e temas)
├── content/             chapters.ts (índice), media.ts (assets aprovados entram aqui)
├── data/                dataset fictício central: demo, pricing, revenue, scenario, modules, discovery
├── lib/                 lógica pura e testável: proposal, reconciliation, teamMatch, session
│                        + hooks de cliente (useMeetingSession, useReducedMotion)
└── components/
    ├── sections/        um arquivo por capítulo
    ├── demo/            ProposalGenerator (usado em 07 e no cenário do 11)
    ├── meeting/         provider, toolbar de sessão, resumo de impressão
    └── ui/              Chapter, primitives, PhotoSlot, AnimatedSection
tests/logic.test.ts      cálculos, Team Match, importação/exportação
```

## Decisões registradas

- **Cores**: o manual de marca (`BRAND/Original`) define azul `#002CBC` (Pantone 2728 C) e laranja `#FF6A00` (Pantone 165 C). Esses valores substituem os aproximados do master. Navy, carbon, white e titanium são tokens de apoio.
- **Logo**: extraído em SVG de `BRAND/Original/logos.pdf` (horizontal, vertical, símbolo; cor, branco e preto), sem redesenho. "SLOG ONE" é wordmark tipográfico provisório de produto.
- **Fontes**: Archivo (display, a mesma do EVORK, eco do logotipo), Geist e Geist Mono. A tipografia da marca (Kinn, Gotham) não foi usada porque não há licença web confirmada.
- **Hero**: vídeo de 7 s (Kling 2.5) sobre o still da FPSO, só a partir do tablet. Ele toca uma vez e repousa no último quadro, sem loop. No mobile e em reduced motion fica só a foto. Sem mídia, cai no desenho técnico `UnitDrawing`, que também ilustra o capítulo The Vision.
- **Fotografia**: 5 stills gerados no Magnific (Nano Banana 2.1), marcados na tela como "imagem ilustrativa". Os assets ficam em `public/media` e são ligados em `src/content/media.ts`. Ver `../ASSET_MANIFEST.md`.
- **Arquitetura proposta**: Operação → várias OSs diárias. Aparece como PROPOSTO, não como requisito aprovado.
- **Escopo**: a unidade de resíduos fica fora. Estoque aparece só como alerta simples e como pergunta ao SLOG AI.

## Discovery e Data Room

- Catálogo integral do master: 40 perguntas em 7 áreas e 17 materiais, com IDs estáveis (`src/data/discovery.ts`).
- A sessão fica em `localStorage` (`slog-one:session:v1`, schema versionado). Não há backend, login ou sincronização, e a interface avisa isso. Se o armazenamento estiver bloqueado, aparece um aviso e a exportação continua disponível.
- Exportação em Markdown, JSON e CSV. O CSV segue a RFC 4180, com BOM e proteção contra fórmula.
- Importação de JSON validada: confere schema, versão, ids conhecidos, enums e limites de texto, e nunca executa o conteúdo.
- Impressão: o botão "Imprimir reunião" gera só o resumo de Discovery e Data Room.
- Reset só depois de um diálogo de confirmação, que sugere exportar antes.
- Exportações nunca incluem o dataset de demonstração nem a transcrição.

## O que é simulação

Todos os números, pessoas, clientes, tabelas de preço e ativos são fictícios e aparecem identificados na tela. O SLOG AI é roteirizado: as respostas saem de cálculos sobre o dataset, sem modelo de IA. Nenhuma mensagem é enviada, nenhum PDF é gerado e não há integração com sistemas. Os botões sem função real ficam desabilitados com explicação.

## Segurança e publicação

- `robots: noindex` e `robots.txt` bloqueando tudo. Isso é camada extra, não proteção.
- Para compartilhar fora da reunião: publicar só atrás de autenticação real e com autorização de mídia. **Não publicar sem autorização.**
- Nada da estratégia comercial interna (master §13), da transcrição ou de documentos da empresa entra em `src` ou `public`. Confirmado por busca no build.
- Next atualizado para 16.5.0 em 04/12; `npm audit` sem vulnerabilidades.

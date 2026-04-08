# Wrapped Onfly — Landing Page

Experiencia imersiva estilo Spotify Wrapped que apresenta a retrospectiva anual da plataforma Onfly em viagens corporativas. Dark theme, animacoes cinematograficas, dados mockados prontos para integracao com BigQuery.

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple)

## Preview

A landing page apresenta 10 secoes full-screen com storytelling narrativo:

| Secao | Conteudo |
|-------|---------|
| Opening | Typewriter "2025 foi um ano de movimento" + gradient blobs + rotas |
| Big Numbers | 127K viagens, R$ 89,2M gerenciados, 2.340 empresas, 412 cidades |
| Mapa do Brasil | SVG real com 27 estados, 9 cidades, 5 rotas animadas |
| Ritmo | Barras mensais animadas com insight sobre pico e vale |
| Economia | R$ 12,4M economizados com breakdown por fonte |
| Perfis | "Planejador Eficiente" vs "Viajante de Ultima Hora" |
| IA Insight | Card com texto typewriter e glow border |
| Times | Destaques: time mais viajante, mais eficiente, pessoa do ano |
| Convite | "Essa foi da plataforma. Agora imagine a sua." + CTA |
| Footer | Minimal — Wrapped Onfly 2025 |

Inclui botao de compartilhamento que gera card de imagem (1200x630px) com dados + foto da Ingrid Guimaraes, pronto para LinkedIn.

## Stack

- **React 18** + TypeScript
- **Tailwind CSS 3.4** com tema Onfly customizado
- **Framer Motion 11** para todas as animacoes
- **html2canvas-pro** para geracao de imagem de compartilhamento
- **Vite 5** para build

## Setup

```bash
# Instalar dependencias
npm install

# Rodar em desenvolvimento
npm run dev

# Build de producao
npm run build

# Preview do build
npm run preview
```

## Estrutura

```
src/
├── App.tsx                    # Composicao das 10 secoes
├── main.tsx                   # Entry point
├── index.css                  # Tailwind + keyframes de animacao
├── components/
│   ├── Opening.tsx            # Hero com typewriter
│   ├── BigNumbers.tsx         # Contadores animados
│   ├── MapSection.tsx         # Mapa SVG do Brasil com rotas
│   ├── Rhythm.tsx             # Barras mensais
│   ├── Savings.tsx            # Economia com breakdown
│   ├── TravelerProfiles.tsx   # Cards de perfil
│   ├── AIInsight.tsx          # Insight gerado por IA
│   ├── Teams.tsx              # Destaques de times
│   ├── Invitation.tsx         # CTA final
│   ├── Footer.tsx             # Footer minimal
│   ├── ShareButton.tsx        # FAB de compartilhamento
│   ├── ShareCard.tsx          # Card 1200x630 para imagem
│   ├── ShareModal.tsx         # Modal com preview + acoes
│   └── ui/
│       ├── Typewriter.tsx     # Efeito de texto escrevendo
│       ├── CountUp.tsx        # Contador animado
│       ├── GradientBg.tsx     # Background gradiente por secao
│       ├── RouteLines.tsx     # Linhas decorativas SVG
│       └── ScrollReveal.tsx   # Wrapper de reveal no scroll
├── data/
│   ├── types.ts               # Interface RetrospectiveData
│   ├── mock.ts                # Dados mockados
│   ├── mapdata.js             # SVG paths dos 27 estados (simplemaps)
│   ├── map-types.ts           # Tipagem do mapa
│   └── index.ts               # Re-exports
└── hooks/
    └── useInViewOnce.ts       # Hook de IntersectionObserver
```

## Dados

Toda a landing page consome um unico objeto `RetrospectiveData` definido em `src/data/types.ts`:

```typescript
interface RetrospectiveData {
  year: number
  company: { name: string; logoUrl: string }
  bigNumbers: { totalTrips, totalManaged, activeCompanies, connectedCities }
  map: { topRoutes: Array<{ from, to, count }> }
  rhythm: { monthlyVolume: Array<{ month, shortMonth, trips }>, peakMonth, lowMonth }
  savings: { totalSaved, breakdown: Array<{ label, value, unit }>, insightText }
  profiles: Array<{ label, emoji, description, stats, traits }>
  aiInsight: { text, caption }
  teams: Array<{ highlight, name, detail, icon }>
  cta: { lineOne, lineTwo, primaryLabel, secondaryLabel }
}
```

Hoje os valores estao em `src/data/mock.ts`. Para producao, substituir por dados reais.

## Integracao com BigQuery

O arquivo `BIGQUERY_SPEC.md` contem o spec completo para integracao:

- Mapeamento de cada campo do DTO para queries SQL
- Schema esperado das tabelas (trips, employees, companies)
- Regras de pos-processamento (mapeamento de cidades, classificacao de perfis)
- Prompts para geracao de textos com IA (aiInsight, insightText)
- Script exemplo da pipeline BigQuery → DTO → JSON

Para integrar, basta substituir o `mockData` em `src/data/mock.ts` por dados reais respeitando a interface `RetrospectiveData`.

## Compartilhamento

O botao de share (canto inferior direito) gera um card 1200x630px com:

- Logo Onfly + "Wrapped Onfly 2025"
- Big numbers da retrospectiva
- Rota mais percorrida e economia total
- Foto da Ingrid Guimaraes

Acoes disponiveis:
- **Baixar imagem** (PNG)
- **Copiar imagem** (clipboard)
- **LinkedIn** — abre o LinkedIn com legenda pre-preenchida incluindo dados reais e hashtags

## Identidade visual

| Token | Valor |
|-------|-------|
| Fonte | Poppins (300-800) |
| Cor primaria | #0C93F5 |
| Paleta | #009EFB → #2872FA → #1476BC → #1F6391 → #3A4F66 → #192A3D |
| Background | #0a1628 (dark theme) |
| Botoes | Pill radius 56px, Poppins 600 |

## Assets

- `public/logo-onfly-azul.svg` — Logo Onfly em azul
- `public/banner-ingrid.webp` — Foto da Ingrid Guimaraes (fundo transparente)
- `src/data/mapdata.js` — Paths SVG dos 27 estados brasileiros (simplemaps)

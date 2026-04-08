# Spec de Integracao BigQuery → Retrospectiva Onfly

Este documento descreve **todos os dados** que a landing page da retrospectiva consome, como eles estao estruturados no DTO (`src/data/types.ts`), e **quais queries BigQuery** devem ser executadas para substituir os mocks por dados reais.

O objetivo e que um dev com Claude integrado ao BigQuery consiga gerar as queries corretas e popular o DTO automaticamente.

---

## Arquitetura de dados

```
BigQuery (fonte) → API/Script → retrospective-data.json → Landing Page (React)
```

O frontend consome um unico objeto `RetrospectiveData` definido em `src/data/types.ts`. Hoje os valores estao em `src/data/mock.ts`. Para producao, substituir por dados reais respeitando a mesma interface.

---

## DTO Completo: `RetrospectiveData`

### 1. `year` (number)

Ano da retrospectiva. Determina o filtro `WHERE` de todas as queries.

```
Valor esperado: 2025
Origem: parametro fixo, nao precisa de query.
```

---

### 2. `company` (object)

```typescript
{
  name: string      // "Onfly"
  logoUrl: string   // "/logo-onfly-azul.svg"
}
```

```
Origem: configuracao fixa, nao precisa de query.
```

---

### 3. `bigNumbers` (object) — Numeros gerais da plataforma

```typescript
{
  totalTrips: number          // Total de viagens no ano
  totalManaged: number        // Volume financeiro total gerenciado (em R$)
  totalManagedUnit: string    // "M" (milhoes) ou "bi" (bilhoes)
  activeCompanies: number     // Empresas ativas com pelo menos 1 viagem no ano
  connectedCities: number     // Cidades destino distintas
}
```

#### Queries BigQuery

**totalTrips** — Total de viagens realizadas no ano:
```sql
SELECT COUNT(*) AS total_trips
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
```

**totalManaged** — Volume financeiro total gerenciado:
```sql
SELECT SUM(total_cost) AS total_managed
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
```
> Converter para milhoes (dividir por 1.000.000) e definir `totalManagedUnit: "M"`. Se > 1 bilhao, dividir por 1.000.000.000 e usar `"bi"`.

**activeCompanies** — Empresas ativas:
```sql
SELECT COUNT(DISTINCT company_id) AS active_companies
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
```

**connectedCities** — Cidades destino distintas:
```sql
SELECT COUNT(DISTINCT destination_city) AS connected_cities
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
```

---

### 4. `map.topRoutes` (array) — Rotas mais frequentes

```typescript
Array<{
  from: string    // Codigo da cidade origem (ex: "SP", "RJ", "BSB", "BH", "CWB", "POA")
  to: string      // Codigo da cidade destino
  count: number   // Quantidade de viagens nessa rota
}>
```

> **IMPORTANTE**: Os codigos de cidade devem corresponder aos keys definidos no componente do mapa:
> `SP`, `RJ`, `BSB`, `BH`, `CWB`, `POA`, `SSA`, `REC`, `FOR`
>
> Se a base tiver nomes completos ou codigos IATA, mapear para esses codigos curtos.

#### Query BigQuery

```sql
SELECT
  origin_city_code AS from_city,
  destination_city_code AS to_city,
  COUNT(*) AS trip_count
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
GROUP BY origin_city_code, destination_city_code
ORDER BY trip_count DESC
LIMIT 5
```

#### Mapeamento de codigos

Se a base usar nomes completos ou IATA, aplicar mapeamento:

| Nome na base | Codigo no DTO | IATA |
|---|---|---|
| Sao Paulo | SP | GRU/CGH |
| Rio de Janeiro | RJ | GIG/SDU |
| Brasilia | BSB | BSB |
| Belo Horizonte | BH | CNF |
| Curitiba | CWB | CWB |
| Porto Alegre | POA | POA |
| Salvador | SSA | SSA |
| Recife | REC | REC |
| Fortaleza | FOR | FOR |

---

### 5. `rhythm` (object) — Volume mensal de viagens

```typescript
{
  monthlyVolume: Array<{
    month: string        // Nome completo: "Janeiro", "Fevereiro", ...
    shortMonth: string   // Abreviado: "Jan", "Fev", ...
    trips: number        // Quantidade de viagens no mes (pode ser absoluto ou em milhares)
  }>
  peakMonth: string      // Nome do mes com mais viagens
  lowMonth: string       // Nome do mes com menos viagens
}
```

> **NOTA**: O array deve ter exatamente 12 itens (jan-dez). Se o ano ainda nao terminou, preencher meses futuros com 0.

#### Query BigQuery

```sql
SELECT
  EXTRACT(MONTH FROM trip_date) AS month_num,
  COUNT(*) AS trips
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
GROUP BY month_num
ORDER BY month_num
```

#### Pos-processamento

```
1. Mapear month_num para nomes: {1: "Janeiro"/"Jan", 2: "Fevereiro"/"Fev", ...}
2. Identificar peakMonth: mes com MAX(trips)
3. Identificar lowMonth: mes com MIN(trips) (excluir meses com 0 se ano incompleto)
4. Normalizar trips se necessario (se valores forem muito grandes, dividir por 1000)
```

---

### 6. `savings` (object) — Economia gerada

```typescript
{
  totalSaved: number        // Economia total (ex: 12.4)
  totalSavedUnit: string    // "M" ou "bi"
  breakdown: Array<{
    label: string           // Descricao da fonte de economia
    value: number           // Valor economizado
    unit: string            // "M" ou "bi"
  }>
  insightText: string       // Frase narrativa sobre a economia
}
```

#### Queries BigQuery

**totalSaved** — Economia total:
```sql
SELECT SUM(savings_amount) AS total_saved
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
  AND savings_amount > 0
```

**breakdown por reservas antecipadas** (reservas com 14+ dias de antecedencia):
```sql
SELECT SUM(savings_amount) AS saved_advance
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
  AND advance_booking_days >= 14
  AND savings_amount > 0
```

**breakdown por aderencia a politica** (viagens dentro da politica):
```sql
SELECT SUM(savings_amount) AS saved_policy
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
  AND in_policy = TRUE
  AND savings_amount > 0
```

**breakdown por self-booking**:
```sql
SELECT SUM(savings_amount) AS saved_selfbooking
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
  AND booking_type = 'self-booking'
  AND savings_amount > 0
```

**insightText** — Gerar com IA a partir dos dados:
```
Input para o Claude: "Gere uma frase curta e especifica sobre economia de viagens corporativas.
Dados: economia total R$ {totalSaved}M, {pct_advance}% da economia veio de reservas antecipadas,
quem reservou com 14+ dias economizou {pct_diff}% mais que a media."
```

> **NOTA sobre calculo de savings**: Se a base nao tiver `savings_amount` direto, calcular como diferenca entre tarifa cheia (rack rate) e tarifa paga. Se nao houver rack rate, consultar o time de produto sobre como economia e calculada.

---

### 7. `profiles` (array) — Perfis de viajante

```typescript
Array<{
  label: string              // Nome do perfil (ex: "O Planejador Eficiente")
  emoji: string              // Identificador de icone: "check-circle" ou "lightning"
  description: string        // Descricao curta
  stats: Array<{
    label: string            // Nome da metrica
    value: string            // Valor formatado
  }>
  traits: string[]           // Lista de caracteristicas
}>
```

> Espera-se **2 perfis contrastantes**. A classificacao deve ser baseada em clustering real ou regras de negocio.

#### Query BigQuery — Dados para classificacao

```sql
SELECT
  employee_id,
  AVG(advance_booking_days) AS avg_advance,
  COUNT(*) AS total_trips,
  COUNT(DISTINCT destination_city) AS cities_visited,
  AVG(CASE WHEN in_policy THEN 1.0 ELSE 0.0 END) AS policy_compliance_rate,
  AVG(savings_amount) AS avg_savings_per_trip,
  CASE
    WHEN AVG(advance_booking_days) >= 14 AND AVG(CASE WHEN in_policy THEN 1.0 ELSE 0.0 END) >= 0.90
      THEN 'planejador_eficiente'
    WHEN AVG(advance_booking_days) <= 3
      THEN 'viajante_ultima_hora'
    WHEN COUNT(DISTINCT destination_city) >= 10
      THEN 'explorador'
    ELSE 'regular'
  END AS profile_type
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
GROUP BY employee_id
```

#### Pos-processamento

```
1. Agrupar viajantes por profile_type
2. Selecionar os 2 perfis mais frequentes (ou mais interessantes narrativamente)
3. Para cada perfil, calcular:
   - Mediana de aderencia a politica
   - Mediana de cidades visitadas
   - Mediana de economia por viagem
   - Mediana de antecedencia
4. Montar labels, descriptions e traits a partir dos dados
5. Ou: enviar os dados agregados ao Claude para gerar os textos
```

#### Labels sugeridos por profile_type

| profile_type | label | emoji | description |
|---|---|---|---|
| planejador_eficiente | O Planejador Eficiente | check-circle | Reserva com antecedencia e segue a politica |
| viajante_ultima_hora | O Viajante de Ultima Hora | lightning | Flexivel, rapido e sempre entrega resultados |
| explorador | O Explorador | globe | Muitos destinos, presenca nacional |

---

### 8. `aiInsight` (object) — Insight gerado por IA

```typescript
{
  text: string      // Paragrafo com insight acionavel
  caption: string   // Frase de fechamento
}
```

> Este campo deve ser **gerado pelo Claude a partir de dados reais**, nao consultado no BigQuery.

#### Dados de entrada para geracao

Fornecer ao Claude:
```
- Total de viagens: {totalTrips}
- Total economizado: R$ {totalSaved}M
- % de viagens dentro da politica: {policy_rate}%
- Rota mais frequente: {top_route}
- Mes de pico: {peakMonth}
- Reducao de gastos fora da politica em empresas com retrospectiva mensal: calcular se disponivel
- Padrao mais comum de reserva de ultima hora: dia da semana + rota
```

#### Query auxiliar — Padrao de reservas de ultima hora

```sql
SELECT
  EXTRACT(DAYOFWEEK FROM trip_date) AS day_of_week,
  CONCAT(origin_city_code, '-', destination_city_code) AS route,
  COUNT(*) AS count
FROM `dataset.trips`
WHERE EXTRACT(YEAR FROM trip_date) = @year
  AND status = 'completed'
  AND advance_booking_days <= 3
GROUP BY day_of_week, route
ORDER BY count DESC
LIMIT 1
```

#### Prompt para geracao

```
Gere um insight de retrospectiva anual da Onfly em 2 frases.
Dados: [inserir dados acima].
Tom: especifico, corporativo, util. Nao use buzzwords.
Formato: paragrafo curto + frase de fechamento separada.
```

`caption` pode ser fixo: "Isso e inteligencia aplicada. Nao e um chatbot — e contexto que muda decisoes."

---

### 9. `teams` (array) — Destaques de times e pessoas

```typescript
Array<{
  highlight: string   // Categoria do destaque (ex: "O time que mais viajou")
  name: string        // Nome do time ou pessoa
  detail: string      // Detalhe quantitativo
  icon: string        // "envelope", "trophy", ou "star"
}>
```

> Espera-se **3 destaques**: time com mais viagens, time mais eficiente, pessoa destaque.

#### Queries BigQuery

**Time que mais viajou**:
```sql
SELECT
  department AS team_name,
  COUNT(*) AS total_trips
FROM `dataset.trips` t
JOIN `dataset.employees` e ON t.employee_id = e.id
WHERE EXTRACT(YEAR FROM t.trip_date) = @year
  AND t.status = 'completed'
GROUP BY department
ORDER BY total_trips DESC
LIMIT 1
```
→ `{ highlight: "O time que mais viajou", name: "{team_name}", detail: "{total_trips} viagens", icon: "envelope" }`

**Time mais eficiente** (maior compliance):
```sql
SELECT
  department AS team_name,
  ROUND(AVG(CASE WHEN in_policy THEN 1.0 ELSE 0.0 END) * 100) AS compliance_pct
FROM `dataset.trips` t
JOIN `dataset.employees` e ON t.employee_id = e.id
WHERE EXTRACT(YEAR FROM t.trip_date) = @year
  AND t.status = 'completed'
GROUP BY department
HAVING COUNT(*) >= 50  -- minimo de viagens para ser relevante
ORDER BY compliance_pct DESC
LIMIT 1
```
→ `{ highlight: "O time mais eficiente", name: "{team_name}", detail: "{compliance_pct}% dentro da politica", icon: "trophy" }`

**Pessoa destaque** (melhor combinacao de volume + compliance):
```sql
SELECT
  e.name AS employee_name,
  COUNT(*) AS total_trips,
  SUM(CASE WHEN NOT in_policy THEN 1 ELSE 0 END) AS exceptions
FROM `dataset.trips` t
JOIN `dataset.employees` e ON t.employee_id = e.id
WHERE EXTRACT(YEAR FROM t.trip_date) = @year
  AND t.status = 'completed'
GROUP BY e.name
HAVING total_trips >= 15 AND exceptions = 0
ORDER BY total_trips DESC
LIMIT 1
```
→ `{ highlight: "O destaque do ano", name: "{employee_name}", detail: "Planejador(a) eficiente — {total_trips} viagens, zero excecoes", icon: "star" }`

---

### 10. `cta` (object) — Textos de call-to-action

```typescript
{
  lineOne: string        // "Essa foi a retrospectiva da plataforma."
  lineTwo: string        // "Agora imagine a sua."
  primaryLabel: string   // "Ver minha retrospectiva"
  secondaryLabel: string // "Quero a do meu time"
}
```

```
Origem: configuracao fixa, nao precisa de query.
```

---

## Tabelas BigQuery esperadas

As queries acima assumem a existencia destas tabelas. **Adaptar nomes de tabela e colunas conforme o schema real.**

### `dataset.trips`

| Coluna | Tipo | Descricao |
|---|---|---|
| id | STRING | ID da viagem |
| employee_id | STRING | FK para employees |
| company_id | STRING | FK para companies |
| origin_city | STRING | Cidade origem (nome completo) |
| origin_city_code | STRING | Codigo curto (SP, RJ, BSB...) |
| destination_city | STRING | Cidade destino (nome completo) |
| destination_city_code | STRING | Codigo curto |
| trip_date | DATE | Data da viagem |
| return_date | DATE | Data de retorno |
| status | STRING | "completed", "cancelled", etc. |
| total_cost | FLOAT | Custo total em BRL |
| savings_amount | FLOAT | Economia vs tarifa cheia |
| advance_booking_days | INT | Dias de antecedencia da reserva |
| booking_type | STRING | "self-booking", "solicitacao", "emergencial" |
| in_policy | BOOLEAN | Viagem dentro da politica? |

### `dataset.employees`

| Coluna | Tipo | Descricao |
|---|---|---|
| id | STRING | ID do colaborador |
| name | STRING | Nome completo |
| department | STRING | Time/departamento |
| company_id | STRING | FK para companies |

### `dataset.companies`

| Coluna | Tipo | Descricao |
|---|---|---|
| id | STRING | ID da empresa |
| name | STRING | Nome da empresa |

---

## Fluxo de integracao

```
1. Executar as queries BigQuery (11 queries no total)
2. Pos-processar resultados (formatacao, mapeamento de codigos, classificacao de perfis)
3. Gerar textos com IA (aiInsight.text, profiles.traits, savings.insightText)
4. Montar o objeto RetrospectiveData completo
5. Salvar como JSON ou servir via API
6. O frontend importa o JSON em vez do mock.ts
```

### Exemplo de script de geracao

```typescript
import type { RetrospectiveData } from './types'

async function generateRetrospective(year: number): Promise<RetrospectiveData> {
  // 1. Executar queries BigQuery
  const bigNumbers = await queryBigNumbers(year)
  const topRoutes = await queryTopRoutes(year)
  const monthlyVolume = await queryMonthlyVolume(year)
  const savings = await querySavings(year)
  const profileData = await queryProfileData(year)
  const teamHighlights = await queryTeamHighlights(year)
  const lastMinutePattern = await queryLastMinutePattern(year)

  // 2. Classificar perfis
  const profiles = classifyProfiles(profileData)

  // 3. Gerar textos com IA
  const aiInsight = await generateAIInsight({ bigNumbers, topRoutes, monthlyVolume, lastMinutePattern })
  const insightText = await generateSavingsInsight(savings)

  // 4. Montar objeto
  return {
    year,
    company: { name: 'Onfly', logoUrl: '/logo-onfly-azul.svg' },
    bigNumbers,
    map: { topRoutes },
    rhythm: { monthlyVolume, peakMonth: findPeak(monthlyVolume), lowMonth: findLow(monthlyVolume) },
    savings: { ...savings, insightText },
    profiles,
    aiInsight,
    teams: teamHighlights,
    cta: {
      lineOne: 'Essa foi a retrospectiva da plataforma.',
      lineTwo: 'Agora imagine a sua.',
      primaryLabel: 'Ver minha retrospectiva',
      secondaryLabel: 'Quero a do meu time',
    },
  }
}
```

---

## Notas para o dev

- **Nomes de tabelas e colunas sao hipoteticos.** Pecar ao Claude com acesso ao BigQuery para listar as tabelas reais (`SELECT table_name FROM dataset.INFORMATION_SCHEMA.TABLES`) e mapear para as queries acima.
- **Savings pode nao existir diretamente.** Se nao houver `savings_amount`, discutir com produto como calcular (tarifa cheia - tarifa paga, ou negociacao corporativa).
- **Perfis sao flexiveis.** A regra de classificacao pode ser ajustada. O importante e ter 2 perfis contrastantes com dados reais.
- **Textos gerados por IA** (aiInsight, insightText) devem ser regenerados a cada execucao com dados reais.
- **Codigos de cidade** no mapa suportam: SP, RJ, BSB, BH, CWB, POA, SSA, REC, FOR. Se a base tiver outros, adicionar posicoes no componente `MapSection.tsx`.

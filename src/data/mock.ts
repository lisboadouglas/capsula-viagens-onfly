import type { RetrospectiveData } from './types'

export const mockData: RetrospectiveData = {
  year: 2025,
  company: {
    name: 'Onfly',
    logoUrl: '/logo-onfly-azul.svg',
  },
  bigNumbers: {
    totalTrips: 127430,
    totalManaged: 89.2,
    totalManagedUnit: 'M',
    activeCompanies: 2340,
    connectedCities: 412,
  },
  map: {
    topRoutes: [
      { from: 'SP', to: 'RJ', count: 18420 },
      { from: 'SP', to: 'BSB', count: 12890 },
      { from: 'BH', to: 'SP', count: 9730 },
      { from: 'CWB', to: 'SP', count: 7210 },
      { from: 'POA', to: 'SP', count: 6540 },
    ],
  },
  rhythm: {
    monthlyVolume: [
      { month: 'Janeiro', shortMonth: 'Jan', trips: 72 },
      { month: 'Fevereiro', shortMonth: 'Fev', trips: 68 },
      { month: 'Marco', shortMonth: 'Mar', trips: 95 },
      { month: 'Abril', shortMonth: 'Abr', trips: 82 },
      { month: 'Maio', shortMonth: 'Mai', trips: 78 },
      { month: 'Junho', shortMonth: 'Jun', trips: 65 },
      { month: 'Julho', shortMonth: 'Jul', trips: 58 },
      { month: 'Agosto', shortMonth: 'Ago', trips: 74 },
      { month: 'Setembro', shortMonth: 'Set', trips: 85 },
      { month: 'Outubro', shortMonth: 'Out', trips: 88 },
      { month: 'Novembro', shortMonth: 'Nov', trips: 80 },
      { month: 'Dezembro', shortMonth: 'Dez', trips: 42 },
    ],
    peakMonth: 'Marco',
    lowMonth: 'Dezembro',
  },
  savings: {
    totalSaved: 12.4,
    totalSavedUnit: 'M',
    breakdown: [
      { label: 'por reservas antecipadas', value: 7.1, unit: 'M' },
      { label: 'por aderencia a politica', value: 3.2, unit: 'M' },
      { label: 'por self-booking', value: 2.1, unit: 'M' },
    ],
    insightText:
      'Planejamento gera resultado. Em 2025, quem reservou com 14+ dias de antecedencia economizou 34% mais.',
  },
  profiles: [
    {
      label: 'O Planejador Eficiente',
      emoji: 'check-circle',
      description: 'Reserva com antecedencia e segue a politica',
      stats: [
        { label: 'Aderencia a politica', value: '98%' },
        { label: 'Cidades visitadas', value: '8' },
        { label: 'Economia por viagem', value: 'R$ 340' },
      ],
      traits: [
        'Reserva com 14+ dias de antecedencia',
        '98% de aderencia a politica',
        '8 cidades visitadas',
        'Economia media de R$ 340 por viagem',
      ],
    },
    {
      label: 'O Viajante de Ultima Hora',
      emoji: 'lightning',
      description: 'Flexivel, rapido e sempre entrega resultados',
      stats: [
        { label: 'Antecedencia media', value: '1-3 dias' },
        { label: 'Cidades visitadas', value: '12' },
        { label: 'Superpower', value: 'Flexibilidade' },
      ],
      traits: [
        'Reserva com 1-3 dias de antecedencia',
        'Sempre entrega resultados',
        '12 cidades visitadas',
        'Flexibilidade como superpoder',
      ],
    },
  ],
  aiInsight: {
    text: 'Em 2025, equipes que receberam retrospectivas mensais reduziram gastos fora da politica em 23%. O padrao mais comum: reservas de ultima hora em rotas SP-RJ as sextas-feiras.',
    caption:
      'Isso e inteligencia aplicada. Nao e um chatbot — e contexto que muda decisoes.',
  },
  teams: [
    {
      highlight: 'O time que mais viajou',
      name: 'Engenharia',
      detail: '2.847 viagens',
      icon: 'envelope',
    },
    {
      highlight: 'O time mais eficiente',
      name: 'Comercial',
      detail: '96% dentro da politica',
      icon: 'trophy',
    },
    {
      highlight: 'O destaque do ano',
      name: 'Marina Costa',
      detail: 'Planejadora eficiente — 23 viagens, zero excecoes',
      icon: 'star',
    },
  ],
  cta: {
    lineOne: 'Essa foi a retrospectiva da plataforma.',
    lineTwo: 'Agora imagine a sua.',
    primaryLabel: 'Ver minha retrospectiva',
    secondaryLabel: 'Quero a do meu time',
  },
}

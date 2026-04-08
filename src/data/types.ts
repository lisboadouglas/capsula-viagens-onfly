export interface RetrospectiveData {
  year: number
  company: {
    name: string
    logoUrl: string
  }
  bigNumbers: {
    totalTrips: number
    totalManaged: number // in BRL
    totalManagedUnit: string // "M" or "bi"
    activeCompanies: number
    connectedCities: number
  }
  map: {
    topRoutes: Array<{
      from: string
      to: string
      count: number
    }>
  }
  rhythm: {
    monthlyVolume: Array<{
      month: string
      shortMonth: string
      trips: number
    }>
    peakMonth: string
    lowMonth: string
  }
  savings: {
    totalSaved: number
    totalSavedUnit: string
    breakdown: Array<{
      label: string
      value: number
      unit: string
    }>
    insightText: string
  }
  profiles: Array<{
    label: string
    emoji: string
    description: string
    stats: Array<{ label: string; value: string }>
    traits: string[]
  }>
  aiInsight: {
    text: string
    caption: string
  }
  teams: Array<{
    highlight: string
    name: string
    detail: string
    icon: string
  }>
  cta: {
    lineOne: string
    lineTwo: string
    primaryLabel: string
    secondaryLabel: string
  }
}

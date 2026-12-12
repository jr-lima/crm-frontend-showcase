export interface Contact {
  id: string
  organization_id: string
  name: string
  phone: string
  email?: string
  source: string
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  assigned_to?: string
  tags: string[]
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface Deal {
  id: string
  organization_id: string
  contact_id: string
  title: string
  value: number
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
  probability: number
  expected_close_date?: string
  assigned_to?: string
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export const STAGE_COLORS: Record<Deal['stage'], string> = {
  prospecting: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  qualification: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  proposal: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  negotiation: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  closed_won: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  closed_lost: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}

export const STAGE_LABELS: Record<Deal['stage'], string> = {
  prospecting: 'Prospecção',
  qualification: 'Qualificação',
  proposal: 'Proposta',
  negotiation: 'Negociação',
  closed_won: 'Fechado (Ganho)',
  closed_lost: 'Fechado (Perdido)',
}

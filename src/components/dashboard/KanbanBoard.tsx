"use client"

import { cn } from '@/lib/utils'
import { Deal, STAGE_COLORS, STAGE_LABELS } from '@/types/api'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus, GripVertical } from 'lucide-react'

interface KanbanColumnProps {
  stage: Deal['stage']
  deals: Deal[]
  onAddDeal: (stage: Deal['stage']) => void
  onMoveDeal: (dealId: string, newStage: Deal['stage']) => void
}

function KanbanColumn({ stage, deals, onAddDeal, onMoveDeal }: KanbanColumnProps) {
  return (
    <div className="flex flex-col min-w-[300px] max-w-[300px] bg-muted/50 rounded-lg">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={cn(STAGE_COLORS[stage])}>
            {STAGE_LABELS[stage]}
          </Badge>
          <span className="text-sm text-muted-foreground">{deals.length}</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onAddDeal(stage)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-card border rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing"
            draggable
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-medium text-sm">{deal.title}</h4>
              <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {deal.contact_id?.slice(0, 8)}...
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm font-medium">
                {typeof deal.value === 'number' ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(deal.value) : deal.value}
              </span>
              <Badge variant="outline" className={cn(STAGE_COLORS[stage], 'text-xs')}>
                {STAGE_LABELS[stage]}
              </Badge>
            </div>
          </div>
        ))}
        {deals.length === 0 && (
          <div className="text-center text-muted-foreground py-4 text-sm">
            Arraste um negócio para cá ou clique em +
          </div>
        )}
      </div>
    </div>
  )
}

interface KanbanBoardProps {
  deals: Deal[]
  onAddDeal: (stage: Deal['stage']) => void
  onMoveDeal: (dealId: string, newStage: Deal['stage']) => void
}

export function KanbanBoard({ deals, onAddDeal, onMoveDeal }: KanbanBoardProps) {
  const stages: Deal['stage'][] = [
    'prospecting',
    'qualification',
    'proposal',
    'negotiation',
    'closed_won',
    'closed_lost',
  ]

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {stages.map((stage) => (
        <KanbanColumn
          key={stage}
          stage={stage}
          deals={deals.filter((d) => d.stage === stage)}
          onAddDeal={onAddDeal}
          onMoveDeal={onMoveDeal}
        />
      ))}
    </div>
  )
}

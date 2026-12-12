export interface WhatsAppMessage {
  id: string
  organization_id: string
  contact_id?: string
  message_id: string
  from_number: string
  to_number: string
  body: string
  media_url?: string
  direction: 'inbound' | 'outbound'
  status: 'received' | 'sent' | 'delivered' | 'read' | 'failed'
  timestamp: string
}

export interface WhatsAppTemplate {
  id: string
  name: string
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION'
  language: string
  components: WhatsAppTemplateComponent[]
  status: 'APPROVED' | 'PENDING' | 'REJECTED'
}

export interface WhatsAppTemplateComponent {
  type: 'HEADER' | 'BODY' | 'FOOTER' | 'BUTTONS'
  text?: string
  format?: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'
  example?: Record<string, string[]>
  buttons?: WhatsAppTemplateButton[]
}

export interface WhatsAppTemplateButton {
  type: 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER'
  text: string
  url?: string
  phone_number?: string
}

export const MESSAGE_STATUS_COLORS: Record<WhatsAppMessage['status'], string> = {
  received: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  sent: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  delivered: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  read: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}

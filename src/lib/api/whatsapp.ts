import api from './client'
import type { WhatsAppTemplate, WhatsAppMessage } from '@/types/whatsapp'

export const whatsappApi = {
  getTemplates: () => api.get<WhatsAppTemplate[]>('/whatsapp/templates'),
  createTemplate: (data: Partial<WhatsAppTemplate>) => api.post('/whatsapp/templates', data),
  updateTemplate: (id: string, data: Partial<WhatsAppTemplate>) => api.put(`/whatsapp/templates/${id}`, data),
  deleteTemplate: (id: string) => api.delete(`/whatsapp/templates/${id}`),
  syncTemplates: () => api.post('/whatsapp/templates/sync'),
  
  getMessages: (params?: { contact_id?: string; limit?: number }) => 
    api.get<WhatsAppMessage[]>('/whatsapp/messages', { params }),
  
  sendMessage: (data: { to: string; body: string; media_url?: string }) => 
    api.post('/whatsapp/send', data),
  
  getStatus: () => api.get('/whatsapp/status'),
}

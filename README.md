# CRM Imobiliário Frontend Showcase

> **Sanitized portfolio version** — Internal URLs, production config, and real data removed.

## Visão Geral

Dashboard Next.js 14 (App Router) para CRM imobiliário com integração WhatsApp Business:
- **Kanban Pipeline** — Drag-and-drop com dnd-kit, optimistic updates
- **WhatsApp Templates** — Criar/editar/sincronizar templates HSM, preview ao vivo
- **WhatsApp Widget** — QR pairing, status de conexão, lista de mensagens via SSE
- **Autenticação** — NextAuth + JWT, rotas protegidas
- **Responsivo** — Mobile-first, funciona em phone/tablet/desktop

## Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5 (strict mode) |
| **Styling** | Tailwind CSS + shadcn/ui-style components |
| **State Management** | TanStack Query (server) + React Context (auth) |
| **Real-time** | Server-Sent Events (EventSource) |
| **Forms** | React Hook Form + Zod validation |
| **Charts** | Recharts |
| **Drag & Drop** | dnd-kit |
| **Testes** | Jest + React Testing Library |

## Estrutura do Projeto

```
crm-frontend-showcase/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── auth/              # Login, register, forgot-password
│   │   ├── dashboard/         # Contacts, deals (Kanban), messages, pipeline, whatsapp
│   │   ├── whatsapp/          # Templates, media, broadcasts, chatbot, instances, webhooks
│   │   ├── api/health/        # Health endpoint
│   │   └── layout.tsx         # Root layout
│   ├── components/
│   │   ├── ui/                # Base components (Button, Card, Dialog, Table, …)
│   │   ├── layout/            # Shell: Sidebar, Header, DashboardLayout, AuthLayout
│   │   ├── dashboard/         # KanbanBoard
│   │   └── whatsapp/          # WhatsAppWidget, TemplateEditor, PreviewPane, …
│   ├── context/               # AuthContext
│   ├── hooks/                 # useApi (TanStack Query hooks)
│   ├── lib/
│   │   ├── api/               # Backend API client
│   │   ├── query/             # QueryProvider
│   │   └── utils.ts           # Helpers (cn, formatCurrency, formatDate, …)
│   ├── types/                 # TypeScript types (api, whatsapp)
│   └── styles/                # Global styles
├── public/                    # Static assets
├── .env.example               # Environment template
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # Tailwind config
├── next.config.js             # Next.js config
├── jest.config.js             # Jest config
├── Dockerfile                 # Multi-stage build
├── docker-compose.yml         # Local dev stack
└── README.md
```

## Configuração Local

```bash
# Clone
git clone https://github.com/jr-lima/crm-frontend-showcase.git
cd crm-frontend-showcase

# Install dependencies
npm install

# Environment
cp .env.example .env.local
# Edite .env.local com seus valores

# Start dev server
npm run dev
# → http://localhost:3000
```

## Variáveis de Ambiente

Veja `.env.example` para template completo:

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL (ex: `http://localhost:8000`) |
| `NEXT_PUBLIC_EVOLUTION_URL` | Evolution API URL (ex: `http://localhost:8080`) |
| `NEXT_PUBLIC_EVOLUTION_API_KEY` | Evolution API key (verificação webhook) |

## Principais Funcionalidades

| Feature | Implementação |
|---------|---------------|
| **Kanban Pipeline** | Drag-and-drop (dnd-kit), optimistic updates |
| **WhatsApp Templates** | Criar/editar/sincronizar templates HSM, preview ao vivo |
| **WhatsApp Widget** | QR pairing, status conexão, mensagens via SSE |
| **Auth** | NextAuth + JWT, rotas dashboard protegidas |
| **Responsivo** | Mobile-first, phone/tablet/desktop |

## Scripts Disponíveis

```bash
npm run dev          # Dev server (porta 3000)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint (next lint)
npm run type-check   # tsc --noEmit
npm test             # Jest + React Testing Library
```

## Design System (Tokens de Cor)

Todas as cores usam tokens semânticos do Tailwind com propriedades CSS customizadas:

| Token | Uso | Dark-mode |
|-------|-----|-----------|
| `bg-primary` | Brand / ações primárias | ✓ |
| `bg-success` | Positivo / conectado / aprovado | ✓ |
| `bg-warning` | Atenção / pendente / carregando | ✓ |
| `bg-destructive` | Erro / falha / destrutivo | ✓ |
| `bg-muted` / `text-muted-foreground` | Superfícies / texto secundário | ✓ |
| `bg-card` | Card / modal backgrounds | ✓ |
| `bg-popover` | Popover / dropdown backgrounds | ✓ |

## Deploy

```bash
# Build production
npm run build

# Docker
docker build -t crm-frontend .
docker run -p 3000:3000 crm-frontend
```

## Segurança

Este repositório é uma **versão sanitizada** para portfólio:
- ❌ Nenhuma URL de produção real (VPS, domínios reais)
- ❌ Nenhuma chave de API real
- ❌ Nenhum dado de clientes/imóveis reais
- ❌ Nenhuma configuração interna sensível
- ✅ Apenas estrutura, componentes e padrões de código

**Original:** Repositório privado `jr-lima/crm-frontend-next` (produção)

---

*Parte do portfólio de José Costa de Lima Jr — [github.com/jr-lima](https://github.com/jr-lima)*

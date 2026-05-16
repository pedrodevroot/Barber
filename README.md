# Studio Barber 33 — Landing Page

Landing page moderna em **React + TypeScript + Vite + Tailwind CSS** com agendamento integrado ao **Google Agenda**, tema claro/escuro e design totalmente responsivo.

## Stack

- React 18 + TypeScript
- Vite (build/dev rápido)
- Tailwind CSS (paleta branco + azul claro)
- lucide-react (ícones)
- Google Calendar API (gapi + Google Identity Services)

## Recursos

- Hero com CTA destacado
- Catálogo de serviços com preços e duração
- Seção sobre o barbeiro + depoimentos
- **Formulário de agendamento** com slots dinâmicos
- Galeria de trabalhos
- Mapa, WhatsApp, redes sociais
- **Tema claro/escuro** com persistência (localStorage) e respeito ao `prefers-color-scheme`
- Mobile-first, layouts adaptados em sm/md/lg
- Header fixo com blur ao rolar e menu hamburguer

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Abre em http://localhost:5173

## Modos de agendamento

O serviço de calendário tem dois modos, controlados por `VITE_BOOKING_MODE`:

### Modo `mock` (padrão)

Funciona sem nenhuma configuração. Os agendamentos são salvos no `localStorage` apenas para demonstração. Ideal para desenvolver a UI ou apresentar a página.

### Modo `live` — Google Calendar real

Passo a passo:

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/).
2. Crie um projeto (ex: `barbearia-agendamento`).
3. Em **APIs & Services → Library**, habilite **Google Calendar API**.
4. Em **APIs & Services → Credentials**:
   - Crie uma **API Key**. Restrinja por aplicativo (HTTP referrers) e por API (Calendar API).
   - Crie um **OAuth Client ID** do tipo **Web application**:
     - Origens JS autorizadas: `http://localhost:5173` e seu domínio de produção
5. Em **OAuth consent screen**, configure como **External** e adicione o e-mail do barbeiro como Test user (ou publique).
6. Preencha o `.env`:

   ```bash
   VITE_GOOGLE_CLIENT_ID=...apps.googleusercontent.com
   VITE_GOOGLE_API_KEY=AIza...
   VITE_GOOGLE_CALENDAR_ID=primary   # ou o ID do calendário específico
   VITE_BOOKING_MODE=live
   ```

7. Rode `npm run dev`. Ao tentar agendar, o barbeiro será solicitado a fazer login no Google e autorizar o acesso ao calendário. Os eventos serão criados com convite por e-mail para o cliente.

> **Importante (produção):** o fluxo OAuth client-side guarda o token em memória do browser. Para um ambiente multi-cliente em produção, considere uma camada de backend (ex: Vercel Functions, Cloudflare Workers) que armazene um *refresh token* do barbeiro de forma segura e exponha endpoints como `/api/calendar/available-slots` e `/api/calendar/book`. O arquivo `src/services/googleCalendar.ts` está estruturado para que essa migração seja simples — basta substituir as funções `getAvailableSlotsLive` e `createEventLive` por chamadas `fetch` ao seu backend.

## Estrutura

```
src/
├── App.tsx
├── main.tsx
├── index.css                  # Tailwind + classes utilitárias
├── vite-env.d.ts
├── components/
│   ├── About.tsx
│   ├── Booking.tsx            # formulário + integração calendário
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Gallery.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   └── ThemeToggle.tsx
├── contexts/
│   └── ThemeContext.tsx       # tema claro/escuro com localStorage
├── data/
│   └── services.ts            # catálogo de serviços
└── services/
    └── googleCalendar.ts      # mock + live API
```

## Configurações

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_BOOKING_MODE` | `mock` | `mock` ou `live` |
| `VITE_BUSINESS_HOURS_START` | `9` | Início do expediente (24h) |
| `VITE_BUSINESS_HOURS_END` | `19` | Fim do expediente |
| `VITE_LUNCH_BREAK_START` | `12` | Início do almoço |
| `VITE_LUNCH_BREAK_END` | `13` | Fim do almoço |
| `VITE_GOOGLE_CALENDAR_ID` | `primary` | ID do calendário do barbeiro |

Domingos são bloqueados automaticamente. Para customizar, edite `isSunday` em `src/services/googleCalendar.ts`.

## Build de produção

```bash
npm run build
npm run preview
```

Deploy sugerido: **Vercel** ou **Netlify** (publicar pasta `dist/`).

## Customização rápida

- **Cores**: edite a paleta `brand` em `tailwind.config.js`
- **Serviços**: edite `src/data/services.ts`
- **Logo / nome**: edite `Header.tsx` e `Footer.tsx`
- **Textos**: cada seção é um componente isolado em `src/components/`

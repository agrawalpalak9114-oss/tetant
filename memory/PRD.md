# MyPlatform — Multi-tenant Website Builder (Frontend-only)

## Problem Statement
Build the UI for myplatform.com — a multi-tenant, white-label website builder platform (Webflow/Wix style). Any business type can register as a tenant (schools, hospitals, clinics, restaurants, shops, agencies). Frontend only, backend not required for this phase.

## Architecture
- React 19 + React Router 7 + Tailwind + shadcn/ui
- State: React Context + localStorage (no backend)
- Two surfaces:
  1. **Platform Shell** (`myplatform.com`): marketing + tenant onboarding
  2. **Tenant App** (`/t/:websiteId/...`): scoped admin + employee UI

## Implemented (Apr 27, 2026)
### Platform Shell (`/`)
- `/` Home — Odoo-inspired hero, features, templates grid, 4-step how-it-works, pricing (dark), CTA
- `/templates` — Gallery with category filter, search, preview dialog
- `/pricing` — 3-tier plans
- `/register` — 4-step wizard (business type → template → domain → plan) → creates website
- `/login` — Phone/email + OTP (demo 1234)
- `/dashboard` — Website selector cards (role badge, plan, status, Enter CTA)
- `/super-admin` — Stats + all-tenants table with suspend/reactivate

### Tenant Admin (`/t/:websiteId/admin/*`)
- Overview — stats, activity feed, quick actions
- Team — invite, role toggle, revoke, remove (admin/sub_admin/employee)
- Website builder — sections toggle + edit, branding (color picker, logo, tagline, live preview), media upload, SEO preview, custom domain
- Chat — scoped team room with pinned messages, live indicator, member sidebar
- Settings — business profile, plan switch, template switch, notifications, danger zone

### Tenant App / Employee (`/t/:websiteId/app/*`)
- Workspace — tasks, today's schedule, announcements
- Content — read/edit sections admin allowed (lock states)
- Chat — same scoped room (no moderation)
- Profile — personal info, notification prefs

### Shared
- Mock data: 9 templates, 3 seed websites, 3 plans, 6 tenants (super admin)
- data-testid on all interactive elements
- Green primary (#16a34a), Plus Jakarta Sans + Instrument Serif display
- Fully mocked auth flow: scoped JWT simulated via `scoped` state

## Backlog (P1/P2)
- P1: Real backend (Tenants, Websites, Users, UserWebsite, Messages)
- P1: Real multi-tenant domain routing (tenant.myplatform.com)
- P1: SignalR/WebSocket chat wiring
- P2: Visual drag-drop section reorder
- P2: Template marketplace pagination + search index
- P2: Super admin billing/stripe integration
- P2: File upload for media library

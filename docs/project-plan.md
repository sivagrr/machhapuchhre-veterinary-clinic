# Machhapuchre Veterinary Clinic — Project Plan

Status: planning draft  
Last updated: 13 December 2026  
Project location: `D:\IT\machhapuchre veterinary clinic`

## 1. Purpose

Build an original website and appointment system for Machhapuchre Veterinary Clinic. The public site should help pet owners understand the clinic's services, find its hours and location, and request a visit. Staff should be able to review and manage those requests without relying on a separate backend application.

The Kathmandu Veterinary Clinic website is a **functional reference** for the kinds of information a veterinary site may contain. Its branding, layout, copy, imagery, and product listings are not source material for this project.

## 2. First release

### Public website

| Page | Main purpose |
| --- | --- |
| Home | Explain the clinic, show key services, hours, location, and a clear appointment action. |
| Services | Describe each service with a short summary and an appointment link. |
| About | Introduce the clinic, team, facilities, and approach to care. |
| Articles | Publish practical pet care articles approved by clinic staff. |
| Contact | Show confirmed contact details, directions, hours, and an enquiry option. |
| Request appointment | Collect owner, pet, preferred time, reason for visit, and contact details. |

### Staff and admin

- Staff can view appointment requests, confirm or decline them, propose a new time, and mark a visit completed.
- Admin can manage services, business hours, staff profiles, and articles.
- Admin can grant or remove staff access.
- Each appointment status change records who made it and when.

### Appointment states

`requested → confirmed → completed`  
`requested → reschedule proposed → confirmed`  
`requested/confirmed → cancelled`

A submitted request is **not** an automatically confirmed appointment. The interface must say this clearly and show the current status.

## 3. Later phases

1. Pet owner accounts with multiple pet profiles and appointment history.
2. Staff maintained vaccination and treatment records, with access limited to the owner and authorized staff.
3. Reminder emails or messages, after the clinic chooses a provider and approves the wording.
4. A shop with inventory and orders. Payments and delivery are separate decisions; no checkout should appear before those operations are defined.

## 4. Roles and permissions

| Role | Access |
| --- | --- |
| Visitor | Read public pages and submit an appointment request. |
| Pet owner (later phase) | Manage own pets and view own appointments. |
| Staff | Review and update appointment requests; view only information needed for care. |
| Admin | Manage staff, clinic content, services, schedules, and all appointments. |

Every protected server action and API endpoint must check the session and role. Hiding a button in the UI is insufficient access control.

## 5. Original visual direction

- Calm, trustworthy, and local: warm cream surfaces, deep forest green, and a restrained terracotta accent.
- Use a simple Machhapuchre silhouette as a supporting motif, not a large repeated illustration.
- Use clear type, generous spacing, and real photographs supplied or licensed for the clinic. Do not reuse the reference site's photographs or logo.
- Put “Request an appointment” near the top, with a visible phone/contact option for urgent needs.
- On mobile, keep navigation, hours, and booking easy to reach without oversized hero artwork.
- Use readable contrast, visible keyboard focus, descriptive image text, and reduced motion support.

### Home page order

1. Header: logo, Services, About, Articles, Contact, Request appointment.
2. Hero: clinic message, real photo, appointment and contact actions.
3. Key services with links to full descriptions.
4. How appointment requests work, including response expectations.
5. Team and clinic introduction.
6. Hours and location.
7. Recent articles and footer contact information.

## 6. Technical plan

- **Application:** one Next.js App Router project with TypeScript.
- **Frontend:** Server Components for content pages; Client Components only for interactive forms and controls.
- **Backend:** server-side functions for forms and business rules; Route Handlers where a public API or external integration is needed.
- **Database:** PostgreSQL for appointments, services, staff profiles, articles, and eventual pet records. Use schema migrations and backups.
- **Authentication:** an established authentication library with secure, server-managed sessions. Staff invitations and role checks are required before staff tools launch.
- **Media:** object storage for clinic photos and article images. Keep credentials in server-only environment variables.
- **Email:** transaction provider for appointment acknowledgements and status updates; sending failure must not silently erase a request.
- **Deployment:** host the Next.js runtime and database on services selected after the first release requirements and budget are agreed. A static-only host will not run this backend.

Suggested top-level folders: `app/` for pages and API routes, `components/` for shared UI, `lib/` for server-side data and auth, `db/` for schema and migrations, `public/` for approved static assets, and `tests/` for critical flows.

## 7. Core data

| Record | Essential fields |
| --- | --- |
| Service | Name, summary, full description, visibility, display order. |
| Staff profile | Name, role/title, biography, photo, visibility. |
| Clinic hours | Day, opening and closing periods, exception dates. |
| Appointment | Owner name, contact, pet name/species, reason, preferred time, assigned time, status, staff notes, timestamps. |
| Article | Title, slug, summary, body, cover image, author, draft/published state, publication date. |
| User | Identity, role, active state, creation date. |
| Audit event | Appointment, action, actor, timestamp, previous and new status. |

Store the minimum personal information needed for booking. Staff notes and future medical records must never be exposed through public page data or search results.

## 8. Delivery order and acceptance checks

1. **Content and design:** confirm clinic facts, draft page copy, establish a small design system, and approve desktop/mobile layouts.
2. **Public site:** build the five content pages with working navigation, accessible layouts, and accurate hours/contact details.
3. **Booking:** save a request, show a confirmation reference, prevent duplicate submissions, and display a clear pending state.
4. **Staff dashboard:** filter requests, change status with authorization, and record a history of changes.
5. **Content admin:** edit services, hours, staff profiles, and articles without code changes.
6. **Release:** test booking, permissions, mobile layouts, email failure handling, and database backup/restore before launch.

The first release is complete when a visitor can submit a request, staff can process it, and the visitor receives an accurate status message. No real appointment should be shown as confirmed until staff confirms it.

## 9. Information still needed

- Official clinic name spelling, logo, address/map pin, phone, email, and opening hours.
- Confirmed services and which ones can be requested online.
- Whether the clinic wants English, Nepali, or both.
- Booking rules: lead time, available days, duration, emergency instructions, and who responds to requests.
- Real photographs and permission to publish staff names/photos.
- Whether shop, pet accounts, and clinical records belong in the first release or later phases.
- Hosting budget, domain, and preferred email provider.

Until these details are supplied, use clearly marked placeholders in development. Do not invent clinic credentials, pricing, clinical claims, or emergency availability.

## 10. References

- Functional reference: [Kathmandu Veterinary Clinic](https://kathmanduvetclinic.com.np/)
- Framework guide: [Next.js backend for frontend](https://nextjs.org/docs/app/guides/backend-for-frontend)
- Security guide: [Next.js authentication](https://nextjs.org/docs/app/guides/authentication)

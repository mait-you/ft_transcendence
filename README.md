_This project has been created as part of the 42 curriculum by ariyad, mait-you, mofouzi, muidbell_

## Features List (Auth, Events & Admin — `mofouzi`)

- **Authentication & Sessions:** Email/password registration and login (`bcrypt`), JWT access tokens (15m) + rotating `httpOnly` refresh tokens (`24h`, or `30d` with remember-me), `is_active` enforcement on login, refresh, and every authenticated request, plus Google OAuth 2.0 sign-in with CSRF `oauth_state` verification.
- **Role-Based Access Control (RBAC):** Three user roles (`USER`, `ORGANIZER`, `ADMIN`) enforced via `authenticateUser` + `authorizeRoles(...)` on the backend and `GuestRoute` / `ProtectedRoute` on the frontend.
- **Events & Categories:** Full event CRUD and lifecycle workflow (`draft` → `pending` → `approved` → `published` → `completed`, plus `rejected` / `suspended` / `unpublish`), category listing (`GET /api/categories`), and organizer dashboard views (`Dashboard`, `MyEvents`, `CreateEvent`, `EditEvent`).
- **Admin Dashboard & Moderation:** User management (`GET /api/admin/users`, role updates, ban/unban status toggle, hard deletion with `ADMIN_PROTECTED` and self-action guards), event moderation (`approve`, `reject` with reason, `suspend`, `restore`, and `delete` restricted to non-live `draft`, `rejected`, `suspended`, and `completed` events — live `approved`/`published` events must be suspended or unpublished first, and `pending` submissions must be rejected with a reason before deletion), and organizer application review (`approve` promotes applicant to `ORGANIZER`, `reject`, private PDF document viewing).
- **Multiple Languages & Legal Pages:** Complete English (`en`), French (`fr`), and Arabic (`ar`) translations with localized API error messages (`ApiErrors` + `getApiErrorMessage`), plus Eventra Privacy Policy and Terms of Service pages linked from the footer.

## Modules (`mofouzi`)

| Module                               | Type  | Pts | Owner     | Implementation Summary                                                                                                                                                                               |
| ------------------------------------ | ----- | --- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Advanced permissions system          | Major | 2   | `mofouzi` | `authorizeRoles` middleware, route/ownership guards across events & admin endpoints, user CRUD, role/status management, admin-protection guards, and role-scoped frontend routes (`ProtectedRoute`). |
| Remote authentication with OAuth 2.0 | Minor | 1   | `mofouzi` | Google OAuth 2.0 flow (`GET /api/auth/google`, `/api/auth/google/callback`) with `oauth_state` CSRF cookie, verified-email check, account linking/creation, and `/auth/callback` frontend handling.  |
| Multiple languages                   | Minor | 1   | `mofouzi` | `i18next` / `react-i18next` setup with complete `en.json`, `fr.json`, and `ar.json` translations, language switcher, and localized backend error codes mapped via `getApiErrorMessage`.              |

## Individual Contributions (`mofouzi`)

### What I Built

- Implemented backend authentication (`register`, `login`, `refresh`, `logout`), JWT/role middleware (`authenticateUser`, `authorizeRoles`), and Google OAuth 2.0 integration (`googleAuthController.ts`).
- Built core event CRUD, event lifecycle moderation endpoints, category endpoints, and admin user/event/application management APIs (`adminController.ts`, `adminService.ts`, `eventController.ts`, `eventService.ts`), including migrating raw SQL services to Prisma ORM and TypeScript.
- Integrated frontend auth pages (`Login`, `Register`, `OAuthCallback`), organizer event management (`MyEvents`, `CreateEvent`, `EditEvent`), admin management pages (`Users`, `Events`, `OrganizerApplications`), legal pages (`Privacy`, `Terms`), and localized API error handling across `en`/`fr`/`ar`.

### Challenges & Solutions

- **Preventing privilege escalation & self-lockout in Admin APIs:** Added server-side guards in `adminController.ts` / `adminService.ts` (`ADMIN_PROTECTED`, `ADMIN_SELF_STATUS`, `ADMIN_SELF_DELETE`) and disabled protected actions in the Admin Users UI so admins cannot ban, demote, or delete themselves or other admins.
- **Synchronizing event lifecycle states & ticket capacity:** Enforced strict state-machine transitions (`draft`/`rejected` → `pending` → `approved` → `published`, `suspend` → `restore`) on the backend and recomputed `remaining_tickets` from actual ticket records during seeding to avoid phantom seat counts.
- **Localizing backend API errors cleanly across 3 languages:** Standardized backend error responses with machine-readable `code` fields while keeping HTTP statuses and fallback `message`s intact, and mapped them in the frontend via `getApiErrorMessage` so switching between English, French, and Arabic updates error messages immediately.

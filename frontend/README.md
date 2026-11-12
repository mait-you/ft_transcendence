# Eventra Frontend

The frontend for **Eventra**, a modern event discovery, ticketing, and management platform. Built with React 19, TypeScript, Tailwind CSS v4, HeroUI v3, and Vite.

---

## Tech Stack

- **Framework & Runtime**: [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vite.dev/) with `@vitejs/plugin-react` and `@tailwindcss/vite`
- **Styling & Tokens**: [Tailwind CSS v4](https://tailwindcss.com/) with semantic CSS variable tokens (`--ds-*`)
- **UI Components**: Shared design system in `src/components/ui` wrapping [@heroui/react](https://heroui.com/) v3 and [@heroui/styles](https://heroui.com/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes) (`data-theme="light|dark|system"`, storage key `app-theme`)
- **Internationalization**: [i18next](https://www.i18next.com/) & [react-i18next](https://react.i18next.com/) with full RTL support (English, French, Arabic)
- **Validation**: [Zod](https://zod.dev/) v4
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (Lucide icon pack `react-icons/lu`)
- **Scrollbars**: [OverlayScrollbars](https://kingsora.github.io/OverlayScrollbars/) (`overlayscrollbars-react`)

---

## Folder Structure

```text
frontend/
├── DESIGN_SYSTEM.md             # Design system principles, tokens, and component guidelines
├── eslint.config.js             # Flat ESLint configuration
├── i18next.config.ts            # i18next CLI configuration
├── index.html                   # HTML entry point loaded by Vite
├── package.json                 # Frontend dependencies and npm scripts
├── public/                      # Static assets served as-is
│   └── favicon.svg              # Browser tab icon
├── README.md                    # This frontend documentation file
├── src/                         # Application source code
│   ├── assets/                  # Static media, SVG icons, and brand logos
│   ├── components/              # Reusable React components
│   │   ├── auth/                # Protected and guest route wrappers (ProtectedRoute, GuestRoute)
│   │   ├── events/              # Event cards, lists, and search modal
│   │   ├── layout/              # Main layout, responsive Navbar, ProfileMenu, and Footer
│   │   ├── settings/            # LanguageSwitcher and ThemeSwitcher controls
│   │   └── ui/                  # 10 exported design system primitives:
│   │       ├── Alert/           # Notification banners and alerts
│   │       ├── Avatar/          # User avatars, initials fallback, and status badges
│   │       ├── Breadcrumbs/     # Navigation trail with RTL chevron mirroring
│   │       ├── Button/          # Native button wrapper with 8 variants and sizes
│   │       ├── Chip/            # Status badges, category pills, and tags
│   │       ├── Link/            # Accessible hyperlinks with opt-in icon support
│   │       ├── Pagination/      # Pagination controls with size/radius variants
│   │       ├── ResultsState/    # Loading skeletons, error, and empty state handler
│   │       ├── SearchField/     # Search input with clear button and accessible labels
│   │       ├── Tabs/            # Segmented controllers and navigation tablists
│   │       └── index.ts         # Central barrel export for all UI primitives
│   ├── constants/               # Route paths (ROUTES) and global constants
│   ├── contexts/                # Authentication context and provider (AuthProvider)
│   ├── hooks/                   # Custom hooks (useAuth, useEvents, useCategories, etc.)
│   ├── i18n/                    # i18n setup, locale files (en.json, fr.json, ar.json)
│   ├── pages/                   # Route page components
│   │   ├── admin/               # AdminDashboard
│   │   ├── auth/                # Login, Register, OAuthCallback
│   │   ├── errors/              # NotFound error page
│   │   ├── events/              # EventDetails
│   │   ├── internal-tools/      # DesignSystemPreview (/design-system)
│   │   ├── legal/               # Privacy and Terms pages
│   │   ├── organizer/           # Organizer dashboard
│   │   ├── user/                # Profile, MyTickets, BecomeOrganizer
│   │   ├── Home.tsx             # Public landing page
│   │   └── index.ts             # Page barrel export
│   ├── services/                # Axios API client and domain endpoints (auth, events, categories)
│   ├── styles/                  # CSS tokens, theme definitions, and utility overrides
│   │   ├── base.css             # Base resets and typography
│   │   ├── heroui.css           # HeroUI primitive customizations
│   │   ├── themes.css           # Light and dark semantic token definitions
│   │   ├── tokens.css           # Primitive colors, radii, fonts, and spacings
│   │   └── utilities.css        # Reusable utility classes
│   ├── types/                   # TypeScript interfaces and API payload types
│   ├── utils/                   # Formatting helpers (formatDate, formatPrice, etc.)
│   ├── App.tsx                  # App routing and route definitions
│   ├── AppProviders.tsx         # Root providers (BrowserRouter, I18n, Auth, Theme)
│   ├── index.css                # Global CSS entry file imported in main.tsx
│   └── main.tsx                 # React entry point mounting to root DOM element
├── tsconfig.app.json            # TypeScript configuration for the React application
├── tsconfig.json                # Root TypeScript project reference configuration
├── tsconfig.node.json           # TypeScript configuration for Vite/tooling configs
└── vite.config.ts               # Vite configuration with React and Tailwind plugins
```

---

## Development Setup

### Option 1: Docker Compose (Recommended)

The frontend is orchestrated via the root [`compose.yaml`](../compose.yaml) file as part of the full application stack.

1. **Start the frontend container** (along with the required services):

    ```bash
    docker compose up -d frontend
    ```

    Or start the entire platform (Nginx, Frontend, Backend, PostgreSQL):

    ```bash
    docker compose up -d
    ```

2. **Access the application**:
    - Via Nginx reverse proxy (HTTPS): `https://localhost:8443`
    - Direct Vite server (exposed inside Docker network): port `5173`

3. **Useful Docker commands**:
    ```bash
    # Follow frontend logs
    docker compose logs -f frontend

    # Run typecheck inside container
    docker compose exec frontend npm run typecheck

    # Run linter inside container
    docker compose exec frontend npm run lint

    # Stop frontend container
    docker compose stop frontend
    ```

### Option 2: Local Development (Without Docker)

You can run the frontend directly on your host machine with Node.js 24+:

```bash
# From the repository root:
npm --prefix frontend install
npm --prefix frontend run dev
```

The Vite dev server will start at:

```text
http://localhost:5173
```

---

## Scripts & Commands

All commands can be run from the `frontend/` directory or using `npm --prefix frontend`:

| Task                 | Command                | Description                                                    |
| :------------------- | :--------------------- | :------------------------------------------------------------- |
| **Development**      | `npm run dev`          | Starts Vite dev server on port `5173` with HMR                 |
| **Typecheck**        | `npm run typecheck`    | Validates TypeScript types (`tsc -b`)                          |
| **Linting**          | `npm run lint`         | Runs ESLint on all files (`eslint .` from root)                |
| **Lint Fix**         | `npm run lint:fix`     | Automatically fixes auto-fixable lint issues                   |
| **Formatting**       | `npm run format`       | Formats all files using Prettier (`prettier --write .`)        |
| **Format Check**     | `npm run format:check` | Checks code formatting without writing changes                 |
| **Production Build** | `npm run build`        | Runs typecheck then builds optimized assets to `dist/`         |
| **Preview Build**    | `npm run preview`      | Runs local HTTP server previewing the `dist/` production build |

---

## Design System & Component Catalog

The frontend uses a unified, accessible design system that pairs HeroUI primitives with semantic design tokens.

- **Design System Documentation**: See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for full documentation on semantic tokens (`--ds-*`), styling rules, color palettes, spacing, and detailed APIs for all 10 exported UI components.
- **Interactive Component Catalog**:
  An interactive preview page is available at the `/design-system` route:
    - In local development: [`http://localhost:5173/design-system`](http://localhost:5173/design-system)
    - In Docker via Nginx: `https://localhost:8443/design-system`

The `/design-system` page includes:

1. **Interactive Demos**: Live examples for all 10 exported primitives (`Alert`, `Avatar`, `Breadcrumbs`, `Button`, `Chip`, `Link`, `Pagination`, `ResultsState`, `SearchField`, `Tabs`) and raw HeroUI primitives (`TextField`, `Input`, `TextArea`, `Modal`, `Dropdown`).
2. **Design Tokens Reference**: Semantic color swatches, surface scales, status colors, and icon sizing.
3. **Quick Switcher Bar**: Live controls to instantly toggle light mode, dark mode, and Arabic RTL layout directly on the preview page.

---

## Environment Variables

Frontend variables are configured via Vite and must be prefixed with `VITE_`.

Copy `.env.example` in the root directory to `.env` to configure environment variables:

| Variable                                 | Description                                         | Default                   |
| :--------------------------------------- | :-------------------------------------------------- | :------------------------ |
| `VITE_API_URL`                           | Base URL of the backend API                         | `/api` (proxied by Nginx) |
| `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` | Allowed host names for Vite HMR behind Docker proxy | `frontend`                |

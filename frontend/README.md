# Eventra Frontend

Frontend for **Eventra**, an event discovery and ticket management platform.

Built with React, TypeScript, Tailwind CSS, HeroUI, and Vite.

## Tech Stack

- **React 19** + TypeScript
- **Vite 8** – Development and build
- **Tailwind CSS v4** – Styling
- **HeroUI v3** – UI components
- **React Router v7** – Routing
- **Axios** – API requests
- **i18next** – English, French, and Arabic (RTL)
- **Zod** – Validation
- **React Icons** – Icons
- **OverlayScrollbars** – Custom scrollbars

## Project Structure

```text
frontend/
├── public/          # Public assets
├── src/
│   ├── assets/      # Images and icons
│   ├── components/  # Reusable components
│   │   ├── auth/
│   │   ├── events/
│   │   ├── layout/
│   │   ├── settings/
│   │   └── ui/
│   ├── constants/   # Routes and constants
│   ├── contexts/    # Authentication
│   ├── hooks/       # Custom hooks
│   ├── i18n/        # Translations
│   ├── pages/       # Application pages
│   ├── services/    # API requests
│   ├── styles/      # Themes and tokens
│   ├── types/       # TypeScript types
│   ├── utils/       # Helper functions
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Getting Started

### Using Docker (Recommended)

From the project root:

```bash
docker compose up -d
```

Open: `https://localhost:8443`

### Without Docker

Requires Node.js 24+.

```bash
cd frontend
npm install
npm run dev
```

Open: `http://localhost:5173`

## Useful Commands

| Command             | Description              |
| ------------------- | ------------------------ |
| `npm run dev`       | Start development server |
| `npm run build`     | Build for production     |
| `npm run typecheck` | Check TypeScript         |
| `npm run lint`      | Check code issues        |
| `npm run lint:fix`  | Fix lint issues          |
| `npm run format`    | Format code              |
| `npm run preview`   | Preview production build |

With Docker, run commands using:

```bash
docker compose exec frontend npm run lint
```

## Design System

The frontend uses shared UI components with light and dark themes.

**Components:** Alert, Avatar, Breadcrumbs, Button, Chip, Link, Pagination, ResultsState, SearchField, Tabs.

Preview components at:

`http://localhost:5173/design-system`

For more details, see [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Environment Variables

Copy `.env.example` to `.env` in the project root.

Main variable:

```env
VITE_API_URL=/api
```

Frontend environment variables must start with `VITE_`.

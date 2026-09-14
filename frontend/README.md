# Frontend

React + Vite frontend.

## Vite Setup

The frontend was initialized with:

```bash
docker compose run --rm frontend npm create vite@latest . -- --template react --no-immediate
```

The setup selected:

```text
Framework: React
Variant:   JavaScript
Linter:    ESLint
```

`--no-immediate` means Vite creates the project files but does not install dependencies or start the development server.

## Run the Frontend

After cloning the repository, run:

```bash
docker compose up frontend
```

The frontend will be available at:

```text
http://localhost:5173
```

The `frontend` service handles the dependency installation and starts the Vite development server according to `docker-compose.yml`.

## Useful Commands

Start:

```bash
docker compose up frontend
```

Start in background:

```bash
docker compose up -d frontend
```

Stop:

```bash
docker compose stop frontend
```

Install dependencies manually:

```bash
docker compose run --rm frontend npm install
```

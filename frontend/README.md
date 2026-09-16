# Frontend

## Run the Frontend

After cloning the repository, run:

```bash
docker compose up -d frontend
```

The frontend will be available at:

```text
http://localhost:5173
```

The `frontend` service handles the dependency installation and starts the Vite development server according to `docker-compose.yml`.

## Frontend Structure

```txt
frontend/
├── eslint.config.js     # ESLint rules/configuration
├── index.html           # Main HTML page loaded by the browser
├── node_modules/        # Installed npm packages
├── package.json         # Project information, scripts, and dependencies
├── package-lock.json    # Exact versions of installed dependencies
├── public/              # Static files
│  └── favicon.svg       # Browser tab icon
├── README.md            # Project documentation
├── src/                 # Main React source code
│  ├── App.jsx           # Main/root React component
│  ├── assets/           # Images, icons, fonts, etc.
│  ├── components/       # Reusable UI components
│  ├── hooks/            # Reusable React logic
│  ├── index.css         # Global CSS
│  ├── main.jsx          # Starts React and renders App
│  ├── pages/            # Application pages/screens
│  └── services/         # API/backend communication
└── vite.config.js       # Vite configuration
```

## Simple Explaintion

* **React**: React is a JavaScript library for building user interfaces. It lets us create the frontend using reusable components.

* **tailwindcss**: Tailwind CSS is a CSS framework that lets us style the application using CSS classes directly in HTML/JSX.

* **Vite**: Vite is a tool that helps us develop and build our React application.

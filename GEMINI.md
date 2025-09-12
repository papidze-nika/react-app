# GEMINI.md

## Project Overview

This is a minimal React project bootstrapped with Vite. It is configured to use Tailwind CSS for styling and ESLint for code linting.

- **Framework:** React
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Linting:** ESLint

The main entry point for the application is `src/main.jsx`, which renders the root `App` component. The project structure includes a `src/Components` directory, suggesting a component-based architecture.

## Building and Running

### Prerequisites

Ensure you have Node.js and npm installed.

### Installation

Install the project dependencies:

```bash
npm install
```

### Development

To start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

### Building

To build the application for production:

```bash
npm run build
```

The output will be in the `dist` directory.

### Linting

To run the ESLint linter on the project:

```bash
npm run lint
```

### Preview

To preview the production build locally:

```bash.
npm run preview
```

## Development Conventions

### Code Style

- The project uses ESLint to enforce code style. The configuration can be found in `eslint.config.js`.
- It is set up for modern JavaScript (ESM) and JSX.

### Components

- Components are organized in the `src/Components` directory.
- The project uses functional components.

### Styling

- Styling is primarily done using Tailwind CSS utility classes.
- Global styles can be found in `src/App.css`.

# TaskFlow

TaskFlow is a responsive task-management dashboard built with React and Vite. It provides a clean workspace for reviewing task statistics, recent assignments, priorities, categories, due dates, and upcoming deadlines.

> This repository contains the frontend dashboard prototype. Task and user data are currently defined in the React components and are not persisted or connected to a backend.

## Features

- Dashboard overview with task totals and status summaries
- Recent task list with priority, category, and due-date details
- Upcoming deadlines panel
- Workspace navigation for dashboard, tasks, upcoming items, and completed tasks
- Header and sidebar profile areas
- Responsive layout for desktop and smaller screens
- Reusable React components for statistics and task cards

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/rizwan-ahmad1/task-management-system.git
cd task-management-system
npm install
```

### Development

Start the local Vite development server:

```bash
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

### Production Build

Create an optimized build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint across the project:

```bash
npm run lint
```

## Project Structure

```text
task-management-system/
├── public/             # Static assets
├── src/
│   ├── components/     # Sidebar, header, task, and statistic components
│   ├── pages/          # Dashboard page
│   ├── App.jsx         # Main application layout
│   ├── App.css         # Application styles
│   ├── index.css       # Global styles
│   └── main.jsx        # React entry point
├── eslint.config.js
├── package.json
└── vite.config.js
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Current Limitations

- Task data is hard-coded and resets when the page is refreshed
- Creating, editing, completing, and deleting tasks are not implemented
- Navigation links are currently UI placeholders
- There is no authentication or backend API

## Contributing

Contributions are welcome. Before submitting a pull request:

1. Create a branch for your changes.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Describe your changes clearly in the pull request.

## License

No license has been specified for this project. All rights remain with the repository owner until a license is added.

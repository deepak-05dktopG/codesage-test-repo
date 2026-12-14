# Todo List Application

## Overview
A production-ready React todo list application built with Vite. It uses modular components, a custom hook for state management, and deployment-ready configuration.

## Project Structure
- `src/App.js`: Top-level component composing the todo interface and providing global state via context or hooks.
- `src/components/TodoList.js`: Manages the collection of todo items and renders each `TodoItem` component.
- `src/components/TodoItem.js`: Represents a single todo item.
- `src/hooks/useTodos.js`: Custom hook for state management.
- `src/index.js`: Vite entry point.
- `vite.config.js`: Vite configuration.
- `package.json`: Project metadata and scripts.

## Import Conventions
- In `src/App.js`, import the todo interface from `./components/TodoList`.
- In `src/components/TodoList.js`, import each todo item component from `./TodoItem`.

## Setup
Prerequisites: Node.js 18+ and npm.
1. Clone the repository.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.
4. Build for production with `npm run build`.
5. Preview the production build with `npm run preview`.

## Available Scripts
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds production-ready static assets in `dist`.
- `npm run preview`: Serves the production build locally for verification.

## Architecture Decisions
- React with functional components and hooks.
- Vite for fast development and production builds.
- Global state is provided by `src/App.js` via context or hooks.
- State management is centralized in a custom hook, such as `useTodos`.
- `src/components/TodoList.js` owns the todo collection and maps items to `TodoItem` components.
- Component boundaries are modular: `App`, `TodoList`, and `TodoItem`.
- Deployment-ready configuration uses the standard Vite build output in `dist`, suitable for static hosting.

## Contribution Guidelines
- Fork the repository and create a feature branch.
- Follow the existing code style and project structure.
- Keep components modular and reusable.
- Add or update tests for new behavior.
- Run `npm run build` to verify production readiness.
- Submit a pull request with a clear description.

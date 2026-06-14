# AuraSpace

## Project Overview
AuraSpace is a React-based productivity workspace designed for solopreneurs, creators, and independent professionals who need a polished, distraction-resistant environment for planning and executing work. It combines task management, note capture, timer controls, and a dark premium aesthetic into a single workspace that supports focused creative flow.

## Key Features
- **Custom dark theme**: Deep midnight visuals, glassmorphic surfaces, and subtle gold accents create a premium, low-glare interface.
- **Workspace organization**: Multi-panel dashboard design to keep tasks, notes, calendar planning, and timer controls available simultaneously.
- **Creator productivity focus**: Built for individual operators with fast task capture, priority tagging, note drafting, and timer-based work sessions.
- **Persistence**: Tasks and notes are saved in `localStorage` so state is preserved across browser sessions.
- **Audio feedback**: Optional interaction sounds for task creation, completion, and timer events.
- **Modular UI**: A component-driven structure that can be extended with new productivity modules and intelligence features.

## Tech Stack
- **React** (functional components, hooks)
- **Vite** (development server and build tooling)
- **JavaScript** (ES modules)
- **CSS-in-JS / embedded styling** via `src/App.jsx`
- **Azure AI packages** installed for future intelligence integrations: `@azure/ai-projects`, `@azure/identity`

## Getting Started
1. Clone the repository.
2. Open the project folder:
   ```bash
   cd auraspace
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the URL shown by Vite (typically `http://localhost:5173`).

## Project Architecture
AuraSpace is structured as a single-page React application with a primary `App.jsx` component that manages:
- application state for the active workspace tab, theme settings, and audio mode
- task state for creating, completing, and deleting work items
- note state for drafting, searching, and editing creative notes
- timer state for pomodoro-style work sessions and cycle controls
- local storage synchronization for persistence across sessions

The architecture is intentionally centralized, making it easy to add new workspace modules, sidebar tools, and intelligence-driven workflows.

## Future Roadmap
AuraSpace is built for modular growth and future intelligence integration. Next steps include:
- adding a dedicated intelligence layer for task suggestions and workflow prompts
- expanding workspace modules for project briefs, resource libraries, and sprint planning
- introducing user settings, theme presets, and keyboard shortcuts
- supporting task import/export and cross-device persistence
# How I Built AuraSpace with GitHub Copilot
Building this project as a solopreneur, GitHub Copilot acted as my AI pair programmer, significantly accelerating my development speed. Key areas where Copilot supported me include:

Code Scaffolding: Rapidly generating the React component structure and boilerplate code for the dashboard, allowing me to focus on high-level logic and UI design.

Debugging & Refactoring: Using Copilot Chat to troubleshoot state management issues and optimize component rendering for better performance.

Architectural Planning: Iterating on the project structure and ensuring modularity, keeping the app ready for future intelligence-driven scaling.

Documentation: Utilizing Copilot to synthesize my project goals into this well-structured documentation.

## License
MIT


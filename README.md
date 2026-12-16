Job Application Board 📋

A modern, interactive React + TypeScript Kanban board designed to streamline the job search process. Track applications across hiring stages with smooth Drag & Drop, real-time search and filtering, and persistent REST API integration.

Preview: (Add screenshots of your Kanban board and the "Add New Application" modal here, e.g., ![Job Application Board](./screenshot.png))

✨ Key Features

<img width="1325" height="1027" alt="JobApplication" src="https://github.com/user-attachments/assets/addbd3c1-7af1-4577-87ec-5f3589ae50f3" />
<img width="1231" height="981" alt="JobApplication1" src="https://github.com/user-attachments/assets/aed874d8-ff58-4535-9f02-141800c3527d" />


Interactive Kanban Workflow & Drag-and-Drop:
<img width="1241" height="1032" alt="JobApplication2" src="https://github.com/user-attachments/assets/c9fb46ee-b4ab-4043-bf71-dada2f99a22f" />


Organize applications across four stages: Wishlist, Applied, Interview, and Offer.

Move cards seamlessly between columns via Drag & Drop (powered by a custom useKanbanDragAndDrop hook) or quick-action navigation buttons (Back / Further).

Full CRUD with REST API (json-server):

Asynchronous GET, POST, PATCH, and DELETE requests encapsulated in a dedicated typed service layer (api.ts).

Graceful handling of loading states and connection errors with a one-click retry mechanism.

Instant Search & Work-Mode Filtering:

Search applications in real time by company name or position title.

Filter cards by work arrangement (All, Remote, Hybrid, On site) with live result counters.

Validated Application Creation Modal:

Reusable modal architecture with client-side validation (Company, Position, Location / Mode, Salary Range, Stage, Applied Date, and Job Link).

🏗️ Project Architecture

The codebase separates UI presentation, domain logic, and API communication into modular components and custom hooks:

job_application_board/
├── db.json                              # Mock REST API database for json-server
└── src/
    ├── ApplicationCardComponents/       # Decomposed sub-components for job cards
    │   ├── CardActions.tsx              # Stage navigation & delete buttons
    │   ├── CardHeader.tsx               # Position title, company & external job link
    │   └── CardMeta.tsx                 # Location, salary range & application date
    ├── BoardError/
    │   └── BoardStates.tsx              # Loading spinner & API connection error views
    ├── components/
    │   ├── AddApplicationModal.tsx      # Form modal for creating new job applications
    │   ├── AplicationCard.tsx           # Draggable job application card wrapper
    │   ├── Header.tsx                   # Top bar with total counter & create trigger
    │   ├── KanbanBord.tsx               # Main 4-column board layout
    │   ├── KanbanColumn.tsx             # Drop-zone column with stage header & count
    │   └── Modal.tsx                    # Reusable modal dialog wrapper
    ├── filters/                         # Search bar & work-mode filter controls
    ├── hooks/
    │   ├── useApplicationFilters.ts     # Search & work-mode filtering logic
    │   ├── useApplicationForm.ts        # Form state & validation rules
    │   ├── useApplications.ts           # CRUD state management & API synchronization
    │   └── useKanbanDragAndDrop.ts      # Drag-and-drop event handlers & column state
    ├── services/
    │   └── api.ts                       # Typed fetch wrappers (GET, POST, PATCH, DELETE)
    ├── types/
    │   └── application.ts               # TypeScript interfaces & status union types
    ├── App.tsx                          # Root application composition
    ├── App.css                          # Component & Kanban board styles
    ├── index.css                        # Global styles & typography
    └── main.tsx                         # Application entry point


🛠️ Tech Stack

React 18+ (Component Composition, Custom Hooks)

TypeScript (Strict typing, Omit utility types, union types)

JSON Server (Local REST API backend with db.json persistence)

Vite (Fast development server & bundler)

CSS3 (Responsive Flexbox/Grid Kanban layout)

🚀 Getting Started

Because this project uses json-server to simulate a real backend, run both the API server and the frontend dev server:

Clone the repository and install dependencies:

git clone https://github.com/AnatoliiZagadaev/Job_Application_Board.git
cd Job_Application_Board/job_application_board
npm install


Start the local REST API (json-server) in the first terminal:

npx json-server db.json --port 3001


The API will be available at http://localhost:3001/applications.

Start the React development server in a second terminal:

npm run dev


Open the local URL shown in your terminal (e.g., http://localhost:5173).

📄 Changelog

See CHANGELOG.md for a history of updates and features.

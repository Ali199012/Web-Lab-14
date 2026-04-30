# Kanban Board - Distributed State Management Laboratory

**Tech Stack:** MERN (React, Express, Node.js)
**State Management:** React Context API + useReducer

## Overview 
This project demonstrates distributed state management by engineering a Kanban board where multiple sibling components stay perfectly in sync without prop drilling, reading and writing from a centralized global state container.

## Setup Instructions

Make sure you have Node.js installed.

1. **Start the Backend:**
    ```bash
    cd backend
    npm install
    node index.js
    ```
    *(The backend runs on http://localhost:5000 and uses a local JSON file for persistence).*

2. **Start the Frontend:**
    Open a new terminal window:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    *(The frontend runs on http://localhost:5173).*

## Implemented Components
All distributed components are implemented and reading from the centralized `TaskContext`:
- `Header` / `TaskBadge`
- `Sidebar` / `ProgressSummary` 
- `NotificationBanner`
- `BoardPanel`
- `Column` (×3)
- `AddTaskModal`

## Verification Requirements
- **Sibling synchronization test:** Implemented. Adding a new task immediately triggers a global re-render, instantaneously syncing the `Header` badge sibling component.
- **Cross-column state propagation test:** Implemented. Moving a task triggers the context reducer, immediately dropping it from the old column, propagating it to the new column, updating the `Sidebar` graphs, and flashing the detached `NotificationBanner`.
- **Async loading state test:** Implemented. A 2-second timeout on the Express backend proves that the `BoardPanel` gracefully handles the global `loading: true` state with a custom loading overlay.

## Reflection
**What state management problem did you face, how did your chosen tool solve it, and what trade-offs did you observe?**

Passing task data between deeply nested siblings caused prop-drilling hell. I utilized React's Context API to create a Single Source of Truth container. It cleanly decoupled state logic from DOM rendering. The trade-off is global re-renders whenever context updates, reducing performance compared to atomic state libraries like Zustand.

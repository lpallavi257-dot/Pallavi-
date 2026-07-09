# TaskSphere | Premium Task Tracker

A beautiful, functional, and developer-friendly task management web application built using **React (Hooks)**, **Vite**, **JavaScript**, and vanilla **CSS**.

## 🚀 Features

- **React Functional Components:** Highly modular code written in clean ES6+ JavaScript.
- **Glassmorphic UI Design:** High-end dark theme incorporating modern design aesthetics, gradients, subtle hover micro-animations, and smooth status transitions.
- **Local Storage Sync:** Syncs and preserves tasks automatically inside the browser's `localStorage`.
- **Filters & Search:** Quick-filter by *All*, *Active*, and *Completed* tasks, combined with deep search-as-you-type querying.
- **Task Priorities:** Color-coded priority badges (`Low`, `Medium`, `High`) for efficient task classification.
- **Progress Tracking:** Interactive progress completion bar that computes percentage metrics dynamically.
- **Responsive Layout:** Optimized to look great on desktop devices, tablets, and phones.

---

## 📂 Project Structure

```text
git foundation/
├── package.json          # Dependency list and dev/build scripts
├── vite.config.js        # Vite bundler options
├── index.html            # Entry point document & external fonts
├── README.md             # Project documentation & run guide
└── src/
    ├── main.jsx          # Bootstrap wrapper running React in strict mode
    ├── App.jsx           # Main state coordinator & layout engine
    ├── index.css         # Custom responsive CSS design system
    └── components/       # Custom React subcomponents
        ├── TaskForm.jsx  # Input handler with validation and priority select
        ├── TaskFilter.jsx# Filtering buttons and search bar
        ├── TaskItem.jsx  # Individual task row with custom checking, tags, and delete action
        └── TaskList.jsx  # Iterative list wrapper handling empty states
```

---

## 🛠️ Getting Started

To install the requirements and preview the application, execute these commands in your shell:

### 1. Install Dependencies
Installs React, Vite, and development tools listed in `package.json`.
```bash
npm install
```

### 2. Run in Development Mode
Launches a fast hot-reloading development server locally.
```bash
npm run dev
```
Once run, Vite will print a local URL (usually `http://localhost:3000`) where you can open the app in your browser.

### 3. Build for Production
Prepares optimized static production files inside a `/dist` folder.
```bash
npm run build
```
# Pallavi-

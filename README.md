# React Docs Mini App

An interactive, draggable document and note card application built with **React**, **Tailwind CSS**, and **Motion (Framer Motion)**. Users can drag floating note cards within a constrained workspace, inspect file metadata, and view task statuses.

## Features

- **Physics-Based Dragging:** Smooth drag-and-drop interactions constrained to the parent viewport with scale and elastic feedback (`motion/react`).
- **Status & Metadata Display:** Displays note descriptions, file sizes, and dynamic close or pending status icons (`react-icons`).
- **Conditional Tag Banners:** Renders color-coded (`blue` / `green`) bottom action or status bars when active.
- **Responsive Dark UI:** Styled with Tailwind CSS utility classes for a sleek, modern card aesthetic.

## Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS
- **Animations:** Motion (`motion/react`)
- **Icons:** React Icons (`react-icons`)

## Project Structure

```text
React-Docs-Mini-App/
├── public/
├── src/
│   ├── components/
│   │   ├── Background.jsx
│   │   ├── Card.jsx
│   │   └── Foreground.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```
### Getting Started
## Prerequisites
```
Node.js (v18 or higher)
npm
```

### Installation

## Clone the repository

```
git clone [https://github.com/saloni873/React-Docs-Mini-App.git](https://github.com/saloni873/React-Docs-Mini-App.git)
cd React-Docs-Mini-App
```
### Install dependencies
```
npm install
```
## Start the development server
```
npm run dev
```
### Component Data Schema
Each Card component expects a data object and a parent container reference for drag boundaries:
```
JavaScript
const sampleData = {
  desc: "Project architecture notes and API endpoint specifications.",
  filesize: "0.9mb",
  close: false,
  tag: {
    isOpen: true,
    tagTitle: "Download Now",
    tagColor: "green", // "blue" | "green"
  },
};
```
Author
Saloni Gautam — @saloni873

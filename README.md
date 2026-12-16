# Pesonal Website

A modern, responsive personal portfolio website built with ReactJS and TypeScript. The project showcases personal information, featured projects, technical skills, and contact details through a clean and interactive user interface.

## Project Overview

**Orangemask Website** is a personal portfolio designed to present development projects, technical expertise, and professional information.

### Features

- Modern and responsive user interface
- Glassmorphism navbar design
- Home, Projects, Tech Stack, and Contact pages
- Dark and Light theme modes
- Circular reveal theme transition
- Mobile-friendly navigation
- Interactive animations and components

## Tech Stack

- **ReactJS** – Frontend library
- **TypeScript** – Programming language
- **Vite** – Development and build tool
- **React Router DOM** – Page navigation
- **Lucide React** – Icons
- **Motion** – Animations
- **CSS3** – Styling and responsive layouts

## Project Folder Structure

```text
orangemask-website/
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.ico
│   └── resume.pdf
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── styles/
│   │       ├── variables.css
│   │       ├── global.css
│   │       └── animations.css
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.tsx
│   │   │   └── Navbar.css
│   │   ├── Footer/
│   │   ├── ThemeToggle/
│   │   ├── Button/
│   │   └── ScrollToTop/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Projects/
│   │   ├── TechStack/
│   │   └── Contact/
│   │
│   ├── context/
│   │   └── ThemeContext.tsx
│   │
│   ├── hooks/
│   │   └── useTheme.ts
│   │
│   ├── data/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Installation

### 1. Install Node.js

Download and install Node.js from:

<https://nodejs.org/>

Verify your installation:

```bash
node -v
npm -v
```

### 2. Create the React TypeScript Project

```bash
npm create vite@latest orangemask-website -- --template react-ts
```

### 3. Navigate to the Project

```bash
cd orangemask-website
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Install Additional Packages

```bash
npm install react-router-dom lucide-react motion react-icons
```

### 6. Run the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build the production version |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## Development

To begin developing, open the project folder in Visual Studio Code:

```bash
code .
```

Modify the components and pages inside the `src/` directory.

## License

This project is created for personal portfolio and educational purposes.

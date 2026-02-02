# My Couture Collection

Welcome to **My Couture Collection**, a Meta-standard React application built with Next.js, featuring an enterprise-grade architecture and a custom design system.

## 🚀 Getting Started

This project is built with:
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Custom Design System)
- **Quality**: ESLint

### Prerequisites

- **Node.js**: v25.5.0
- **Package Manager**: npm 11.8.0

### Installation
 Using Yarn (if npm fails)
npm install -g yarn
yarn install
```

### Running the Project

```bash to start the server
npm run dev 
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🛠️ Extensions & Tools

To match the Meta development environment, the following VS Code extensions were recommended:
- **ESLint**: For real-time linting.
- **Prettier**: For consistent code formatting.
- **Tailwind CSS IntelliSense**: For class autocompletion.
- **Pretty TypeScript Errors**: For readable type errors.
- **GitLens**: For version control insights.

## 📂 Project Architecture

We utilize a scalable `src/` directory structure:

```
src/
├── app/                     # App Router pages and layouts
├── components/              # Reusable UI components
│   ├── ui/                  # Basic atoms (Button, Input)
│   ├── forms/               # Form-specific components
│   ├── layout/              # Header, Footer, Sidebar
│   └── shared/              # Complex shared components
├── lib/                     # Utilities and business logic
│   ├── utils/               # Helper functions (e.g., cn())
│   ├── api/                 # API clients
│   ├── validation/          # Zod schemas
│   └── hooks/               # Custom React hooks
├── types/                   # Shared TypeScript interfaces
└── styles/                  # Global styles (globals.css)
```

## 🎨 Design System

My design system is configured in `tailwind.config.ts` and `globals.css` using CSS variables for theming.
- **Dark Mode**: Class-based strategy.
- **Colors**: Semantic naming (primary, secondary, accent, destructive).
- **Typography**: Custom font scales.

## 📝 Challenges & Solutions

**Dependency Installation**:
During the setup, i faced persistent `ECONNRESET` errors with both npm and yarn.
- *Solution*: i implemented a troubleshooting plan (see `NPM_TROUBLESHOOTING_PLAN.md`) and switched to `yarn` with increased timeouts. Using `npx yarn` helped bypass path issues.

**Architecture**:
We chose the `src/` directory pattern to keep configuration files separate from source code, a standard practice for large-scale applications.

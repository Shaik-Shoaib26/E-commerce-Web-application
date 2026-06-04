# Lumina E-Commerce

A modern, production-ready, full-featured e-commerce Capstone Project built with React 19, Vite, TypeScript, and Tailwind CSS.

## Features

- **Storefront & Product Catalog**: Beautiful product grid with advanced filtering by category and full-text search.
- **Product Details**: Complete item pages showing price, ratings, descriptions, image layouts, and related items.
- **Local Storage Cart**: Full shopping cart functionality (add, remove, quantity update, order summaries) synced with local storage.
- **Dark Mode / Light Mode**: Clean aesthetic transition matching user preference, built with Context API.
- **Responsive & Accessible**: Mobile-first design focusing heavily on semantic HTML, ARIA compliance, and optimal keyboard navigability.
- **Performance Optimized**: Built using lazy loading for React Router views, ensuring a top-tier Lighthouse score and maximum conversion rate.
- **No Backend Required**: 100% frontend SPA relying on carefully constructed local mocks for product data — suitable for static-site generation (SSG) hosting.

## Technology Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- React Router DOM
- Lucide React (Icons)
- clsx & tailwind-merge (Styling utilities)

## Getting Started

Follow these steps to run the project locally.

### 1. Install Dependencies

\`\`\`sh
npm install
\`\`\`

### 2. Run the Development Server

\`\`\`sh
npm run dev
\`\`\`

Open the provided localhost address in your web browser.

### 3. Build for Production

\`\`\`sh
npm run build
\`\`\`

## Deployment to Vercel

This repository is pre-configured and optimized for Vercel deployment.

1. Create a free account at [Vercel](https://vercel.com).
2. Install the Vercel CLI (optional) with \`npm i -g vercel\`, or simply connect your GitHub repository through the Vercel Web Dashboard.
3. Import the project. Vercel will automatically detect the **Vite** framework.
4. The build command will run automatically (\`npm run build\`).
5. A \`vercel.json\` file is included in the project root to ensure single-page application (SPA) routing behaves correctly across direct URLs and page refreshes.

## Capstone Notes
- **Architecture**: Separated thoroughly into `components`, `pages`, `context`, `types`, and `data`.
- **State Management**: Uses React Context (`CartContext.tsx`, `ThemeContext.tsx`) along with custom hooks for predictable component injection. Let the components remain stateless where possible.

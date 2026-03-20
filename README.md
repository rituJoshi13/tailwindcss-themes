# React + TypeScript + Vite + Tailwind CSS

This is a modern web development setup with:

- **Vite** - Lightning-fast build tool and dev server
- **React 19** - UI framework with latest features
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformation with autoprefixer
- **AutoPrefixer** - Automatic vendor prefixes for CSS

## Quick Start

### Development

```bash
npm run dev
```

Starts a local development server at `http://localhost:5173` with hot module replacement (HMR).

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory.

### Preview Build

```bash
npm run preview
```

Preview the production build locally.

### Linting

```bash
npm run lint
```

Runs ESLint to check code quality.

## Project Structure

- `src/` - React components and application code
- `public/` - Static assets
- `dist/` - Production build output
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration with Tailwind and AutoPrefixer
- `vite.config.ts` - Vite configuration

## Tailwind CSS

Tailwind CSS is already configured and integrated. You can use utility classes directly in your components:

```tsx
<div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500">
  <h1 className="text-4xl font-bold text-white">Welcome to Tailwind</h1>
</div>
```

To customize Tailwind, edit `tailwind.config.js`.

## PostCSS & AutoPrefixer

PostCSS processes your CSS with Tailwind CSS and automatically adds vendor prefixes via AutoPrefixer for better browser compatibility.

## ESLint Configuration

This project includes ESLint for code quality. See the eslint.config.js file for details.

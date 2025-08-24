# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Architecture Overview

This is a **NeuroLink Brain-Computer Interface SPA** built with React, TypeScript, and Vite. The application showcases a fictional brain-computer interface device that uses AI/LLM to interpret brain waves.

### Tech Stack
- **React 19** with TypeScript 5.9 for component development
- **Vite 7** for fast development and optimized builds
- **React Router v7** for client-side routing
- **Tailwind CSS v4** with @tailwindcss/postcss plugin (Note: v4 uses `@import "tailwindcss"` syntax)
- **Framer Motion** for animations
- **Lucide React** for icons

### Key Architectural Decisions

1. **Routing Structure**: The app uses React Router with four main routes:
   - `/` - Home page with hero, features, and product showcase
   - `/product` - Product tiers and pricing
   - `/technology` - Technical explanations of the brain-computer interface
   - `/research` - Scientific backing and publications

2. **Component Organization**:
   - `src/pages/` - Route-level components that compose the page layouts
   - `src/components/` - Reusable UI components (Header, Hero, FeatureCard, ProductShowcase)
   - Components use Framer Motion for entrance animations and hover effects

3. **Styling Approach**:
   - Apple-inspired design language with custom color palette
   - Custom CSS classes defined in `src/index.css`: `.gradient-neural`, `.glass-effect`, `.text-gradient`
   - Tailwind customization in `tailwind.config.js` includes neural-themed colors (neural-purple, neural-blue, neural-cyan)
   - Glass morphism effects with backdrop-filter for modern UI

4. **State Management**:
   - Currently uses local component state (useState hooks)
   - Header component tracks scroll position for dynamic styling
   - Mobile menu state management in Header component

### Important Configuration Notes

**Tailwind CSS v4 Setup**:
- Uses `@tailwindcss/postcss` plugin instead of direct `tailwindcss` in postcss.config.js
- Import syntax is `@import "tailwindcss"` not `@tailwind base/components/utilities`
- Custom utilities should be defined as regular CSS classes, not in @layer directives with @apply

**TypeScript Configuration**:
- Strict mode enabled for better type safety
- React JSX transform (no need to import React)
- Target ES2020 with modern JavaScript features

### Development Workflow

When making changes:
1. The development server hot-reloads automatically
2. TypeScript errors appear in the terminal and browser console
3. Tailwind classes are compiled on-demand
4. Vite optimizes dependencies automatically

When adding new pages:
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/Header.tsx`

### Common Issues and Solutions

**Tailwind CSS Errors**: If you see "Cannot apply unknown utility class" errors, ensure you're not using @apply with Tailwind classes in @layer base. Instead, use regular CSS properties.

**PostCSS Configuration**: The project uses `@tailwindcss/postcss` plugin. If CSS compilation fails, verify postcss.config.js uses `'@tailwindcss/postcss': {}` not `tailwindcss: {}`.

**Animation Performance**: Framer Motion animations use GPU-accelerated transforms. Keep animations simple and use `willChange` sparingly to maintain 60fps.
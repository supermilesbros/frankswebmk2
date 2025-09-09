# Technology Stack

## Core Framework

- **Nuxt 4** - Full-stack Vue framework with SSR/SSG capabilities
- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe JavaScript development

## UI & Styling

- **Nuxt UI Pro** - Premium component library with advanced components
- **Nuxt UI** - Base component library (included with Nuxt UI Pro)
- **Tailwind CSS** - Utility-first CSS framework (via Nuxt UI)
- **Iconify** - Icon system with Lucide and Simple Icons collections

### Component Usage

- All Nuxt UI and Nuxt UI Pro components are auto-imported globally
- Use `U` prefix for all components (e.g., `UButton`, `UCard`, `UInput`)
- Components follow consistent API patterns with props, slots, and events
- Built-in accessibility features and keyboard navigation
- Responsive design utilities built into components

### Available Component Categories

- **Layout**: `UContainer`, `UPage`, `UMain`, `UAside`
- **Navigation**: `UHeader`, `UNavigation`, `UBreadcrumb`, `UPagination`
- **Forms**: `UForm`, `UInput`, `UTextarea`, `USelect`, `UButton`
- **Data Display**: `UTable`, `UCard`, `UBadge`, `UAvatar`, `UAlert`
- **Feedback**: `UModal`, `UNotification`, `UToast`, `UProgress`
- **Pro Components**: Advanced components for complex layouts and interactions

## Development Tools

- **ESLint** - Code linting with Nuxt-specific rules
- **vue-tsc** - TypeScript compiler for Vue components
- **PNPM** - Fast, disk space efficient package manager

## Package Manager

This project uses **PNPM** as the package manager. Always use `pnpm` commands instead of `npm` or `yarn`.

## Common Commands

### Development

```bash
pnpm dev          # Start development server on localhost:3000
pnpm build        # Build for production
pnpm preview      # Preview production build locally
pnpm generate     # Generate static site
```

### Code Quality

```bash
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript type checking
```

### Setup

```bash
pnpm install      # Install dependencies
pnpm postinstall  # Prepare Nuxt (runs automatically after install)
```

## Code Style Configuration

- **ESLint**: Uses Nuxt's recommended configuration with stylistic rules
- **Comma Dangle**: Never (trailing commas not allowed)
- **Brace Style**: 1tbs (one true brace style)
- **TypeScript**: Strict mode enabled via Nuxt defaults

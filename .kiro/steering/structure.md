# Project Structure

## Root Directory Organization
```
├── app/                 # Main application code (Nuxt 4 app directory)
├── public/             # Static assets served directly
├── .nuxt/              # Generated Nuxt files (auto-generated, don't edit)
├── node_modules/       # Dependencies (managed by PNPM)
└── .kiro/              # Kiro AI assistant configuration
```

## App Directory Structure
The `app/` directory contains the main application code following Nuxt 4 conventions:

```
app/
├── app.vue            # Root Vue component
├── app.config.ts      # App-level configuration
├── assets/            # Build-time assets (CSS, images, etc.)
├── components/        # Vue components (auto-imported)
├── layouts/           # Layout components
└── pages/             # File-based routing pages
```

## Key Configuration Files
- `nuxt.config.ts` - Main Nuxt configuration
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration (references .nuxt configs)
- `eslint.config.mjs` - ESLint configuration
- `.editorconfig` - Editor formatting rules
- `.env.example` - Environment variables template

## File Naming Conventions
- **Components**: PascalCase (e.g., `MyComponent.vue`)
- **Pages**: kebab-case (e.g., `about-us.vue`)
- **Layouts**: kebab-case (e.g., `default.vue`)
- **Composables**: camelCase starting with `use` (e.g., `useAuth.ts`)
- **Utils**: camelCase (e.g., `formatDate.ts`)

## Auto-Import Behavior
Nuxt automatically imports:
- Components from `app/components/`
- Composables from `app/composables/`
- Utils from `app/utils/`
- Nuxt UI Pro components globally

## Build Output
- `.nuxt/` - Development and build artifacts
- `dist/` - Production build output (created during build)

## Asset Handling
- `app/assets/` - Assets processed by build tools (CSS, images)
- `public/` - Static files served directly (favicon, robots.txt)

## Route Generation
Pages are automatically generated from the `app/pages/` directory structure using file-based routing.
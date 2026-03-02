# CLAUDE.md

## Project Overview

This repository contains 8 identical dashboard implementations, each using a different React UI/styling library, for side-by-side visual comparison. All dashboards share the same layout, data, and tech stack (Vite + React 19 + TypeScript + Recharts).

## Architecture

- Each `dashboard-{name}/` directory is a standalone Vite project
- All dashboards share identical dummy data in `src/data.ts`
- Each runs on a unique port (5001-5008) defined in `vite.config.ts`
- The `report/` directory contains the HTML/PDF comparison report and screenshots

## Dashboard Layout

Every dashboard implements the same layout:
1. Top nav with title, library badge, and light/dark theme toggle
2. 4 stat cards (Revenue, Users, Orders, Growth)
3. 2 Recharts charts (bar chart for revenue, line chart for user growth)
4. Data table with 8 orders and status badges
5. Activity feed with 5 recent items
6. Tech details footer

## Key Patterns

- **Tailwind v4 dark mode**: Requires `@custom-variant dark (&:where(.dark, .dark *));` in CSS for class-based dark mode (default is `prefers-color-scheme`)
- **HeroUI v2 + Tailwind v4**: Needs `@config` directive pointing to a `tailwind.config.ts` with the `heroui()` plugin and content paths for `@heroui/theme/dist/`
- **Chakra UI v3**: Completely different API from v2 — uses `Theme` component's `appearance` prop, not `useColorMode`
- **Mantine v8**: Requires `@mantine/core/styles.css` import

## Report Generation

```bash
cd report
npm install
node generate-pdf.mjs
```

Generates `React-UI-Library-Comparison.pdf` from `index.html` using Puppeteer. The HTML report includes `@media print` styles for proper PDF formatting.

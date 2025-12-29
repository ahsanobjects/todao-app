# Next.js MUI Todo App

A simple but polished **Todo application** built with **Next.js App Router**, **Material UI (MUI)**, and a **design-token–driven theme library**. The entire site uses a single global font via `next/font`.

## Features

- **Next.js App Router (`app/` directory)** with TypeScript
- **MUI UI library** for layout and components
- **Design tokens** for:
  - Colors (primary, secondary, background, text, states)
  - Spacing scale
  - Border radius
  - Elevation (shadows)
  - Typography (headings, body, captions)
- **Central theme library** that:
  - Builds a MUI theme from the design tokens
  - Applies a **global Inter font** to the whole site
  - Exposes custom `palette.elevation` values
- **Todo functionality**
  - Add tasks
  - Mark tasks as complete / incomplete
  - Delete tasks
  - Empty-state messaging and remaining-task counter
- **Theme mode support**
  - Light / dark mode toggle
  - Mode persisted in `localStorage`
- **Todo persistence**
  - Todos are stored in `localStorage` so they survive page refreshes

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **UI Library**: @mui/material, @mui/icons-material
- **Styling / Theming**: MUI theme + Emotion + custom design tokens
- **Fonts**: `next/font` (Inter)

## Project Structure (Relevant Parts)

- `src/app/layout.tsx` – Root layout, applies global font and wraps the app with the MUI theme provider.
- `src/app/page.tsx` – Main Todo page (route `/`) built with MUI components.
- `src/theme/tokens.ts` – Central design tokens (colors, spacing, typography, radius, elevation).
- `src/theme/createTheme.ts` – Function that maps tokens into a MUI `Theme` and defines the global font.
- `src/theme/ThemeRegistry.tsx` – Theme provider wrapper for the App Router.

## Getting Started

Install dependencies (if you haven’t already):

```bash
npm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The main Todo UI lives in `src/app/page.tsx`. Changes to this file will hot-reload in the browser.

## Customization

- **Change design tokens**: Edit `src/theme/tokens.ts` to tweak colors, spacing, radius, or typography across the entire app.
- **Adjust theme behavior**: Update `src/theme/createTheme.ts` to add component overrides or support more modes.
- **Add routes**:
  - `src/app/about/page.tsx` → `/about`
  - `src/app/dashboard/page.tsx` → `/dashboard`

## Deployment

You can deploy this app like any other Next.js project. For example, using Vercel:

1. Push your repo to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Use the default Next.js build settings.

For more details, see the official Next.js deployment docs:  
https://nextjs.org/docs/app/building-your-application/deploying

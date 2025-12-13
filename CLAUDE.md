# CLAUDE.mdl

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application using the App Router architecture, TypeScript, React 19, and Tailwind CSS v4. The project was bootstrapped with `create-next-app` and uses modern tooling.

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Technology Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **React**: 19.2.1
- **TypeScript**: 5.x with strict mode enabled
- **Styling**: Tailwind CSS v4 with PostCSS plugin
- **Fonts**: Geist Sans and Geist Mono (loaded via next/font)
- **Linting**: ESLint 9 with Next.js config

## Project Structure

```
hookhup/
├── app/                    # App Router directory
│   ├── layout.tsx         # Root layout with font configuration
│   ├── page.tsx           # Home page component
│   └── globals.css        # Global styles with Tailwind and CSS variables
├── public/                # Static assets
├── next.config.ts         # Next.js configuration
├── tsconfig.json          # TypeScript configuration
├── eslint.config.mjs      # ESLint configuration
└── postcss.config.mjs     # PostCSS configuration for Tailwind
```

## Key Configuration Details

### TypeScript
- Path alias: `@/*` maps to root directory
- Target: ES2017
- Strict mode enabled
- JSX mode: react-jsx (for React 19)

### Styling
- Tailwind CSS v4 uses the new `@import "tailwindcss"` syntax in globals.css
- Custom CSS variables defined in `globals.css` for theming:
  - `--background` and `--foreground` with dark mode support
  - Font variables integrated with Tailwind via `@theme inline`
- Dark mode configured via `prefers-color-scheme` media query

### ESLint
- Uses flat config format (eslint.config.mjs)
- Extends Next.js core-web-vitals and TypeScript configs
- Ignores: .next/, out/, build/, next-env.d.ts

## App Router Patterns

- Root layout (app/layout.tsx) handles HTML structure, metadata, and font loading
- Pages are Server Components by default
- Use `"use client"` directive when client-side interactivity is needed
- Metadata is exported from layouts and pages for SEO
- every time i ask about nextjs i want you to use the context7 MCP
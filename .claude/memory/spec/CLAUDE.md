# HookHub - Product Specification

## Overview

HookHub is a web platform for discovering and browsing open source Claude Code hooks. It serves as a central directory where developers can find hooks to enhance their Claude Code workflows.

## What are Claude Hooks?

Claude hooks are scripts that customize Claude Code's behavior at key points in its workflow. They can be written in Python, TypeScript, or other languages and live in the `.claude/hooks/` directory. Hooks can intercept lifecycle events like:
- **PreToolUse** - Before a tool is executed
- **PostToolUse** - After a tool completes
- **Stop** - When Claude stops
- **Session events** - Start/end of sessions

## MVP Scope

### Core Functionality
Display and browse Claude hooks from various GitHub repositories. **Read-only** - no submissions, accounts, or user-generated content in MVP.

### Data Model

Each hook entry contains:

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `name` | string | Hook name (e.g., "auto-lint") |
| `description` | string | Brief description of what the hook does |
| `category` | enum | Category classification (see below) |
| `repoUrl` | string | Link to GitHub repository |
| `repoOwner` | string | GitHub username/org |
| `language` | string | Implementation language (Python, TypeScript, etc.) |

### Categories

- **Code Quality** - Linting, formatting, validation hooks
- **Testing** - Test runners, coverage, assertions
- **Security** - Security scanning, vulnerability checks
- **Observability** - Logging, monitoring, tracing
- **Workflow** - Automation, CI/CD integration
- **AI Enhancement** - Thinking-level enhancements, prompt improvements
- **Utilities** - General purpose helpers

## Pages & Features

### Home Page (`/`)
- Hero section with tagline: "Discover Claude Hooks"
- Grid display of all hooks (responsive: 1-3 columns)
- Each hook card shows:
  - Name
  - Category badge
  - Short description (truncated)
  - Language badge
  - Link to repository

### Filtering (MVP)
- Filter by category (dropdown or pills)
- Simple text search (name/description)

## Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Data**: Static JSON file (no database for MVP)
- **Deployment**: Vercel

## Data Source (MVP)

For MVP, hooks are stored in a static JSON file (`/data/hooks.json`). Sample structure:

```json
{
  "hooks": [
    {
      "id": "1",
      "name": "auto-lint",
      "description": "Automatically runs ESLint on code changes before committing",
      "category": "code-quality",
      "repoUrl": "https://github.com/example/auto-lint-hook",
      "repoOwner": "example",
      "language": "TypeScript"
    }
  ]
}
```

## UI Components

### HookCard
- Name as title
- Category pill/badge
- Language indicator
- Description (max 2 lines)
- "View Repo" link/button

### CategoryFilter
- Horizontal pills or dropdown
- "All" option selected by default

### SearchInput
- Simple text input
- Filters hooks by name/description match

### HookGrid
- Responsive CSS Grid
- Gap spacing between cards
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

## Design Guidelines

- Clean, minimal interface
- Dark mode support (system preference)
- Use existing Geist font family
- GitHub-inspired aesthetic
- Accessible (proper contrast, focus states)

## Seed Data

Initial hooks to include from research:

1. **claude-code-hooks-mastery** (disler) - Code Quality
2. **claude-hooks** (johnlindquist) - TypeScript hook system
3. **claude-code-hooks-multi-agent-observability** (disler) - Observability
4. **claudekit** (carlrannaberg) - AI Enhancement
5. **claude-hooks** (decider) - Code Quality
6. **awesome-claude-code** hooks collection - Utilities

## Future Considerations (Post-MVP)

- GitHub API integration for live repo data
- User submissions
- Ratings/popularity metrics
- Installation instructions
- Hook previews (code snippets)
- Tagging system
- Favorites/bookmarks

## Success Metrics

- Page loads successfully
- All hooks display in grid
- Category filtering works
- Search filters results
- Repo links open correctly
- Responsive on mobile/tablet/desktop

---

## References

- [claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery)
- [claude-hooks by johnlindquist](https://github.com/johnlindquist/claude-hooks)
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [claudekit](https://github.com/carlrannaberg/claudekit)
- [Claude Code Plugins Blog](https://claude.com/blog/claude-code-plugins)

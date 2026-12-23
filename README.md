# DAMNEX — Creative Technology Studio

Website for DAMNEX, showcasing technology development, independent R&D, and creative brand work.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Vitest + React Testing Library
- Oxlint + Prettier

## Project Structure

```text
public/              Static public assets (favicon, robots.txt)
src/
  assets/            Bundled media assets
  components/
    layout/          Site navigation and footer
    sections/        Modular page sections
    ui/              Shared UI primitives and dialogs
  data/              Studio content, projects, and disciplines
  styles/            Design tokens, base styles, section layouts, and responsive rules
  test/              Test setup and suite
```

## Scripts

```sh
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle
npm run lint     # Run Oxlint
npm run test     # Run Vitest test suite
```

# Knolens Admin

Live: https://knolens-admin.netlify.app

A store admin dashboard for Knolens, a camera, lens and drone shop. It uses the same look as the Knolens storefront: Raleway, the brand red `#c50000`, square corners and plenty of white space.

All orders, customers and products are mock data in JSON files in `data/`. `lib/data.ts` holds the types and works out the figures from them. There is no backend.

## What it has

- **Overview:** revenue, orders, average order value and return rate for the last 30 days, 90 days or 12 months, each compared with the period before. A monthly revenue chart, sales by category, recent orders and products running low.
- **Orders:** a table of every order from the last 12 months. Sort any column, search by order, customer or city, and filter by status.
- **Order detail:** items, totals, a progress timeline, and customer and delivery details.
- **Products and customers:** sortable tables with category, low stock and search filters.
- **Top bar:** a notifications panel (new orders, stock running out, returns) and a user menu.

## Accessibility

- Keyboard friendly throughout, with a skip link and a visible focus outline.
- Sortable columns use `aria-sort`, and each table has a caption that says how it is sorted.
- Chart bars can be reached with Tab and read out their values. The chart can also be shown as a table.
- The phone menu keeps focus inside it and closes with Escape.
- Checked with axe-core on every page at desktop and phone widths, with no violations.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3070.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3070 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build on port 3070 |
| `npm run typecheck` | TypeScript check |
| `npm run a11y` | axe-core check of every page (needs the dev server running) |

`npm run a11y` needs Playwright and axe-core. Set `A11Y_DEPS` to a `node_modules` folder that has both. It uses Microsoft Edge by default; set `A11Y_CHANNEL=chrome` to use Chrome.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and lucide-react.

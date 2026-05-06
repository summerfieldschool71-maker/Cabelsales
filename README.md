# CableSale

Industrial Wires & Cables wholesaler/distributor website built with React, Vite, Tailwind CSS v4, and shadcn/ui.

## Prerequisites

- **Node.js** v18 or higher (v20+ recommended)
- **npm**, **pnpm**, or **yarn**

## Getting Started

### 1. Install dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Start the development server

```bash
npm run dev
# or
pnpm dev
```

The site will be available at **http://localhost:5173**

### 3. Build for production

```bash
npm run build
```

The production build will be output to the `dist/` folder.

### 4. Preview the production build locally

```bash
npm run preview
```

Preview runs at **http://localhost:4173**

---

## Project Structure

```
cablesale/
├── public/                         # Static assets served as-is
│   ├── cablesales-logo.png
│   ├── favicon.svg
│   └── opengraph.jpg
├── src/
│   ├── assets/images/              # Image assets used in components
│   ├── components/
│   │   ├── admin/                  # Admin layout components
│   │   ├── sections/               # Page sections (Navbar, Hero, Footer, etc.)
│   │   └── ui/                     # shadcn/ui component library
│   ├── context/                    # React context providers
│   │   └── adminAuth.tsx           # Admin authentication context
│   ├── data/                       # Static data files
│   │   ├── adminData.ts
│   │   ├── products.ts
│   │   ├── reviews.ts
│   │   └── videos.ts
│   ├── hooks/                      # Custom React hooks
│   ├── lib/
│   │   └── utils.ts                # Utility functions (cn, etc.)
│   ├── pages/
│   │   ├── admin/                  # Admin panel pages
│   │   ├── home.tsx                # Landing page
│   │   ├── products.tsx            # Products listing page
│   │   ├── contact.tsx             # Contact page
│   │   └── not-found.tsx           # 404 page
│   ├── App.tsx                     # Root app with routing
│   ├── index.css                   # Global styles + Tailwind theme
│   └── main.tsx                    # React entry point
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── components.json                 # shadcn/ui configuration
└── package.json                    # Dependencies and scripts
```

## Pages

| Path | Description |
|------|-------------|
| `/` | Homepage with hero, product categories, reviews, etc. |
| `/products` | Products listing and search |
| `/contact` | Contact form and company details |
| `/admin/login` | Admin login (default credentials in `src/data/adminData.ts`) |
| `/admin` | Admin dashboard |
| `/admin/products` | Manage products |
| `/admin/orders` | Manage orders |
| `/admin/users` | Manage users |
| `/admin/settings` | Site settings |

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite 7 | Build tool & dev server |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| shadcn/ui | Component library |
| Framer Motion | Animations |
| Wouter | Client-side routing |
| TanStack Query | Data fetching/caching |
| React Hook Form + Zod | Form validation |

## Hosting

The built `dist/` folder is a standard static site and can be hosted on:

- **Vercel** — `vercel deploy`
- **Netlify** — drag and drop the `dist/` folder
- **GitHub Pages** — push `dist/` contents to a `gh-pages` branch
- **Any static file host** (Cloudflare Pages, S3 + CloudFront, etc.)

> If hosting on a sub-path (e.g. `https://example.com/cablesale/`), set the `base` option in `vite.config.ts`:
> ```ts
> export default defineConfig({ base: "/cablesale/", ... })
> ```

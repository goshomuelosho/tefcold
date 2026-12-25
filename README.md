# TEFCOLD Bulgaria

The storefront uses Next.js App Router, React, strict TypeScript and Tailwind CSS.
The homepage features the Arctic hero and bilingual navigation. No database or environment
variables are required.

## Run locally

Use Node.js 22.13 or later in the 22.x series and npm. The initial setup was
verified with Node.js 22.23.2 and npm 10.9.8.

From the project directory, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). If port 3000 is busy, use the
address printed by Next.js. Stop the server with Ctrl+C.

## Check and build

```sh
npm run lint
npm run typecheck
npm run build
```

To preview the production build locally, stop the development server and run
`npm start`. Run `npm run build` again after changing the source.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router pages, layouts, metadata and global CSS |
| `src/components/layout/` | Shared site layout, header and footer |
| `src/components/ui/` | Reusable interface elements |
| `src/components/home/` | Homepage sections |
| `src/components/product/` | Product cards, galleries and details |
| `src/components/animations/` | Shared GSAP and Motion components |
| `src/hooks/` | React hooks |
| `src/lib/` | Utilities, including the `cn` class name helper |
| `src/types/` | Shared TypeScript types |
| `src/data/products/` | Local product data |
| `public/images/`, `public/videos/`, `public/fonts/` | Public assets served from the site root |
| `public/models/` | Public model assets |
| `design-references/` | Website, animation and inspiration references kept outside the public directory |

The `@/*` alias resolves to `src/*`. For example, import `cn` from
`@/lib/utils`. Keep interactive animation code in client components and
leave static pages as server components.

Use the [existing Bulgarian storefront](https://www.tefcoldbg.com/) as a
reference for business information, products and functionality.

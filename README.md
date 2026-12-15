# BEAUTÉ 3D — Interactive Beauty Experience (Version 2)

A premium, responsive beauty e-commerce portfolio project built with Next.js,
React, TypeScript, Three.js, React Three Fiber, Drei, GSAP, Tailwind CSS and
Zustand. Explore six real-world beauty products with independently designed
3D models, interactive product inspection and a simulated shopping experience.

## Run locally

Requirements: Node.js 22.18+ (or 24 LTS), npm and a modern browser.

1. Extract the ZIP.
2. Open the `beaute-3d` folder in VS Code or a terminal.
3. Run:

```bash
npm ci
npm run dev
```

4. Open http://localhost:3000. If the port is busy, use
   `npm run dev -- --port 3001` and open http://localhost:3001.

All 3D models, fonts and product imagery are included. No API keys or
database setup are required. Use a WebGL 2-capable browser for interactive 3D;
otherwise front, side and back rendered views with zoom are available.

## Main features

- Premium dark burgundy / champagne visual direction and animated 3D hero.
- Six products across skincare, makeup, haircare and fragrance.
- Interactive GLB product studio with rotation, zoom, camera presets,
  lighting selection, expanded viewing and a rendered-image fallback.
- Global instant search, price/category/brand filters, sorting and quick view.
- Compare up to three items; create and save a personal beauty edit.
- Shopping bag drawer, wishlist, quantities, recent views, demo checkout
  and local profile/order history.
- Responsive desktop and mobile layout.

## Project layout

- `app/` — Next.js App Router pages, layouts and styling.
- `components/` — reusable React UI, product studio and Three.js scene.
- `lib/products.ts` — typed product catalog and product references.
- `lib/store.ts` — browser-local Zustand state and persistence.
- `lib/commerce.ts` — cart validation, pricing and shipping rules.
- `public/models/` — six GLB files and original label assets.
- `public/images/` — local product renders, editorial portrait and alternate views.
- `public/fonts/` — bundled fonts and their OFL licenses.
- `scripts/` — optional Blender/Pillow asset-generation scripts.
- `tests/` — commerce unit tests.

## Validate and build

```bash
npm run typecheck
npm test
npm run build
```

This version is configured to export a static site to the `out/` directory.
To preview that directory locally (optional, requires Python):

```bash
python -m http.server 3000 --directory out
```

## Deploy to Vercel from your own account

1. Create a GitHub repository and push the extracted source (exclude node_modules,
   .next and out using the provided .gitignore).
2. On Vercel, create a new project and import your GitHub repository.
3. Use Next.js as the framework, Node.js 22.x or 24.x, `npm ci` for install and
   `npm run build` for build. If needed, set the output directory to `out`.
4. Deploy. No environment variables are required.
5. Use your own Vercel deployment URL. This export is independent of the
   hosted ChatGPT Site and does not contain its project identity or credentials.

## Data and limitations

This is a frontend portfolio demonstration, not a real retail platform.
Cart, wishlist, comparison, beauty edit, profile and demo order history persist
in browser local storage. Checkout validates quantities and totals locally
and creates a demo order. No payment, shipping, real authentication, database,
server-side order endpoint or live inventory is included. Use sample details
for demo checkout. Prices are illustrative INR values and not live retailer prices.

Product names identify real beauty products from Estée Lauder, Lancôme, Dior,
Charlotte Tilbury, Olaplex and Jo Malone. The included original 3D models and
renders are illustrative interpretations, not official manufacturer assets.
No brand affiliation is implied.

The editorial portrait is AI-generated for this project: photorealistic beauty
editorial of an adult woman with warm medium-brown skin, natural texture and
freckles, sleek dark hair, subtle nude makeup, touching her cheek, warm
champagne lighting and espresso shadows, no products, logos, text or watermark.

## Optional: regenerate assets

The bundled models and images are ready to use. Blender and Pillow are only
required for asset modifications. See the scripts for generation settings
and adjust any OS-specific font paths as needed.

```bash
python scripts/make_labels.py
blender -b -t 4 -P scripts/generate_models.py
python scripts/render_to_webp.py
blender -b -t 4 -P scripts/render_angle_previews.py
python scripts/convert_angle_previews.py
```

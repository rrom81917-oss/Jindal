Jindal Steel & Pipe Fitting - website (Vite)

Run:
  npm install      (only the first time)
  npm run dev      (opens http://localhost:5173)
  npm run build    (makes the final site in the "dist" folder)

index.html            page markup
public/css/           styles (base.css, style.css)
public/js/            scripts (product-data.js = products, app.js = main logic, ...)
public/images/        all images and logo
Anything inside "public" is served as it is, so the links start with / (e.g. /css/style.css).


PERFORMANCE & BUILD NOTES
-------------------------
npm run build          production build (merges + minifies CSS/JS into dist/assets, hashed names)
npm run images         one-time/after adding photos: makes .webp twins (needs: npm i -D sharp)
npm run build:full     images + build in one go
npm run verify         checks every image / script / stylesheet reference exists (source)
npm run verify:dist    same check on dist/ after a build
The site serves .webp only for images listed in public/js/webp-manifest.js; everything else,
and any browser without WebP, gets the original .jpg. A missing image shows a neutral placeholder.


SEO / SEARCH DISCOVERABILITY
----------------------------
1. Set your production address BEFORE building:
     cp .env.example .env.production      then check SITE_URL=https://www.jindalpipefitting.com
   (or one-off:  SITE_URL=https://www.jindalpipefitting.com npm run build)
2. npm run build   -> writes public/sitemap.xml + public/robots.txt (prebuild step), builds dist/,
                      then prerenders dist/product/<slug>/, dist/category/<cat>/[<sub>/], dist/products/,
                      dist/technical-catalogue/ ... plus dist/sitemap.xml and dist/robots.txt.
3. npm run verify:seo -> checks every sitemap URL has a page with canonical, title, description, JSON-LD.
4. Submit https://www.jindalpipefitting.com/sitemap.xml in Google Search Console.
Local preview of the production build: SITE_URL=http://localhost:4173 npm run build && npm run preview
Hash links (#/product/<slug>, #/category/<cat>) are what visitors see in the address bar; search engines
index the real paths (/product/<slug>/) which the sitemap lists and each page's canonical points to.
Product pages are marked up as schema.org "Thing" (not "Product") on purpose: Google's Product snippets
need offers (with a price), a review or an aggregateRating, and this catalogue is quote-only. Using type
Product without them triggers the Search Console critical issue "Either 'offers', 'review' or
'aggregateRating' should be specified". Switch it back to "Product" (public/js/seo-core.js) only when you
add real, verifiable prices or genuine customer reviews. Never invent either.

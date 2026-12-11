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

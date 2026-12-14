import fs from 'node:fs/promises';
// Publish interior360 at the root; keep the directory and all other projects intact.
let html=await fs.readFile('public/makieta/index.html','utf8');
if(!html.includes('analytics.js')||!html.includes('portfolio-pin'))throw Error('Missing production inputs');
html=html.replace('<meta name="robots" content="noindex">','<meta name="robots" content="index,follow"><link rel="canonical" href="https://interior360.pl/"><meta property="og:url" content="https://interior360.pl/">')
  .replace('<script src="analytics.js" defer></script>','<script src="makieta/analytics.js" defer></script>');
await fs.writeFile('public/index.html',html);
await fs.writeFile('public/robots.txt','User-agent: *\nAllow: /\nSitemap: https://interior360.pl/sitemap.xml\n');
await fs.writeFile('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://interior360.pl/</loc></url></urlset>\n');
console.log('Prepared interior360 for https://interior360.pl/; other project directories preserved.');

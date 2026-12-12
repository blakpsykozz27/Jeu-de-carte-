// Construit docs/index.html à partir de src/ui.html + src/engine.js,
// ajoute ce qu'il faut pour l'installation sur téléphone (PWA),
// et donne une nouvelle version au cache du service worker.
// Usage : node build.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ui = readFileSync('src/ui.html', 'utf8');
const engine = readFileSync('src/engine.js', 'utf8');
if (!ui.includes('/*ENGINE*/')) throw new Error('src/ui.html doit contenir /*ENGINE*/');

const head = `<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/favicon.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Éclats">
`;
const register = `<script>
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
</script>
`;

// Illustrations : src/illustrations/<id>.webp|jpg|png → intégrées dans la page
const MIME = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
const illu = {};
if (existsSync('src/illustrations')) for (const f of readdirSync('src/illustrations')) {
  const m = f.match(/^([a-z0-9_]+)\.(webp|jpe?g|png)$/i);
  if (m) illu[m[1]] = `data:${MIME[m[2].toLowerCase()]};base64,` + readFileSync('src/illustrations/' + f).toString('base64');
}
const portraits = existsSync('src/portraits.js') ? readFileSync('src/portraits.js', 'utf8') : 'const PORTRAITS={};';
let html = ui.replace('/*ENGINE*/', () => engine).replace('/*PORTRAITS*/', () => portraits).replace('/*ILLU*/{}', () => JSON.stringify(illu));
console.log('Illustrations :', Object.keys(illu).join(', ') || 'aucune');
html = html.replace('</head>', head + '</head>');
html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, register + '</body>');
writeFileSync('docs/index.html', html);

const version = createHash('sha256').update(html).digest('hex').slice(0, 10);
const sw = readFileSync('docs/sw.js', 'utf8').replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`);
writeFileSync('docs/sw.js', sw);
console.log(`docs/index.html construit (${html.length} octets), version du cache ${version}`);

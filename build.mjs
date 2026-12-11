// Construit public/index.html à partir de src/ui.html + src/engine.js,
// ajoute ce qu'il faut pour l'installation sur téléphone (PWA),
// et donne une nouvelle version au cache du service worker.
// Usage : node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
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

let html = ui.replace('/*ENGINE*/', () => engine);
html = html.replace('</head>', head + '</head>');
html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, register + '</body>');
writeFileSync('public/index.html', html);

const version = createHash('sha256').update(html).digest('hex').slice(0, 10);
const sw = readFileSync('public/sw.js', 'utf8').replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`);
writeFileSync('public/sw.js', sw);
console.log(`public/index.html construit (${html.length} octets), version du cache ${version}`);

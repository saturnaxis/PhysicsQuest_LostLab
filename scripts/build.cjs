const fs = require('node:fs');
const path = require('node:path');
const { Script } = require('node:vm');
const {deduplicateCssAssets} = require('./asset-css.cjs');
const root = path.resolve(__dirname, '..');
const {version} = require('../package.json');

const versionParts = /^(\d+)\.(\d+)\.(\d+)(?:\+hotfix\.([1-9]\d*))?$/.exec(version);
if (!versionParts) throw Error('Expected numeric semantic version, optionally with +hotfix.N');
const display = `${versionParts[1]}.${versionParts[2]}.${versionParts[3].padStart(2, '0')}${versionParts[4] ? '-hotfix.' + versionParts[4] : ''}`;
const dist = path.join(root, 'dist');
const read = name => fs.readFileSync(path.join(root, 'src', name), 'utf8');
const assetData = (name, mime) => `data:${mime};base64,${fs.readFileSync(path.join(root, 'src', name)).toString('base64')}`;

const source = read('index.html');
// The script order in the development page is also the order of the offline bundle.
const appScripts = /(?:<script src="js\/[\w/-]+\.js"><\/script>\s*)+/;
const appTags = source.match(appScripts)?.[0];
if (!appTags) throw Error('Missing application scripts in src/index.html');
const appFiles = Array.from(appTags.matchAll(/src="([^"]+)"/g), match => match[1]);
if (appFiles.at(-1) !== 'js/main.js') throw Error('Expected the application entry point last');
const manifest = JSON.parse(read('asset-manifest.json'));
if (manifest.version !== 1 || !manifest.assets || Array.isArray(manifest.assets))
  throw Error('Invalid asset manifest');
let app = appFiles.map(read).join('\n').replaceAll('__VERSION__', display);
new Script('(function(){\n' + app + '\n})();', {filename: 'offline-app.js'});
let css = '/* '+read('assets/fonts/OFL-DancingScript.txt')+' */\n'+read('style.css');
let ambient = read('ambient.js');
const physics = read('physics.js');
const references = new Set([source, app, css, ambient, physics].flatMap(text =>
  Array.from(text.matchAll(/assets\/[a-zA-Z0-9_./-]+/g), match => match[0])));
const assetEntries = Object.entries(manifest.assets);
for (const reference of references) {
  if (!Object.hasOwn(manifest.assets, reference))
    throw Error(`Unregistered asset reference: ${reference}`);
}
css=deduplicateCssAssets(css,assetEntries);
let page = source;
let physicsInline = physics;
for (const [name, mime] of assetEntries) {
  const valid = /^assets\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(webp|mp3|ttf)$/.test(name);
  if (!valid || mime !== (name.endsWith('.webp') ? 'image/webp' : name.endsWith('.ttf') ? 'font/ttf' : 'audio/mpeg') || !references.has(name))
    throw Error(`Invalid or unused asset manifest entry: ${name}`);
  const data = assetData(name, mime);
  if (data.endsWith(','))
    throw Error(`Empty asset: ${name}`);
  page = page.replaceAll(name, data);
  app = app.replaceAll(name, data);
  css = css.replaceAll(name, data);
  ambient = ambient.replaceAll(name, data);
  physicsInline = physicsInline.replaceAll(name, data);
}
const html = page
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`)
  .replace('<script src="physics.js"></script>', () => `<script>${physicsInline}</script>`)
  .replace('<script src="ambient.js"></script>', () => `<script>${ambient}</script>`)
  .replace(appScripts, () => `<script>(function(){\n${app}\n})();</script>\n`);

fs.rmSync(dist, {recursive: true, force: true});
fs.mkdirSync(dist, {recursive: true});
fs.writeFileSync(path.join(dist, 'index.html'), html);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
fs.writeFileSync(path.join(dist, 'version.json'), JSON.stringify({version: display, packageVersion: version}) + '\n');
console.log(`Built standalone investigation v${display} (${Buffer.byteLength(html)} bytes)`);

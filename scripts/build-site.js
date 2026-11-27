const fs = require('node:fs/promises');
const path = require('node:path');
const { imagePath, normalizeCatalog, renderIndex } = require('./site-data');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
async function build() {
  await fs.mkdir(output, { recursive: true });
  for (const name of ['styles.css', 'app.js', 'CNAME']) await fs.copyFile(path.join(root, name), path.join(output, name));
  const settings = JSON.parse(await fs.readFile(path.join(root, 'site.json'), 'utf8'));
  await fs.access(path.join(root, imagePath(settings.mainImage)));
  await fs.writeFile(path.join(output, 'index.html'), renderIndex(await fs.readFile(path.join(root, 'index.html'), 'utf8'), settings), 'utf8');
  const catalog = normalizeCatalog(JSON.parse(await fs.readFile(path.join(root, 'catalog.json'), 'utf8')));
  for (const piece of catalog.pieces) for (const src of piece.images) await fs.access(path.join(root, src));
  await fs.writeFile(path.join(output, 'content.js'), 'window.CATALOG = ' + JSON.stringify(catalog) + ';\n', 'utf8');
  for (const directory of ['images', 'media/photos', 'media/videos']) await fs.cp(path.join(root, directory), path.join(output, directory), { recursive: true });
  await fs.cp(path.join(root, 'admin'), path.join(output, 'admin'), { recursive: true });
  await fs.writeFile(path.join(output, '.nojekyll'), '');
  console.log('Static portfolio built in dist. Hosted-editor link included; local editor, save API, and original media excluded.');
}
build().catch(error => { console.error(error.message); process.exitCode = 1; });

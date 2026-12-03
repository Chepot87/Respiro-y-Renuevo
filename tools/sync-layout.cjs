const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const header = read('templates/header.html').trim();
const footer = read('templates/footer.html').trim();
const active = {
  "index.html": "home",
  "retiros-y-eventos.html": "retreats",
  "experiencias-privadas.html": "private",
  "nosotros.html": "about"
};
for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
  let h = header;
  if (active[f]) h = h.replace('data-page-link="'+active[f]+'"', 'class="active" aria-current="page" data-page-link="'+active[f]+'"');
  const original = read(f);
  const updated = original.replace(/<header[\s\S]*?<\/header>/, h).replace(/<footer>[\s\S]*?<\/footer>/, footer);
  if (updated !== original) fs.writeFileSync(path.join(root, f), updated);
}

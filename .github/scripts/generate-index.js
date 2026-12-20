const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const PAGES_DIR = path.join(ROOT, 'paginas');
const OUTPUT = path.join(ROOT, 'paginas.json');

function extractTitle(content) {
  const match = content.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : null;
}

function walk(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(fullPath));
    } else if (entry.name.endsWith('.html')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      let title = extractTitle(content);
      if (!title) title = path.basename(entry.name, '.html');
      const mtime = fs.statSync(fullPath).mtime;
      results.push({
        file: path.relative(ROOT, fullPath).replace(/\\/g, '/'),
        title: title,
        updatedAt: mtime.toISOString()
      });
    }
  }
  return results;
}

const pages = walk(PAGES_DIR);
pages.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

fs.writeFileSync(OUTPUT, JSON.stringify(pages, null, 2) + '\n');
console.log(`Generated ${OUTPUT} with ${pages.length} page(s).`);
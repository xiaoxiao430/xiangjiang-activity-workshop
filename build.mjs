// node build.mjs [output.html] — no npm install required.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.argv[2] || 'xiangjiang-workshop.html');
if (output === join(root, 'index.html') || !/\.html?$/i.test(output)) {
  throw new Error('请指定一个与源文件 index.html 不同的 HTML 输出文件。');
}

const text = name => readFileSync(join(root, name), 'utf8');
const types = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.gif': 'image/gif',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.mp4': 'video/mp4', '.mp3': 'audio/mpeg',
  '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};
// --web produces a self-contained first screen and copies the remaining files for Pages.
const web = process.argv.includes('--web');
const firstScreen = new Set(['assets/cover.webp','assets/houde.webp','assets/aerial.webp']);
const files = {};
function addFile(name) {
  if (web && !firstScreen.has(name)) {
    const dest = join(dirname(output),name);
    mkdirSync(dirname(dest),{recursive:true});
    if (dest !== join(root,name)) copyFileSync(join(root,name),dest);
    return;
  }
  const mime = types[extname(name).toLowerCase()] || 'application/octet-stream';
  files[name] = 'data:' + mime + ';base64,' + readFileSync(join(root, name)).toString('base64');
}

function addAssets(dir) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.startsWith('~$')) continue;
    const name = dir + '/' + entry.name;
    if (entry.isDirectory()) addAssets(name);
    if (entry.isFile()) addFile(name);
  }
}
addAssets('assets');
for (const doc of ['plan.docx', 'example.docx', 'record.docx', 'guide.pdf']) addFile('downloads/' + doc);

function embedded(name) {
  if (!files[name]) throw new Error('未找到离线资源 ' + name);
  return files[name];
}
const css = text('style.css')
  .replace(/url\(\s*(['"]?)(?:\.\/)?(assets\/[^'")]+)\1\s*\)/gi,
    (_, quote, name) => 'url("' + embedded(name.trim()) + '")')
  .replace(/<\/style/gi, '<\\/style');
const licenses = ['fflate', 'lucide'].map(name => text('vendor/LICENSE-' + name + '.txt')).join('\n\n');
// The header already contains the data URI of the logo.
const data = JSON.stringify(Object.fromEntries(Object.entries(files).filter(([key])=>key!=='assets/houde.webp' && !key.includes('apple-touch-icon-')))).replaceAll('<', '\\u003c');
const html = text('index.html')
  .replace(/(src|href)=(['"])(?:\.\/)?((?:assets|downloads)\/[^'"]+)\2/gi,
    (_, attr, quote, name) => attr + '=' + quote + embedded(name) + quote)
  .replace(/<link\b[^>]*href=["'](?:\.\/)?style\.css["'][^>]*>/i,
    () => '<style>\n' + css + '\n</style>')
  .replace(/<script\s+src=["']([\w./-]+\.js)["']\s*>\s*<\/script>/gi, (_, name) => {
    const source = text(name).replace(/<\/script/gi, '<\\/script');
    return '<script>\n' + source + '\n</script>';
  })
  .replace('</head>', () => '<!--\n' + licenses + '\n-->\n</head>')
  .replace('</footer>', () => '</footer>\n<script>window.offlineFiles=' + data + ';</script>')
  .replace(/(<link rel="(?:apple-touch-icon|icon)"[^>]+href=")https:[^"]+\/(assets\/apple-touch-icon-v\d+\.png)(")/g,
    (tag,pre,name,end)=>web?tag:pre+embedded(name)+end);

if (/<script\b[^>]*\bsrc=|<link\b[^>]*rel=["']stylesheet["']/i.test(html)) {
  throw new Error('仍有脚本或样式表未内联，请检查 index.html。');
}
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, html);
console.log(output + '\n' + Object.keys(files).length + ' 个内嵌文件，' +
  (Buffer.byteLength(html) / 1048576).toFixed(2) + ' MiB');

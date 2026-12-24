// Changes the site address everywhere in one go.
//
//   node scripts/change-domain.js https://www.new-address.com          (does it)
//   node scripts/change-domain.js https://www.new-address.com --dry    (only shows what would change)
//
// The current address is read from src/data/siteConfig.json. Every place that has it written out
// (page code, the ready-made share pages in public/static-pages, index.html, robots.txt, scripts)
// gets the new address. The sitemap, robots.txt and the blog post pages are rebuilt from the
// setting by `npm run build`, so nothing else is needed for them.
// (This changes the web ADDRESS only. The site NAME is a separate setting: "siteName" in src/data/siteConfig.json.)

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const configPath = path.join(root, 'src', 'data', 'siteConfig.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const target = args.find((arg) => !arg.startsWith('--'));

if (!target || !/^https:\/\/[^\s/]+$/i.test(target.replace(/\/+$/, ''))) {
  console.log('Usage: node scripts/change-domain.js https://www.new-address.com [--dry]');
  console.log('The address must start with https:// and must not have a path (no /blog and so on).');
  process.exit(1);
}

const oldOrigin = String(config.siteUrl).replace(/\/+$/, '');
const newOrigin = target.replace(/\/+$/, '');
const oldHost = oldOrigin.replace(/^https?:\/\//, '');

if (oldOrigin === newOrigin) {
  console.log('The site address is already ' + newOrigin);
  process.exit(0);
}

const folders = ['src', 'public', 'scripts'];
const skipFolders = new Set(['node_modules', 'build', '.git']);
const extensions = new Set(['.js', '.json', '.html', '.md', '.txt', '.xml', '.css', '.svg']);

let changedFiles = 0;
let replacements = 0;
const leftovers = [];

const visit = (dir) => {
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    if (skipFolders.has(entry.name)) return;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return visit(full);
    if (!extensions.has(path.extname(entry.name).toLowerCase())) return;
    if (path.resolve(full) === path.resolve(__filename)) return;

    const text = fs.readFileSync(full, 'utf8');
    const count = text.split(oldOrigin).length - 1;
    if (count > 0) {
      replacements += count;
      changedFiles += 1;
      if (!dry) fs.writeFileSync(full, text.split(oldOrigin).join(newOrigin));
    }
    // the same name written without https:// (worth a look by hand)
    const rest = (count > 0 ? text.split(oldOrigin).join('') : text).split(oldHost).length - 1;
    if (rest > 0) leftovers.push(`${path.relative(root, full)} (${rest})`);
  });
};

folders.forEach((folder) => {
  const dir = path.join(root, folder);
  if (fs.existsSync(dir)) visit(dir);
});

console.log(`${dry ? '[dry run] would change' : 'Changed'} ${replacements} places in ${changedFiles} files:`);
console.log(`  ${oldOrigin}  ->  ${newOrigin}`);
if (leftovers.length) {
  console.log('\nThe old name also appears without https:// here, please check by hand:');
  leftovers.forEach((item) => console.log('  ' + item));
}
if (!dry) {
  console.log('\nNext: commit and push. Then, outside the code:');
  console.log('  1. Vercel: add the new domain and make the old one redirect (301) to it.');
  console.log('  2. Google Search Console: add the new site, and use "Change of address" for the old one.');
  console.log('  3. Naver Search Advisor: register the new site and submit the sitemap again.');
  console.log('  4. Check Google Analytics, Instagram bio and links in other places.');
}

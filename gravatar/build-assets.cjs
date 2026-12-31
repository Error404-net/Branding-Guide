// npm install --no-save puppeteer; node gravatar/build-assets.cjs
// All geometry comes from the existing canonical SVGs and the arcade reference
// photo; no redrawn logo. Generates avatar PNG/SVG companions and arcade-photo
// banner sizes in gravatar/banners/.
const fs = require('node:fs');
const path = require('node:path');
const puppeteer = require('puppeteer');

const root = path.resolve(__dirname, '..');
const bannersDir = path.join(__dirname, 'banners');
const iconVariants = [
  ['color', 'email-templates/hosted-images/signature-mark.svg', '#231451'],
  ['night', 'logos/monogram-night.svg', '#231451'],
  ['daylight', 'logos/monogram-daylight.svg', '#FFFFFF'],
];
// Logo variants carry the 4Ø4 numerals (canonical Logo, 128 px and up).
const logoVariants = [
  ['logo-color', 'logos/libra-no-ring-multicolor.svg', '#231451'],
  ['logo-night', 'logos/libra-no-ring-white.svg', '#231451'],
  ['logo-daylight', 'logos/libra-no-ring-black.svg', '#FFFFFF'],
];
const bannerSizes = [
  [1584, 396], // LinkedIn personal cover
  [1128, 191], // LinkedIn company banner
  [1500, 500], // X / Twitter header
  [1640, 624], // Facebook cover
  [2560, 1440], // YouTube channel banner
  [960, 540], // Discord server banner
  [1920, 1080], // Discord invite splash / general 16:9
  [1920, 640], // wide banner
  [1200, 400], // general banner
  [1280, 720], // 16:9 banner
  [1000, 300], // compact banner
];
const arcadePhoto = 'arcade_inspired_backgroundjpg.jpg';
const scrim = '#231451';
const scrimOpacity = 0.72;

function mark(file, x, y, size) {
  return fs.readFileSync(path.join(root, file), 'utf8')
    .replace(/<metadata>[\s\S]*?<\/metadata>/g, '')
    .replace(/<svg[^>]*>/, `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 240 240">`);
}
function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}
function bannerSource(w, h, photoHref) {
  const logoSize = Math.round(Math.min(h * 0.78, w * 0.36));
  const margin = Math.round(Math.min(w, h) * 0.06);
  const x = w - margin - logoSize;
  const y = Math.round((h - logoSize) / 2);
  return svg(w, h,
    `<image href="${photoHref}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>` +
    `<rect width="${w}" height="${h}" fill="${scrim}" opacity="${scrimOpacity}"/>` +
    mark(logoVariants[0][1], x, y, logoSize)
  );
}
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  return fs.existsSync(macChrome) ? macChrome : undefined;
}

(async () => {
  fs.mkdirSync(bannersDir, { recursive: true });
  const launch = { headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] };
  const executablePath = chromePath();
  if (executablePath) launch.executablePath = executablePath;
  const browser = await puppeteer.launch(launch);
  try {
    const page = await browser.newPage();
    async function exportImage(dir, name, w, h, source) {
      const filePath = path.join(dir, name);
      fs.writeFileSync(filePath + '.svg', source);
      await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
      await page.goto('file://' + filePath + '.svg', { waitUntil: 'load' });
      await page.screenshot({ path: filePath + '.png', omitBackground: false });
    }

    for (const [name, file, bg] of [...iconVariants, ...logoVariants]) {
      await exportImage(__dirname, 'avatar-' + name + '-1024', 1024, 1024, svg(1024, 1024,
        `<rect width="1024" height="1024" fill="${bg}"/>` + mark(file, 192, 192, 640)
      ));
    }
    await exportImage(__dirname, 'profile-background-1920x1080', 1920, 1080, svg(1920, 1080,
      '<rect width="1920" height="1080" fill="#231451"/>' + mark(iconVariants[0][1], 1190, 220, 640)
    ));

    for (const [w, h] of bannerSizes) {
      const name = `banner-arcade-${w}x${h}`;
      await exportImage(bannersDir, name, w, h, bannerSource(w, h, '../' + arcadePhoto));
    }
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });

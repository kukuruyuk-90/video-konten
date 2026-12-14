const { chromium } = require('playwright');
(async () => { const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + process.argv[2]); await pg.evaluate(() => document.fonts.ready); await pg.evaluate(() => renderAt(0.5));
  await pg.screenshot({ path: process.argv[3], type: 'jpeg', quality: 92 }); await br.close(); })();

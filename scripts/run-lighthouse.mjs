import { spawn } from 'node:child_process';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import lighthouse from 'lighthouse';
import { chromium } from '@playwright/test';

const localChromium =
  'C:/Users/HP/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const PORT = 4322;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const PAGES = ['/', '/procurement-management/', '/about-vasista/', '/contact/'];

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function runAudit(url, formFactor, debugPort) {
  const flags = {
    port: debugPort,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  };
  const config =
    formFactor === 'desktop'
      ? {
          extends: 'lighthouse:default',
          settings: {
            formFactor: 'desktop',
            screenEmulation: {
              mobile: false,
              width: 1350,
              height: 940,
              deviceScaleFactor: 1,
              disabled: false,
            },
            throttlingMethod: 'simulate',
          },
        }
      : { extends: 'lighthouse:default' };

  const runnerResult = await lighthouse(url, flags, config);
  const cats = runnerResult.lhr.categories;
  const scores = {
    performance: Math.round(cats.performance.score * 100),
    accessibility: Math.round(cats.accessibility.score * 100),
    bestPractices: Math.round(cats['best-practices'].score * 100),
    seo: Math.round(cats.seo.score * 100),
  };

  const failingAudits = Object.values(runnerResult.lhr.audits)
    .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative')
    .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue }));

  return { scores, failingAudits };
}

async function main() {
  const preview = spawn(
    'npx.cmd',
    ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'],
    { cwd: process.cwd(), shell: true, stdio: 'ignore' }
  );

  let browser;
  try {
    await waitForServer(`${BASE_URL}/`);

    const debugPort = 9229;
    browser = await chromium.launch({
      headless: true,
      executablePath: fsSync.existsSync(localChromium) ? localChromium : undefined,
      args: [`--remote-debugging-port=${debugPort}`, '--no-sandbox', '--disable-gpu'],
    });

    const report = {};
    for (const p of PAGES) {
      const fullUrl = `${BASE_URL}${p}`;
      report[p] = {};
      for (const mode of ['mobile', 'desktop']) {
        console.log(`Auditing ${p} [${mode}]...`);
        report[p][mode] = await runAudit(fullUrl, mode, debugPort);
        console.log(`  ->`, report[p][mode].scores);
      }
    }

    await fs.writeFile('lighthouse-report.json', JSON.stringify(report, null, 2), 'utf8');
    console.log('Saved lighthouse-report.json');
  } finally {
    if (browser) await browser.close();
    preview.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

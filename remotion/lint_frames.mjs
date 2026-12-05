// Bundle once, render stills with the lint overlay, and collect "LINT" findings from the browser console.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const frames = process.argv.slice(2).map(Number);
const out = path.resolve(process.env.LINT_OUT ?? '../output/lint');
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve(process.env.ENTRY ?? 'src/index.ts')});
const browser = await openBrowser('chrome');
const inputProps = process.env.NOLINT ? {} : {lint: true};
const composition = await selectComposition({serveUrl, id: 'MPV', inputProps, puppeteerInstance: browser});
const report = [];
for (const frame of frames) {
  let found = null;
  await renderStill({
    serveUrl, composition, frame, inputProps, puppeteerInstance: browser,
    output: path.join(out, `lint_${String(frame).padStart(4, '0')}.png`),
    onBrowserLog: (log) => { if (log.text.startsWith('LINT ')) found = JSON.parse(log.text.slice(5)); },
  });
  report.push(found ?? {frame, count: -1});
  console.log(frame, found ? found.count : 'no-report', found && found.count ? JSON.stringify(found.findings) : '');
}
fs.writeFileSync(path.join(out, 'lint_report.json'), JSON.stringify(report, null, 1));
await browser.close({silent: true});

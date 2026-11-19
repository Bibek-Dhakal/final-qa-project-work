import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const automationDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(automationDir, '..');

const args = process.argv.slice(2);
const targetArg = args.find((arg) => arg.startsWith('--target='));
const target = targetArg ? targetArg.split('=')[1] : 'both';

const sourceReportDir = path.join(automationDir, 'playwright-report');
const targetUiDir = path.join(repoRoot, 'evidence', 'reports', 'ui-automation-report');
const targetApiDir = path.join(repoRoot, 'evidence', 'reports', 'api-automation-report');

if (!fs.existsSync(sourceReportDir)) {
  console.error('No Playwright report found at automation/playwright-report. Run tests first.');
  process.exit(1);
}

const destinations = [];
if (target === 'ui') {
  destinations.push(targetUiDir);
} else if (target === 'api') {
  destinations.push(targetApiDir);
} else if (target === 'both') {
  destinations.push(targetUiDir, targetApiDir);
} else {
  console.error(`Unknown target "${target}". Use --target=ui, --target=api, or --target=both.`);
  process.exit(1);
}

for (const dest of destinations) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(sourceReportDir, dest, { recursive: true, force: true });
  console.log(`Copied Playwright HTML report -> ${path.relative(repoRoot, dest)}`);
}
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

/**
 * Descriptive placeholder variable that clearly conveys:
 * 1) What credential was replaced (the ReqRes x-api-key / REQRES_API_KEY), and
 * 2) Why it was replaced (redacted for safe public repository publishing).
 */
const REDACTED_VAR = '{{REQRES_API_KEY__REDACTED_FOR_PUBLIC_SECURITY}}';

const IGNORED_VALUES = new Set([
  '',
  '{{api_key}}',
  '{{REQRES_API_KEY}}',
  REDACTED_VAR,
  'invalid_key_00000',
  'your_reqres_api_key_here',
  'REPLACE_WITH_YOUR_REQRES_API_KEY',
  'YOUR_REQRES_API_KEY',
  'YOUR_REAL_REQRES_API_KEY',
  'null',
  'undefined',
]);

function parseArgs(argv) {
  const opts = {
    input: path.join(repoRoot, 'postman/api-execution-evidence/postman-report.html'),
    output: path.join(repoRoot, 'postman/api-execution-evidence/postman-report-sanitized.html'),
    key: '',
  };

  for (const arg of argv) {
    if (arg.startsWith('--input=')) {
      opts.input = path.resolve(repoRoot, arg.slice('--input='.length));
    } else if (arg.startsWith('--output=')) {
      opts.output = path.resolve(repoRoot, arg.slice('--output='.length));
    } else if (arg.startsWith('--key=')) {
      opts.key = arg.slice('--key='.length).trim();
    }
  }

  return opts;
}

function readEnvReqResKey(envPath) {
  if (!fs.existsSync(envPath)) return '';
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const match = trimmed.match(/^REQRES_API_KEY\s*=\s*(.+)$/);
    if (match) {
      return match[1].trim().replace(/^["']|["']$/g, '');
    }
  }
  return '';
}

function isLikelyRealSecret(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (trimmed.length < 6) return false;
  if (IGNORED_VALUES.has(trimmed)) return false;
  if (/^\{\{.+\}\}$/.test(trimmed)) return false;
  if (/invalid_key/i.test(trimmed)) return false;
  if (/your_reqres_api_key/i.test(trimmed)) return false;
  if (/REPLACE_WITH/i.test(trimmed)) return false;
  return true;
}

function extractKeysFromPostmanResultsJson(resultsPath, secrets) {
  if (!fs.existsSync(resultsPath)) return;
  try {
    const parsed = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
    const visit = (node) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        for (const item of node) visit(item);
        return;
      }

      if (
        typeof node.key === 'string' &&
        node.key.toLowerCase() === 'x-api-key' &&
        typeof node.value === 'string' &&
        isLikelyRealSecret(node.value)
      ) {
        secrets.add(node.value.trim());
      }

      for (const [k, v] of Object.entries(node)) {
        if (k.toLowerCase() === 'x-api-key' && typeof v === 'string' && isLikelyRealSecret(v)) {
          secrets.add(v.trim());
        } else if (v && typeof v === 'object') {
          visit(v);
        }
      }
    };
    visit(parsed);
  } catch (err) {
    console.warn(`Warning: Could not inspect ${path.relative(repoRoot, resultsPath)}: ${err.message}`);
  }
}

function extractKeysFromHtml(html, secrets) {
  const patterns = [
    // JSON-style header entry: {"key":"x-api-key","value":"..."}
    /["']key["']\s*:\s*["']x-api-key["'][^}]{0,200}?["']value["']\s*:\s*["']([^"']+)["']/gi,
    // HTML-escaped JSON header entry: &quot;key&quot;:&quot;x-api-key&quot;...&quot;value&quot;:&quot;...&quot;
    /&quot;key&quot;\s*:\s*&quot;x-api-key&quot;[\s\S]{0,200}?&quot;value&quot;\s*:\s*&quot;([^&]+)&quot;/gi,
    // Object key-value: "x-api-key": "..."
    /["']x-api-key["']\s*:\s*["']([^"']+)["']/gi,
    /&quot;x-api-key&quot;\s*:\s*&quot;([^&]+)&quot;/gi,
    // HTML table cells: <td>x-api-key</td><td>VALUE</td>
    /x-api-key\s*<\/t[dh]>\s*<t[dh][^>]*>\s*(?:<[^>]+>\s*)*([^<\s][^<]*?)\s*(?:<\/[^>]+>\s*)*<\/t[dh]>/gi,
    // Plain text header line: x-api-key: VALUE
    /\bx-api-key\s*:\s*([^\s<>"'`\\]+)/gi,
    // ReqRes token formats (e.g. reqres-free-v1-... or reqres_...)
    /\b(reqres[-_][A-Za-z0-9._-]{12,})\b/g,
  ];

  for (const regex of patterns) {
    let match;
    while ((match = regex.exec(html)) !== null) {
      const candidate = (match[1] || '').trim();
      if (isLikelyRealSecret(candidate)) {
        secrets.add(candidate);
      }
    }
  }
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(opts.input)) {
    console.error(
      `Error: Input report not found at ${path.relative(repoRoot, opts.input)}.\n` +
        `Run the Postman CLI collection first to generate postman-report.html.`
    );
    process.exit(1);
  }

  const rawHtml = fs.readFileSync(opts.input, 'utf8');
  const secrets = new Set();

  if (isLikelyRealSecret(opts.key)) secrets.add(opts.key.trim());
  if (isLikelyRealSecret(process.env.REQRES_API_KEY)) secrets.add(process.env.REQRES_API_KEY.trim());

  const envKey = readEnvReqResKey(path.join(repoRoot, '.env'));
  if (isLikelyRealSecret(envKey)) secrets.add(envKey);

  extractKeysFromPostmanResultsJson(path.join(__dirname, 'postman-results.json'), secrets);
  extractKeysFromHtml(rawHtml, secrets);

  // Build replacement variants (raw, URL-encoded, HTML-escaped), longest first
  const replacementTargets = new Set();
  for (const secret of secrets) {
    replacementTargets.add(secret);
    const encoded = encodeURIComponent(secret);
    if (encoded !== secret) replacementTargets.add(encoded);
    const htmlEscaped = escapeHtml(secret);
    if (htmlEscaped !== secret) replacementTargets.add(htmlEscaped);
  }

  const sortedTargets = Array.from(replacementTargets).sort((a, b) => b.length - a.length);

  let sanitizedHtml = rawHtml;
  let totalReplacements = 0;

  for (const target of sortedTargets) {
    const regex = new RegExp(escapeRegExp(target), 'g');
    const matches = sanitizedHtml.match(regex);
    if (matches && matches.length > 0) {
      totalReplacements += matches.length;
      sanitizedHtml = sanitizedHtml.replace(regex, REDACTED_VAR);
    }
  }

  // Verify no known secret survived
  for (const secret of secrets) {
    if (sanitizedHtml.includes(secret)) {
      console.error('Error: Failed to sanitize all occurrences of the ReqRes API key. Aborting write.');
      process.exit(1);
    }
  }

  const noticeComment =
    `<!-- Sanitized Postman HTML Report: Real ReqRes x-api-key values were replaced with ${REDACTED_VAR} ` +
    `by scripts/sanitize-postman-report.mjs so this report can be safely committed to version control. -->`;

  if (!sanitizedHtml.includes(noticeComment)) {
    if (/<head[^>]*>/i.test(sanitizedHtml)) {
      sanitizedHtml = sanitizedHtml.replace(/<head[^>]*>/i, (m) => `${m}\n${noticeComment}`);
    } else {
      sanitizedHtml = `${noticeComment}\n${sanitizedHtml}`;
    }
  }

  fs.mkdirSync(path.dirname(opts.output), { recursive: true });
  fs.writeFileSync(opts.output, sanitizedHtml, 'utf8');

  console.log(`Sanitized Postman HTML report written -> ${path.relative(repoRoot, opts.output)}`);
  console.log(
    `Replaced ${totalReplacements} API key occurrence(s) across ${secrets.size} detected key value(s) with ${REDACTED_VAR}.`
  );
  if (secrets.size === 0) {
    console.warn(
      'Warning: No real ReqRes API key value was detected in .env, postman-results.json, or the HTML report. ' +
        'Double-check the output manually or pass --key=YOUR_KEY if your key uses a custom format.'
    );
  }
}

main();
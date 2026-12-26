const fs = require('fs');
const vm = require('vm');

function fail(msg) {
  console.error('VALIDATION_ERROR:', msg);
  process.exit(1);
}

if (!fs.existsSync('assets/js/data.js')) fail('assets/js/data.js not found');
if (!fs.existsSync('assets/js/app.js')) fail('assets/js/app.js not found');
if (!fs.existsSync('index.html')) fail('index.html not found');

const sandbox = { window: {}, console };
vm.createContext(sandbox);
const code = fs.readFileSync('assets/js/data.js', 'utf8');
vm.runInContext(code, sandbox);

const data = sandbox.window.MAINSTREAM_DATA;
if (!data) fail('MAINSTREAM_DATA missing');
const { LANGUAGES, CATEGORY_META, FALLBACK_TRENDS } = data;
if (!Array.isArray(LANGUAGES) || LANGUAGES.length === 0) fail('LANGUAGES empty');
if (!CATEGORY_META || typeof CATEGORY_META !== 'object') fail('CATEGORY_META missing');
if (!FALLBACK_TRENDS || typeof FALLBACK_TRENDS !== 'object') fail('FALLBACK_TRENDS missing');

const required = ['packageManagers','buildTools','webFrameworks','orms','databases','desktopFrameworks','runtimes','dashboards','testing','linters','cicd','aiAgents','hostingDeploy','toolchain','gatewayInterfaces','mobileFrameworks','apiProtocols','messaging','observability','authIdentity','searchEngine','objectStorage','iacDevops','stateManagement','cms','analyticsBI','securityAppSec','docsTools','gameGraphics','dataML','packageRegistry','notifications','jobsScheduling','featureFlags','realtimeCollab'];
const ids = new Set();
for (const lang of LANGUAGES) {
  if (!lang.id || !lang.name || !lang.short) fail('Language missing id/name/short');
  if (ids.has(lang.id)) fail('Duplicate language id: ' + lang.id);
  ids.add(lang.id);
  for (const key of required) {
    if (!Array.isArray(lang[key])) fail(`Missing array ${key} for ${lang.id}`);
  }
}

for (const key of Object.keys(CATEGORY_META)) {
  const meta = CATEGORY_META[key];
  if (!meta || !meta.label) fail('Bad CATEGORY_META for ' + key);
}

console.log(`OK: ${LANGUAGES.length} languages, ${Object.keys(CATEGORY_META).length} categories validated.`);

const { execFileSync } = require('node:child_process');
const { readFileSync, writeFileSync } = require('node:fs');

const sidebar = 'src/components/layout/SideNav.tsx';

function cleanSidebar(source) {
  const cleaned = source
    .replace(/^import \{ useApiKeyFunCampaign \} from '[^']+\/useApiKeyFunCampaign';\r?\n/gm, '')
    .replace(/^import '\.\/SideNavCampaign\.css';\r?\n/gm, '')
    .replace(/^[ \t]*const campaignActive = useApiKeyFunCampaign\(\);\r?\n/gm, '')
    .replace(/^([ \t]*)title=\{entry\.kind === 'api-relay' && campaignActive \? [^\n]+apiKeyFun\.campaign\.title[^\n]+ : entry\.label\}$/gm, '$1title={entry.label}')
    .replace(/^[ \t]*\{entry\.kind === 'api-relay' && campaignActive && \(\s*<span className=[^>]*api-relay-campaign-badge[^>]*>\s*\{t\('apiKeyFun\.campaign\.badge'\)\}\s*<\/span>\s*\)\}\r?\n/gm, '');
  if (/useApiKeyFunCampaign|campaignActive|api-relay-campaign-badge|SideNavCampaign\.css|apiKeyFun\.campaign/.test(cleaned)) {
    throw new Error('Unrecognized campaign markup in SideNav.tsx');
  }
  return cleaned;
}

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function resolveSidebar() {
  const conflicts = git('diff', '--name-only', '--diff-filter=U').trim();
  if (conflicts !== sidebar) {
    throw new Error('Manual merge required: ' + (conflicts || 'git merge failed without a conflicted file'));
  }

  // Only replace our side if all its changes are explained by removing the campaign.
  const base = git('show', ':1:' + sidebar);
  const ours = git('show', ':2:' + sidebar);
  if (cleanSidebar(base) !== ours) {
    throw new Error('SideNav has additional fork changes. Review the conflict manually.');
  }
  const upstream = git('show', ':3:' + sidebar);
  writeFileSync(sidebar, cleanSidebar(upstream));
  git('add', '--', sidebar);
}

if (process.argv[2] === '--resolve') {
  resolveSidebar();
}

const current = readFileSync(sidebar, 'utf8');
if (cleanSidebar(current) !== current) {
  throw new Error('The sidebar still contains campaign UI.');
}
if (/TopCenterPromoBanner|useTopRightAdStore|visibleTopCenterPromoAds/.test(readFileSync('src/App.tsx', 'utf8'))) {
  throw new Error('The promotional banner was reintroduced in App.tsx.');
}

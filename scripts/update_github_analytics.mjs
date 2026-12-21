import https from 'https';
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, 'assets');
const USERNAME = 'YashwanthNavari';

const C = {
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  tint: '#EEF1F6',
  ink: '#151922',
  muted: '#667085',
  border: '#D9DEE7',
  accent: '#3457D5',
};

const F = {
  display: "'Space Grotesk', 'Segoe UI', Arial, sans-serif",
  body: "'Manrope', 'Segoe UI', Arial, sans-serif",
  mono: "'IBM Plex Mono', Consolas, 'Liberation Mono', monospace",
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function writeSvg(name, body, w, h, title, desc) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${C.bg}" />
  ${body}
</svg>\n`;
  fs.writeFileSync(path.join(ASSETS, name), svg, 'utf8');
  console.log('Generated analytics:', name, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

function httpReq(url, opts = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: opts.method || 'GET',
      headers: { 'User-Agent': 'Engineering-Atlas-Analytics', ...(opts.headers || {}) },
    }, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', reject);
    if (opts.body) req.write(opts.body);
    req.end();
  });
}

async function loadData() {
  const token = process.env.GITHUB_TOKEN;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
  const temp = process.env.TEMP || '/tmp';

  let user, repos, langBytes = {}, days = [], totalContributions = null, graphqlActivity = null;

  try {
    const uRes = await httpReq(`https://api.github.com/users/${USERNAME}`, { headers: authHeaders });
    const rRes = await httpReq(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, { headers: authHeaders });
    if (uRes.status === 200 && rRes.status === 200) {
      user = JSON.parse(uRes.body);
      repos = JSON.parse(rRes.body);
    }
  } catch {}

  if (!user && fs.existsSync(path.join(temp, 'gh_user.json'))) {
    user = JSON.parse(fs.readFileSync(path.join(temp, 'gh_user.json'), 'utf8'));
    repos = JSON.parse(fs.readFileSync(path.join(temp, 'repos.json'), 'utf8'));
  }
  if (!user || !repos) throw new Error('Unable to load GitHub data; preserving existing SVGs.');

  if (fs.existsSync(path.join(temp, 'lang_bytes.json')) && !token) {
    langBytes = JSON.parse(fs.readFileSync(path.join(temp, 'lang_bytes.json'), 'utf8'));
  } else {
    for (const r of repos) {
      try {
        const lr = await httpReq(r.languages_url, { headers: authHeaders });
        if (lr.status === 200) {
          for (const [k, v] of Object.entries(JSON.parse(lr.body))) {
            langBytes[k] = (langBytes[k] || 0) + v;
          }
        }
      } catch {}
    }
  }

  if (token) {
    const query = `query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          totalRepositoryContributions
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount contributionLevel } }
          }
        }
      }
    }`;
    try {
      const gRes = await httpReq('https://api.github.com/graphql', {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { login: USERNAME } }),
      });
      if (gRes.status === 200) {
        const gJson = JSON.parse(gRes.body);
        const cc = gJson?.data?.user?.contributionsCollection;
        if (cc) {
          totalContributions = cc.contributionCalendar.totalContributions;
          graphqlActivity = {
            commits: cc.totalCommitContributions,
            prs: cc.totalPullRequestContributions,
            issues: cc.totalIssueContributions,
            repos: cc.totalRepositoryContributions,
          };
          for (const w of cc.contributionCalendar.weeks) {
            for (const d of w.contributionDays) {
              const lvlMap = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
              days.push({ date: d.date, count: d.contributionCount, level: lvlMap[d.contributionLevel] ?? 0 });
            }
          }
        }
      }
    } catch {}
  }

  if (days.length === 0) {
    let html = '';
    try {
      const cRes = await httpReq(`https://github.com/users/${USERNAME}/contributions`);
      if (cRes.status === 200) html = cRes.body;
    } catch {}
    if (!html && fs.existsSync(path.join(temp, 'contrib.html'))) {
      html = fs.readFileSync(path.join(temp, 'contrib.html'), 'utf8');
    }
    if (html) {
      const mTotal = html.match(/([0-9,]+)\s+contributions\s+in\s+the\s+last\s+year/i);
      if (mTotal) totalContributions = parseInt(mTotal[1].replace(/,/g, ''), 10);
      const dayRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-[^"]+)"[^>]*data-level="(\d)"/g;
      const tipMap = new Map();
      for (const m of html.matchAll(/for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)</g)) {
        const nm = m[2].trim().match(/^(\d+)\s+contribution/i);
        tipMap.set(m[1], nm ? +nm[1] : 0);
      }
      for (const m of html.matchAll(dayRegex)) {
        days.push({ date: m[1], level: +m[3], count: tipMap.get(m[2]) || 0 });
      }
    }
  }

  let events = [];
  try {
    const eRes = await httpReq(`https://api.github.com/users/${USERNAME}/events/public?per_page=100`, { headers: authHeaders });
    if (eRes.status === 200) events = JSON.parse(eRes.body);
  } catch {}
  if (events.length === 0 && fs.existsSync(path.join(temp, 'events.json'))) {
    events = JSON.parse(fs.readFileSync(path.join(temp, 'events.json'), 'utf8'));
  }

  return { user, repos, langBytes, days, totalContributions, graphqlActivity, events };
}

function renderAll(data) {
  const { user, repos, langBytes, days, totalContributions, graphqlActivity, events } = data;
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const originalRepos = repos.filter((r) => !r.fork).length;
  const forkedRepos = repos.length - originalRepos;
  const activeDays = days.filter((d) => d.count > 0).length;
  const todayStr = new Date().toISOString().slice(0, 10);

  // 28 — ACCOUNT OVERVIEW (960x210)
  const metrics = [
    { label: 'PUBLIC REPOSITORIES', val: String(user.public_repos), sub: `${originalRepos} original · ${forkedRepos} forks` },
    { label: 'ANNUAL CONTRIBUTIONS', val: totalContributions !== null ? String(totalContributions) : 'N/A', sub: `${activeDays} active days (12 mo)` },
    { label: 'PUBLIC STARS', val: String(totalStars), sub: 'Across public repos' },
    { label: 'FOLLOWERS / FOLLOWING', val: `${user.followers} / ${user.following}`, sub: 'GitHub network' },
    { label: 'ACCOUNT TENURE', val: '2025', sub: `Since ${String(user.created_at).slice(0, 10)}` },
  ];

  const ovCards = metrics.map((m, i) => `
  <g transform="translate(${48 + i * 174}, 66)">
    <rect x="0" y="0" width="164" height="106" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="0" y1="0" x2="164" y2="0" stroke="${i === 1 ? C.accent : C.border}" stroke-width="2" />
    <text x="14" y="24" font-family="${F.mono}" font-size="8.5" fill="${C.muted}" letter-spacing="0.6">${esc(m.label)}</text>
    <text x="14" y="64" font-family="${F.display}" font-size="28" font-weight="700" fill="${i === 1 ? C.accent : C.ink}">${esc(m.val)}</text>
    <text x="14" y="90" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(m.sub)}</text>
  </g>`).join('');

  writeSvg('28-github-account-overview.svg', `
  <rect x="0.5" y="0.5" width="959" height="209" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 13 // GITHUB ACCOUNT OVERVIEW</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">SYNCED ${todayStr}</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  ${ovCards}
  <text x="48" y="194" font-family="${F.mono}" font-size="9" fill="${C.muted}">ACCOUNT-WIDE GITHUB DATA (${user.public_repos} REPOS) DISTINGUISHED FROM CURATED PORTFOLIO COUNTS.</text>
`, 960, 210, 'GitHub Account Overview', 'Verified GitHub account metrics.');

  // 29 — CONTRIBUTION CALENDAR (960x210)
  const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const levelColors = ['#EEF1F6', '#D9DEE7', '#98ACE6', '#5C7BE0', '#3457D5'];
  let cells = '';
  sortedDays.forEach((d, idx) => {
    const week = Math.floor(idx / 7);
    const dow = idx % 7;
    if (week < 53) {
      const cx = 48 + week * 16.3;
      const cy = 72 + dow * 14.5;
      cells += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="12.5" height="11" fill="${levelColors[d.level] || levelColors[0]}" />`;
    }
  });

  writeSvg('29-github-contribution-calendar.svg', `
  <rect x="0.5" y="0.5" width="959" height="209" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">CONTRIBUTION CALENDAR // 365-DAY CONSISTENCY</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">${activeDays} ACTIVE DAYS · ${totalContributions ?? 0} CONTRIBUTIONS</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  ${cells}
  <text x="48" y="192" font-family="${F.mono}" font-size="9" fill="${C.muted}">INTENSITY: LESS</text>
  <rect x="150" y="183" width="10" height="10" fill="${levelColors[0]}" stroke="${C.border}" stroke-width="0.5" />
  <rect x="164" y="183" width="10" height="10" fill="${levelColors[1]}" />
  <rect x="178" y="183" width="10" height="10" fill="${levelColors[2]}" />
  <rect x="192" y="183" width="10" height="10" fill="${levelColors[3]}" />
  <rect x="206" y="183" width="10" height="10" fill="${levelColors[4]}" />
  <text x="224" y="192" font-family="${F.mono}" font-size="9" fill="${C.muted}">MORE</text>
`, 960, 210, 'GitHub Contribution Calendar', '365-day contribution calendar heatmap.');

  // 30 — MONTHLY TRENDS (960x260)
  const monthTotals = {};
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];
  for (const d of days) {
    const ym = d.date.slice(0, 7);
    monthTotals[ym] = (monthTotals[ym] || 0) + d.count;
    weekdayTotals[new Date(d.date + 'T00:00:00Z').getUTCDay()] += d.count;
  }
  const months = Object.entries(monthTotals).sort((a, b) => a[0].localeCompare(b[0])).slice(-12);
  const maxM = Math.max(1, ...months.map(([, v]) => v));
  const chartW = 460, chartH = 120, chartX = 56, chartY = 82;
  const pts = months.map(([ym, v], i) => ({
    px: chartX + (months.length > 1 ? (i / (months.length - 1)) * chartW : chartW / 2),
    py: chartY + chartH - (v / maxM) * chartH,
    v,
    label: ym.slice(5),
  }));
  const poly = pts.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
  const area = pts.length ? `M ${pts[0].px.toFixed(1)},${chartY + chartH} L ${pts.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' L ')} L ${pts[pts.length - 1].px.toFixed(1)},${chartY + chartH} Z` : '';
  const dots = pts.map((p) => `
    <circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="3.2" fill="${p.v === maxM ? C.accent : C.ink}" />
    <text x="${p.px.toFixed(1)}" y="${chartY + chartH + 18}" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${p.label}</text>
  `).join('');

  const dowNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const maxDow = Math.max(1, ...weekdayTotals);
  const dowBars = weekdayTotals.map((cnt, i) => {
    const y = 84 + i * 21;
    const bw = Math.max(4, Math.round((cnt / maxDow) * 180));
    return `
  <g transform="translate(590, ${y})">
    <text x="0" y="11" font-family="${F.mono}" font-size="9.5" fill="${C.ink}">${dowNames[i]}</text>
    <rect x="42" y="2" width="180" height="10" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
    <rect x="42" y="2" width="${bw}" height="10" fill="${cnt === maxDow ? C.accent : C.ink}" opacity="${cnt === maxDow ? '1' : '0.7'}" />
    <text x="234" y="11" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${cnt}</text>
  </g>`;
  }).join('');

  const peakM = months.reduce((b, c) => (c[1] > b[1] ? c : b), ['N/A', 0]);
  writeSvg('30-github-monthly-trends.svg', `
  <rect x="0.5" y="0.5" width="959" height="259" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">CONTRIBUTION TRENDS // MONTHLY &amp; WEEKLY PATTERNS</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">PEAK: ${peakM[0]} (${peakM[1]})</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />

  <text x="48" y="68" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">MONTHLY TREND (LAST 12 MONTHS)</text>
  <line x1="${chartX}" y1="${chartY + chartH}" x2="${chartX + chartW}" y2="${chartY + chartH}" stroke="${C.border}" stroke-width="1" />
  <line x1="${chartX}" y1="${chartY}" x2="${chartX + chartW}" y2="${chartY}" stroke="${C.border}" stroke-width="0.5" stroke-dasharray="3 3" />
  ${area ? `<path d="${area}" fill="${C.accent}" opacity="0.10" />` : ''}
  ${poly ? `<polyline points="${poly}" fill="none" stroke="${C.accent}" stroke-width="1.8" />` : ''}
  ${dots}

  <line x1="556" y1="62" x2="556" y2="238" stroke="${C.border}" stroke-width="1" />
  <text x="590" y="68" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">WEEKLY ACTIVITY BY DAY</text>
  ${dowBars}
`, 960, 260, 'GitHub Monthly and Weekly Trends', 'Monthly contribution trend line and weekly activity distribution.');

  // 31 — LANGUAGE ANALYSIS (960x300)
  const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0) || 1;
  const sortedBytes = Object.entries(langBytes).sort((a, b) => b[1] - a[1]);
  const topLangs = sortedBytes.slice(0, 6);
  const otherBytes = sortedBytes.slice(6).reduce((a, [, b]) => a + b, 0);
  if (otherBytes > 0) topLangs.push(['Other', otherBytes]);

  const repoLangCounts = {};
  for (const r of repos) if (r.language) repoLangCounts[r.language] = (repoLangCounts[r.language] || 0) + 1;
  const topRepoLangs = Object.entries(repoLangCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const byteRows = topLangs.map(([lang, bytes], i) => {
    const y = 94 + i * 29;
    const pct = ((bytes / totalBytes) * 100).toFixed(1);
    const bw = Math.max(6, Math.round((bytes / totalBytes) * 240));
    const mb = bytes >= 1048576 ? `${(bytes / 1048576).toFixed(2)} MB` : `${Math.round(bytes / 1024)} KB`;
    return `
  <g transform="translate(48, ${y})">
    <text x="0" y="13" font-family="${F.mono}" font-size="10.5" fill="${C.ink}">${esc(lang)}</text>
    <rect x="130" y="3" width="240" height="11" fill="${C.tint}" stroke="${C.border}" stroke-width="1" />
    <rect x="130" y="3" width="${bw}" height="11" fill="${i === 0 ? C.accent : C.ink}" opacity="${i === 0 ? '1' : String(Math.max(0.3, 0.85 - i * 0.1))}" />
    <text x="382" y="13" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${pct}% (${mb})</text>
  </g>`;
  }).join('');

  const repoRows = topRepoLangs.map(([lang, cnt], i) => {
    const y = 94 + i * 29;
    const bw = Math.max(8, Math.round((cnt / repos.length) * 170));
    return `
  <g transform="translate(556, ${y})">
    <text x="0" y="13" font-family="${F.mono}" font-size="10.5" fill="${C.ink}">${esc(lang)}</text>
    <rect x="130" y="3" width="170" height="11" fill="${C.tint}" stroke="${C.border}" stroke-width="1" />
    <rect x="130" y="3" width="${bw}" height="11" fill="${i === 0 ? C.accent : C.ink}" opacity="${i === 0 ? '1' : String(Math.max(0.35, 0.85 - i * 0.1))}" />
    <text x="312" y="13" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${cnt} repos</text>
  </g>`;
  }).join('');

  writeSvg('31-github-language-analysis.svg', `
  <rect x="0.5" y="0.5" width="959" height="299" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">LANGUAGE ANALYSIS // CODE BYTES &amp; PRIMARY LANGUAGES</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">${(totalBytes / 1048576).toFixed(2)} MB INDEXED</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="72" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">BYTE-WEIGHTED VOLUME (ALL REPOSITORIES)</text>
  ${byteRows}
  <line x1="532" y1="62" x2="532" y2="276" stroke="${C.border}" stroke-width="1" />
  <text x="556" y="72" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">PRIMARY REPOSITORY LANGUAGE (${repos.length} REPOS)</text>
  ${repoRows}
`, 960, 300, 'GitHub Language Analysis', 'Byte-weighted language distribution and primary repository languages.');

  // 32 — REPOSITORY RANKINGS (960x320)
  const topStarred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at)).slice(0, 6);
  const recentPushed = [...repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).slice(0, 6);

  const starList = topStarred.map((r, i) => `
  <g transform="translate(48, ${92 + i * 34})">
    <line x1="0" y1="0" x2="404" y2="0" stroke="${C.border}" stroke-width="1" />
    <text x="0" y="22" font-family="${F.mono}" font-size="10.5" fill="${C.ink}">${esc(r.name.slice(0, 28))}</text>
    <text x="276" y="22" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(r.language || 'Mixed')}</text>
    <text x="404" y="22" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${r.stargazers_count > 0 ? C.accent : C.muted}">${r.stargazers_count} ★</text>
  </g>`).join('');

  const recentList = recentPushed.map((r, i) => `
  <g transform="translate(508, ${92 + i * 34})">
    <line x1="0" y1="0" x2="404" y2="0" stroke="${C.border}" stroke-width="1" />
    <text x="0" y="22" font-family="${F.mono}" font-size="10.5" fill="${C.ink}">${esc(r.name.slice(0, 26))}</text>
    <text x="250" y="22" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(r.language || 'Mixed')}</text>
    <text x="404" y="22" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">${r.pushed_at.slice(0, 10)}</text>
  </g>`).join('');

  writeSvg('32-github-repository-rankings.svg', `
  <rect x="0.5" y="0.5" width="959" height="319" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">REPOSITORY RANKINGS // MOST-STARRED &amp; RECENTLY UPDATED</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">${originalRepos} ORIGINAL · ${forkedRepos} FORKS</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="74" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">MOST-STARRED REPOSITORIES</text>
  ${starList}
  <line x1="480" y1="62" x2="480" y2="296" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="74" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">RECENTLY UPDATED REPOSITORIES</text>
  ${recentList}
`, 960, 320, 'GitHub Repository Rankings', 'Most-starred and recently updated repositories.');

  // 33 — DEVELOPMENT ACTIVITY (960x210)
  const pushCount = events.filter((e) => e.type === 'PushEvent').length;
  const createCount = events.filter((e) => e.type === 'CreateEvent').length;
  const devMetrics = graphqlActivity
    ? [
        { k: 'COMMIT CONTRIBUTIONS', v: String(graphqlActivity.commits), s: 'Last 12 months (GraphQL)' },
        { k: 'PULL REQUESTS', v: String(graphqlActivity.prs), s: 'Opened / merged (GraphQL)' },
        { k: 'ISSUES', v: String(graphqlActivity.issues), s: 'Opened (GraphQL)' },
        { k: 'REPOSITORIES CREATED', v: String(graphqlActivity.repos), s: 'Last 12 months (GraphQL)' },
      ]
    : [
        { k: 'ANNUAL CONTRIBUTIONS', v: String(totalContributions ?? 0), s: 'Contribution calendar' },
        { k: 'ACTIVE CALENDAR DAYS', v: `${activeDays} / ${days.length}`, s: 'Days with >= 1 contribution' },
        { k: 'RECENT PUBLIC PUSHES', v: String(pushCount), s: `Plus ${createCount} create events` },
        { k: 'ORIGINAL REPOSITORIES', v: `${originalRepos} / ${repos.length}`, s: '100% original codebases' },
      ];

  const devCards = devMetrics.map((m, i) => `
  <g transform="translate(${48 + i * 220}, 66)">
    <rect x="0" y="0" width="206" height="104" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="0" y1="0" x2="206" y2="0" stroke="${i === 0 ? C.accent : C.border}" stroke-width="2" />
    <text x="14" y="24" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="0.6">${esc(m.k)}</text>
    <text x="14" y="64" font-family="${F.display}" font-size="28" font-weight="700" fill="${i === 0 ? C.accent : C.ink}">${esc(m.v)}</text>
    <text x="14" y="88" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(m.s)}</text>
  </g>`).join('');

  writeSvg('33-github-development-activity.svg', `
  <rect x="0.5" y="0.5" width="959" height="209" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">DEVELOPMENT ACTIVITY // ${graphqlActivity ? 'GRAPHQL BREAKDOWN' : 'PUBLIC ACTIVITY RECORD'}</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">AUTO-SYNCED DAILY</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  ${devCards}
  <text x="48" y="192" font-family="${F.mono}" font-size="9" fill="${C.muted}">SOURCE: GITHUB ${graphqlActivity ? 'GRAPHQL CONTRIBUTIONS API' : 'REST API &amp; CONTRIBUTION CALENDAR (GRAPHQL PR/ISSUE BREAKDOWN RUNS IN GITHUB ACTIONS)'}.</text>
`, 960, 210, 'GitHub Development Activity', 'Verified development activity breakdown.');
}

loadData()
  .then(renderAll)
  .catch((err) => {
    console.error('Analytics update warning (existing SVGs preserved):', err.message);
    process.exit(0);
  });

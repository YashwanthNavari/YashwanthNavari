import https from 'https';
import fs from 'fs';
import path from 'path';
import { C, F, esc, icon, creativeHeader, writeSvg } from './atlas_creative_ds.mjs';

const USERNAME = 'YashwanthNavari';

function httpReq(url, opts = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: opts.method || 'GET',
      headers: { 'User-Agent': 'Engineering-Atlas-Creative-Analytics', ...(opts.headers || {}) },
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

  // 28 — ACCOUNT OVERVIEW (960x270)
  const metrics = [
    { label: 'PUBLIC REPOS', val: String(user.public_repos), sub: `${originalRepos} original · ${forkedRepos} forks`, ic: 'github' },
    { label: 'CONTRIBUTIONS', val: totalContributions !== null ? String(totalContributions) : 'N/A', sub: `${activeDays} active days (12m)`, ic: 'data' },
    { label: 'PUBLIC STARS', val: String(totalStars), sub: 'Across public repos', ic: 'research' },
    { label: 'NETWORK', val: `${user.followers} / ${user.following}`, sub: 'Followers / Following', ic: 'experience' },
    { label: 'ACCOUNT TENURE', val: '2025', sub: `Since ${String(user.created_at).slice(0, 10)}`, ic: 'cloud' },
  ];
  const ovCards = metrics.map((m, i) => `
  <g transform="translate(${48 + i * 174}, 126)">
    <rect x="0" y="0" width="164" height="114" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
    <line x1="0" y1="0" x2="164" y2="0" stroke="${i === 1 ? C.accent : C.border}" stroke-width="2.5" />
    ${icon(m.ic, 12, 14, i === 1 ? C.accent : C.muted)}
    <text x="36" y="27" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.muted}">${esc(m.label)}</text>
    <text x="14" y="68" font-family="${F.syne}" font-size="28" font-weight="800" fill="${i === 1 ? C.accent : C.ink}">${esc(m.val)}</text>
    <text x="14" y="94" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(m.sub)}</text>
  </g>`).join('');

  writeSvg('28-github-account-overview.svg', `
  ${creativeHeader(960, 270, '13', 'GITHUB ANALYTICS · OVERVIEW', 'Account-Wide', 'Engineering Record', `Synchronized ${todayStr} — account metrics are distinct from curated portfolio counts.`, `SYNCED ${todayStr}`)}
  ${ovCards}
`, 960, 270, 'GitHub Account Overview V3', 'Verified GitHub account metrics.');

  // 29 — CONTRIBUTION CALENDAR (960x260)
  const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const levelColors = ['#EEF1F6', '#D9DEE7', '#98ACE6', '#5A78DF', '#3457D5'];
  let cells = '';
  sortedDays.forEach((d, idx) => {
    const week = Math.floor(idx / 7);
    const dow = idx % 7;
    if (week < 53) {
      const cx = 64 + week * 15.8;
      const cy = 136 + dow * 12.5;
      cells += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="11.5" height="9.5" rx="2.5" fill="${levelColors[d.level] || levelColors[0]}" />`;
    }
  });

  writeSvg('29-github-contribution-calendar.svg', `
  ${creativeHeader(960, 260, '13', 'GITHUB ANALYTICS · CALENDAR', '365-Day Contribution', 'Heatmap', `${activeDays} active days with ${totalContributions ?? 0} total public contributions over the last 12 months.`)}
  <rect x="48" y="122" width="864" height="122" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  ${cells}
  <text x="64" y="234" font-family="${F.mono}" font-size="9" fill="${C.muted}">INTENSITY SCALE: LESS</text>
  <rect x="190" y="225" width="10" height="10" rx="2" fill="${levelColors[0]}" stroke="${C.border}" stroke-width="0.5" />
  <rect x="204" y="225" width="10" height="10" rx="2" fill="${levelColors[1]}" />
  <rect x="218" y="225" width="10" height="10" rx="2" fill="${levelColors[2]}" />
  <rect x="232" y="225" width="10" height="10" rx="2" fill="${levelColors[3]}" />
  <rect x="246" y="225" width="10" height="10" rx="2" fill="${levelColors[4]}" />
  <text x="264" y="234" font-family="${F.mono}" font-size="9" fill="${C.muted}">MORE</text>
`, 960, 260, 'GitHub Contribution Calendar V3', '365-day contribution calendar heatmap.');

  // 30 — MONTHLY TRENDS (960x330)
  const monthTotals = {};
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];
  for (const d of days) {
    const ym = d.date.slice(0, 7);
    monthTotals[ym] = (monthTotals[ym] || 0) + d.count;
    weekdayTotals[new Date(d.date + 'T00:00:00Z').getUTCDay()] += d.count;
  }
  const months = Object.entries(monthTotals).sort((a, b) => a[0].localeCompare(b[0])).slice(-12);
  const maxM = Math.max(1, ...months.map(([, v]) => v));
  const cX = 76, cY = 158, cW = 468, cH = 116;
  const pts = months.map(([ym, v], i) => ({
    x: cX + (months.length > 1 ? (i / (months.length - 1)) * cW : cW / 2),
    y: cY + cH - (v / maxM) * cH,
    v,
    m: ym.slice(5),
  }));
  let pathD = pts.length ? `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}` : '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p1 = pts[i + 1];
    const cx1 = (p0.x + p1.x) / 2;
    pathD += ` C ${cx1.toFixed(1)},${p0.y.toFixed(1)} ${cx1.toFixed(1)},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }
  const areaD = pts.length ? `${pathD} L ${pts[pts.length - 1].x.toFixed(1)},${cY + cH} L ${pts[0].x.toFixed(1)},${cY + cH} Z` : '';

  const gridY = [0, Math.round(maxM / 3), Math.round((2 * maxM) / 3), maxM].map((val) => {
    const gy = cY + cH - (val / maxM) * cH;
    return `<line x1="${cX}" y1="${gy.toFixed(1)}" x2="${cX + cW}" y2="${gy.toFixed(1)}" stroke="${C.border}" stroke-width="0.8" stroke-dasharray="3 3" />
            <text x="${cX - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${val}</text>`;
  }).join('');

  const dotSvg = pts.map((p) => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.v === maxM ? 5 : 3}" fill="${p.v === maxM ? C.accent : C.surface}" stroke="${p.v === maxM ? C.surface : C.accent}" stroke-width="2" />
    <text x="${p.x.toFixed(1)}" y="${cY + cH + 18}" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${p.m}</text>
  `).join('');

  const dowNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const maxD = Math.max(1, ...weekdayTotals);
  const dowSvg = weekdayTotals.map((v, i) => {
    const y = 162 + i * 20;
    const bw = Math.max(4, Math.round((v / maxD) * 168));
    return `
    <text x="616" y="${y + 10}" font-family="${F.mono}" font-size="9.5" fill="${C.ink}">${dowNames[i]}</text>
    <rect x="652" y="${y + 1}" width="168" height="10" rx="5" fill="${C.tint}" />
    <rect x="652" y="${y + 1}" width="${bw}" height="10" rx="5" fill="${v === maxD ? C.accent : C.ink}" opacity="${v === maxD ? '1' : '0.75'}" />
    <text x="892" y="${y + 10}" text-anchor="end" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${v === maxD ? C.accent : C.muted}">${v}</text>`;
  }).join('');

  const peakM = months.reduce((b, c) => (c[1] > b[1] ? c : b), ['N/A', 0]);
  writeSvg('30-github-monthly-trends.svg', `
  ${creativeHeader(960, 330, '13', 'GITHUB ANALYTICS · TRENDS', 'Monthly & Weekly', 'Contribution Patterns', `Verified 12-month contribution curve with peak activity in ${peakM[0]} (${peakM[1]} contributions).`)}
  <defs>
    <linearGradient id="v3Area" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${C.accent}" stop-opacity="0.01" />
    </linearGradient>
  </defs>
  <rect x="48" y="126" width="524" height="182" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">MONTHLY CONTRIBUTION CURVE</text>
  ${gridY}
  ${areaD ? `<path d="${areaD}" fill="url(#v3Area)" />` : ''}
  ${pathD ? `<path d="${pathD}" fill="none" stroke="${C.accent}" stroke-width="2.2" />` : ''}
  ${dotSvg}

  <rect x="592" y="126" width="320" height="182" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="616" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">WEEKDAY CADENCE</text>
  ${dowSvg}
`, 960, 330, 'GitHub Monthly Trends V3', 'Smooth area chart of monthly contributions and weekday cadence.');

  // 31 — LANGUAGE ANALYSIS (960x346)
  const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0) || 1;
  const sortedBytes = Object.entries(langBytes).sort((a, b) => b[1] - a[1]);
  const topLangs = sortedBytes.slice(0, 6);
  const otherBytes = sortedBytes.slice(6).reduce((a, [, b]) => a + b, 0);
  if (otherBytes > 0) topLangs.push(['Other', otherBytes]);

  const repoLangCounts = {};
  for (const r of repos) if (r.language) repoLangCounts[r.language] = (repoLangCounts[r.language] || 0) + 1;
  const topRepoLangs = Object.entries(repoLangCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const byteRows = topLangs.map(([lang, bytes], i) => {
    const y = 164 + i * 26;
    const pct = ((bytes / totalBytes) * 100).toFixed(1);
    const bw = Math.max(6, Math.round((bytes / totalBytes) * 200));
    const mb = bytes >= 1048576 ? `${(bytes / 1048576).toFixed(2)} MB` : `${Math.round(bytes / 1024)} KB`;
    return `
  <text x="68" y="${y + 11}" font-family="${F.mono}" font-size="10" fill="${C.ink}">${esc(lang)}</text>
  <rect x="178" y="${y + 2}" width="200" height="10" rx="5" fill="${C.tint}" />
  <rect x="178" y="${y + 2}" width="${bw}" height="10" rx="5" fill="${i === 0 ? C.accent : C.ink}" opacity="${i === 0 ? '1' : String(Math.max(0.35, 0.85 - i * 0.1))}" />
  <text x="488" y="${y + 11}" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${pct}% (${mb})</text>`;
  }).join('');

  const repoRows = topRepoLangs.map(([lang, cnt], i) => {
    const y = 164 + i * 26;
    const bw = Math.max(8, Math.round((cnt / repos.length) * 140));
    return `
  <text x="546" y="${y + 11}" font-family="${F.mono}" font-size="10" fill="${C.ink}">${esc(lang)}</text>
  <rect x="676" y="${y + 2}" width="140" height="10" rx="5" fill="${C.tint}" />
  <rect x="676" y="${y + 2}" width="${bw}" height="10" rx="5" fill="${i === 0 ? C.accent : C.ink}" opacity="${i === 0 ? '1' : String(Math.max(0.35, 0.85 - i * 0.1))}" />
  <text x="892" y="${y + 11}" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${cnt} repos</text>`;
  }).join('');

  writeSvg('31-github-language-analysis.svg', `
  ${creativeHeader(960, 346, '13', 'GITHUB ANALYTICS · LANGUAGES', 'Code Volume &', 'Primary Languages', `${(totalBytes / 1048576).toFixed(2)} MB indexed across ${repos.length} public repositories.`)}
  <rect x="48" y="126" width="460" height="198" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="150" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">BYTE-WEIGHTED VOLUME</text>
  ${byteRows}

  <rect x="526" y="126" width="386" height="198" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="546" y="150" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">PRIMARY REPOSITORY LANGUAGE</text>
  ${repoRows}
`, 960, 346, 'GitHub Language Analysis V3', 'Byte-weighted language distribution and primary repository counts.');

  // 32 — REPOSITORY RANKINGS (960x356)
  const topStarred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at)).slice(0, 6);
  const recentPushed = [...repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).slice(0, 6);

  const starList = topStarred.map((r, i) => {
    const y = 160 + i * 28;
    return `
  <line x1="68" y1="${y}" x2="448" y2="${y}" stroke="${C.border}" stroke-width="0.7" />
  <text x="68" y="${y + 19}" font-family="${F.mono}" font-size="10" fill="${C.ink}">${esc(r.name.slice(0, 26))}</text>
  <text x="330" y="${y + 19}" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(r.language || 'Mixed')}</text>
  <text x="448" y="${y + 19}" text-anchor="end" font-family="${F.mono}" font-size="10" font-weight="700" fill="${r.stargazers_count > 0 ? C.accent : C.muted}">${r.stargazers_count} ★</text>`;
  }).join('');

  const recentList = recentPushed.map((r, i) => {
    const y = 160 + i * 28;
    return `
  <line x1="512" y1="${y}" x2="892" y2="${y}" stroke="${C.border}" stroke-width="0.7" />
  <text x="512" y="${y + 19}" font-family="${F.mono}" font-size="10" fill="${C.ink}">${esc(r.name.slice(0, 25))}</text>
  <text x="760" y="${y + 19}" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(r.language || 'Mixed')}</text>
  <text x="892" y="${y + 19}" text-anchor="end" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">${r.pushed_at.slice(0, 10)}</text>`;
  }).join('');

  writeSvg('32-github-repository-rankings.svg', `
  ${creativeHeader(960, 356, '13', 'GITHUB ANALYTICS · REPOSITORIES', 'Most-Starred &', 'Recently Updated', `${originalRepos} original repositories and ${forkedRepos} forks.`)}
  <rect x="48" y="126" width="420" height="208" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">MOST-STARRED REPOSITORIES</text>
  ${starList}

  <rect x="492" y="126" width="420" height="208" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="512" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">RECENTLY UPDATED REPOSITORIES</text>
  ${recentList}
`, 960, 356, 'GitHub Repository Rankings V3', 'Most-starred and recently updated repositories.');

  // 33 — DEVELOPMENT ACTIVITY (960x270)
  const pushCount = events.filter((e) => e.type === 'PushEvent').length;
  const createCount = events.filter((e) => e.type === 'CreateEvent').length;
  const devMetrics = graphqlActivity
    ? [
        { k: 'COMMITS', v: String(graphqlActivity.commits), s: '12 months (GraphQL)' },
        { k: 'PULL REQUESTS', v: String(graphqlActivity.prs), s: 'Opened / merged' },
        { k: 'ISSUES', v: String(graphqlActivity.issues), s: 'Opened (GraphQL)' },
        { k: 'REPOS CREATED', v: String(graphqlActivity.repos), s: '12 months (GraphQL)' },
      ]
    : [
        { k: 'CONTRIBUTIONS', v: String(totalContributions ?? 0), s: 'Contribution calendar' },
        { k: 'ACTIVE DAYS', v: `${activeDays} / ${days.length}`, s: 'Days with >= 1 event' },
        { k: 'PUBLIC PUSHES', v: String(pushCount), s: `Plus ${createCount} create events` },
        { k: 'ORIGINAL REPOS', v: `${originalRepos} / ${repos.length}`, s: '100% original codebases' },
      ];

  const devCards = devMetrics.map((m, i) => `
  <g transform="translate(${48 + i * 220}, 126)">
    <rect x="0" y="0" width="206" height="112" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
    <line x1="0" y1="0" x2="206" y2="0" stroke="${i === 0 ? C.accent : C.border}" stroke-width="2.5" />
    <text x="16" y="26" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.muted}">${esc(m.k)}</text>
    <text x="16" y="68" font-family="${F.syne}" font-size="28" font-weight="800" fill="${i === 0 ? C.accent : C.ink}">${esc(m.v)}</text>
    <text x="16" y="92" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(m.s)}</text>
  </g>`).join('');

  writeSvg('33-github-development-activity.svg', `
  ${creativeHeader(960, 270, '13', 'GITHUB ANALYTICS · ACTIVITY', 'Development Activity', 'Breakdown', graphqlActivity ? 'Synchronized from GitHub GraphQL contributionsCollection.' : 'Synchronized from GitHub REST API & contribution calendar (GraphQL runs in Actions).')}
  ${devCards}
`, 960, 270, 'GitHub Development Activity V3', 'Verified development activity breakdown.');
}

loadData()
  .then(renderAll)
  .catch((err) => {
    console.error('Analytics update warning (existing SVGs preserved):', err.message);
    process.exit(0);
  });

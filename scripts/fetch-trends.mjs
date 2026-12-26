#!/usr/bin/env node
/**
 * Fetch community trend signals and write assets/data/trends.json.
 * Runs in GitHub Actions (Node 20). No external dependencies.
 *
 * Output shape:
 * {
 *   "updatedAt": ISO,
 *   "sources": {
 *     "<key>": { "name", "url", "items":[{title,url,meta}], "periods": { "<p>": {url,items} } }
 *   }
 * }
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'assets', 'data', 'trends.json');
const TIMEOUT = 15000;
const UA = 'mainstream-dev-trends-bot/1.0 (+https://github.com/adyoi/mainstream.dev)';

function clean(s) {
  return String(s || '').replace(/\s+/g, ' ').trim();
}
function absUrl(href, base) {
  try { return new URL(href, base).toString(); } catch { return ''; }
}
function uniq(items) {
  const seen = new Set();
  return (items || []).filter((it) => {
    const title = clean(it.title);
    const url = clean(it.url);
    if (!title || !/^https?:\/\//i.test(url)) return false;
    const k = title.toLowerCase() + '|' + url.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    it.title = title; it.url = url; it.meta = clean(it.meta || '');
    return true;
  }).slice(0, 10);
}

async function fetchText(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'user-agent': UA,
        'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7',
        'accept-language': 'en-US,en;q=0.9,id;q=0.8'
      }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    if (!text || text.length < 80) throw new Error('empty');
    return text;
  } finally {
    clearTimeout(t);
  }
}

function parseGithubTrending(html) {
  const items = [];
  const rowRe = /<article[^>]*class="[^"]*Box-row[^"]*"[^>]*>([\s\S]*?)<\/article>/gi;
  let m;
  while ((m = rowRe.exec(html)) !== null && items.length < 10) {
    const row = m[1];
    const hrefM = row.match(/href="\/([^"\/\s]+\/[^"\/\s]+)"/);
    if (!hrefM) continue;
    const full = hrefM[1].replace(/\/$/, '');
    if (!full.includes('/')) continue;
    const descM = row.match(/<p[^>]*class="[^"]*(?:col-9|color-fg-muted)[^"]*"[^>]*>([\s\S]*?)<\/p>/i) || row.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const langM = row.match(/itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\//i);
    const starsM = row.match(/href="\/[^"]+\/stargazers"[^>]*>([\s\S]*?)<\/a>/i);
    const forksM = row.match(/href="\/[^"]+\/forks"[^>]*>([\s\S]*?)<\/a>/i);
    const periodM = row.match(/([0-9][0-9,.\s]*)\s+stars?\s+(today|this week|this month)/i);
    const parts = [];
    const lang = clean((langM?.[1] || '').replace(/<[^>]+>/g, ''));
    const stars = clean((starsM?.[1] || '').replace(/<[^>]+>/g, ''));
    const forks = clean((forksM?.[1] || '').replace(/<[^>]+>/g, ''));
    const desc = clean((descM?.[1] || '').replace(/<[^>]+>/g, ''));
    const period = periodM ? clean(periodM[0]) : '';
    if (lang) parts.push(lang);
    if (stars) parts.push('★ ' + stars);
    if (forks) parts.push('fork ' + forks);
    if (period) parts.push(period);
    if (desc) parts.push(desc.length > 100 ? desc.slice(0, 97) + '...' : desc);
    items.push({ title: full.replace('/', ' / '), url: 'https://github.com/' + full, meta: parts.join(' · ') || 'Repository trending di GitHub' });
  }
  return uniq(items);
}

function parseUpstar(html) {
  const items = [];
  const rowRe = /<li[^>]*data-repo="([^"]+)"[^>]*>([\s\S]*?)<\/li>/gi;
  let m;
  while ((m = rowRe.exec(html)) !== null && items.length < 10) {
    const repo = clean(m[1]);
    const row = m[2];
    if (!repo.includes('/')) continue;
    const langM = row.match(/<span class="u-lang-tag"[^>]*>([\s\S]*?)<\/span>/i);
    const starsM = row.match(/<span class="u-tot"[^>]*>([\s\S]*?)<\/span>/i);
    const descM = row.match(/<span class="u-desc"[^>]*>([\s\S]*?)<\/span>/i);
    const topicM = row.match(/<span class="u-tin"[^>]*>([\s\S]*?)<\/span>/i);
    // delta like +12,562 (first plus-number in row text)
    const rowText = clean(row.replace(/<[^>]+>/g, ' '));
    const deltaM = rowText.match(/\+([0-9][0-9,\.]*)\b/);
    const lang = clean((langM?.[1] || '').replace(/<[^>]+>/g, ' ')).replace(/^[^A-Za-z0-9+#]+/, '');
    const stars = clean((starsM?.[1] || '').replace(/<[^>]+>/g, ' ')).replace(/\s*stars?\s*/i, '').trim();
    const desc = clean((descM?.[1] || '').replace(/<[^>]+>/g, ' '));
    const topic = clean((topicM?.[1] || '').replace(/<[^>]+>/g, ' '));
    const parts = [];
    if (lang) parts.push(lang);
    if (stars) parts.push('★ ' + stars);
    if (deltaM) parts.push('+' + deltaM[1] + ' periode ini');
    if (topic) parts.push(topic);
    if (desc) parts.push(desc.length > 90 ? desc.slice(0, 87) + '...' : desc);
    items.push({ title: repo.replace('/', ' / '), url: 'https://github.com/' + repo, meta: parts.join(' · ') || 'Trending di Upstar' });
  }
  if (items.length === 0) {
    const re = /href="\/r\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)"/g;
    let x; const seen = new Set();
    while ((x = re.exec(html)) !== null && items.length < 10) {
      const full = x[1]; if (seen.has(full)) continue; seen.add(full);
      items.push({ title: full.replace('/', ' / '), url: 'https://github.com/' + full, meta: 'Trending di Upstar' });
    }
  }
  return uniq(items);
}

function parseTrendshift(html) {
  const items = [];
  // repo links like /repositories/12345 or direct github links
  const cardRe = /<a[^>]+href="(https:\/\/github\.com\/[^"\/]+\/[^"\/]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m; const seen = new Set();
  while ((m = cardRe.exec(html)) !== null && items.length < 10) {
    const url = clean(m[1]);
    const mm = url.match(/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/);
    if (!mm) continue;
    const full = mm[1];
    if (seen.has(full.toLowerCase())) continue;
    seen.add(full.toLowerCase());
    // look around for description
    const around = html.slice(Math.max(0, m.index - 200), Math.min(html.length, m.index + 800));
    const descM = around.match(/<div[^>]*class="[^"]*(?:text-gray-500|text-sm|text-muted)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    const langM = around.match(/<span[^>]*>\s*([A-Za-z+#. ]{2,20})\s*<\/span>/i);
    const starM = around.match(/([0-9][0-9,\.]*)\s*stars?/i);
    const parts = [];
    if (langM) { const l = clean(langM[1].replace(/<[^>]+>/g,'')); if (l && l.length < 20) parts.push(l); }
    if (starM) parts.push('★ ' + starM[1]);
    if (descM) { const d = clean(descM[1].replace(/<[^>]+>/g,'')); if (d.length > 15) parts.push(d.length > 90 ? d.slice(0,87)+'...' : d); }
    items.push({ title: full.replace('/', ' / '), url: 'https://github.com/' + full, meta: parts.join(' · ') || 'Trending di Trendshift' });
  }
  return uniq(items);
}

function parseHackerNewsApi(text) {
  try {
    const data = JSON.parse(text);
    return uniq((data.hits || []).slice(0, 10).map((hit) => {
      const title = clean(hit.title || hit.story_title || '');
      const url = clean(hit.url || hit.story_url || '') || (hit.objectID ? `https://news.ycombinator.com/item?id=${hit.objectID}` : '');
      const parts = [];
      if (typeof hit.points === 'number') parts.push('▲ ' + hit.points + ' poin');
      if (typeof hit.num_comments === 'number') parts.push(hit.num_comments + ' komentar');
      return { title, url, meta: parts.join(' · ') || 'Hacker News front page' };
    }));
  } catch { return []; }
}

function isBadTitle(title) {
  const t = clean(title);
  if (/^(home|about|login|sign in|sign up|privacy|terms|contact|docs|blog|pricing|features|changelog|careers|jobs|sponsor|advertise|subscribe|search|menu|close|skip.*|all|categories|topics|trending|new|top|archive|live|directory|directories|submit|today|yesterday|this week|this month|open source|github|twitter|x|discord|rss)$/i.test(t)) return true;
  if (/^(site index|skip to|back to|view all|see all|load more|show more|read more|main content|join beta|details|pinned)$/i.test(t)) return true;
  if (/site index for ai|skip to main content|how to use this site|^pinned/i.test(t)) return true;
  return t.length < 3;
}

function isContentUrl(url, baseUrl) {
  try {
    const u = new URL(url);
    const baseHost = new URL(baseUrl).hostname.replace(/^www\./,'');
    const host = u.hostname.replace(/^www\./,'');
    const path = u.pathname.replace(/\/+$/, '') || '/';
    if (/llms\.txt|\/feed\/?$|\/rss\/?$|#main-content|\/sitemap/i.test(url)) return false;
    if (host === baseHost && (path === '/' || /^\/(about|pricing|login|signup|sign-up|tags|categories|topics|search|submit|advertise|newsletter|blog|docs|privacy|terms|contact)$/i.test(path))) return false;
    if (/github\.com\/[^/]+\/[^/]+/.test(url)) return true;
    if (/\/(r|repo|repos|posts|p|item|projects|startup|startups|launches|product|products|articles|blog)\//i.test(path)) return true;
    if ((path.match(/\//g) || []).length >= 2) return true;
    return false;
  } catch { return false; }
}

function parseStarHistory(html) {
  const items = []; const seen = new Set();
  const re = /href="(\/blog\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && items.length < 10) {
    const slug = m[1];
    if (slug.replace(/\/+$/, '') === '/blog') continue;
    const text = clean(m[2].replace(/<[^>]+>/g, ' '));
    if (!text || text.length < 6 || text.length > 160) continue;
    if (/how to use/i.test(text)) continue;
    const key = slug.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const dm = text.match(/(.*?)([A-Z][a-z]{2}\s+\d{1,2},\s+202\d)$/);
    const title = dm ? clean(dm[1]) : text;
    const date = dm ? dm[2] : '';
    items.push({ title, url: 'https://www.star-history.com' + slug, meta: date || 'Blog Star History' });
  }
  return uniq(items);
}

function parseOpenTrend(html) {
  const items = []; const seen = new Set();
  const re = /href="(\/project\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && items.length < 10) {
    const slug = m[1];
    const text = clean(m[2].replace(/<[^>]+>/g, ' '));
    if (!text || text.length < 2 || text.length > 80) continue;
    if (/^(details|view|open|visit|github)$/i.test(text)) continue;
    const key = slug.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const after = html.slice(m.index, m.index + 600);
    const descM = after.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    let desc = descM ? clean(descM[1].replace(/<[^>]+>/g, ' ')) : '';
    if (desc.length > 110) desc = desc.slice(0, 107) + '...';
    items.push({ title: text, url: 'https://opentrend.org' + slug, meta: desc || 'opentrend.org' });
  }
  return uniq(items);
}

function parseGenericLinks(html, baseUrl) {
  const items = []; const seen = new Set();
  const re = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && items.length < 30) {
    const url = absUrl(m[1], baseUrl);
    const title = clean(m[2].replace(/<[^>]+>/g, ''));
    if (!url || !title || title.length < 4 || title.length > 120) continue;
    if (isBadTitle(title)) continue;
    if (!/^https?:\/\//i.test(url)) continue;
    if (!isContentUrl(url, baseUrl)) continue;
    const key = title.toLowerCase(); if (seen.has(key)) continue; seen.add(key);
    items.push({ title, url, meta: new URL(baseUrl).hostname.replace(/^www\./,'') });
  }
  return uniq(items).slice(0, 10);
}

function parseRepoRanker(html) {
  const items = [];
  const re = /href="https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)"/g;
  let m; const seen = new Set();
  while ((m = re.exec(html)) !== null && items.length < 10) {
    const full = m[1];
    if (seen.has(full.toLowerCase())) continue;
    seen.add(full.toLowerCase());
    // grab nearby text for context
    const around = clean(html.slice(Math.max(0,m.index-150), m.index+500).replace(/<[^>]+>/g,' '));
    const langM = around.match(/\b(TypeScript|JavaScript|Python|Rust|Go|Java|C\+\+|C#|PHP|Ruby|Swift|Kotlin|Dart|Shell|Vue|Elixir)\b/);
    const starM = around.match(/([0-9][0-9,\.]*)\s*stars?/i);
    const parts = [];
    if (langM) parts.push(langM[1]);
    if (starM) parts.push('? ' + starM[1]);
    items.push({ title: full.replace('/', ' / '), url: 'https://github.com/' + full, meta: parts.join(' ? ') || 'Trending di RepoRanker' });
  }
  return uniq(items);
}

function parseGitGem(html) {
  const items = [];
  const seen = new Set();
  const h2re = /<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi;
  let m;
  while ((m = h2re.exec(html)) !== null && items.length < 10) {
    const raw = clean(m[1].replace(/<[^>]+>/g, ' '));
    if (!raw || /^(popular|topics|git gem)$/i.test(raw)) continue;
    const parts = raw.split(/\s{2,}|\s[??-]\s/);
    const name = clean(parts[0]);
    const desc = clean(parts.slice(1).join(' '));
    if (!name || name.length < 2 || name.length > 80) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const after = html.slice(m.index, m.index + 1500);
    const link = after.match(/href="(https:\/\/(?:t\.me|github\.com)\/[^"]+)"/);
    const url = link ? link[1] : 'https://gitgem.dev/';
    const ghName = url.match(/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/);
    const title = ghName ? ghName[1].replace('/', ' / ') : name;
    const meta = desc ? (desc.length > 110 ? desc.slice(0, 107) + '...' : desc) : 'Proyek pilihan GitGem';
    items.push({ title, url, meta });
  }
  return uniq(items);
}

function parseBetaList(html) {
  const items = []; const seen = new Set();
  const re = /href="(\/startups\/[^"?#]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && items.length < 10) {
    const slug = m[1];
    if (/\/(testflight|beta)$/i.test(slug)) continue;
    const title = clean(m[2].replace(/<[^>]+>/g,' '));
    if (!title || isBadTitle(title) || title.length < 2 || title.length > 80) continue;
    const url = absUrl(slug, 'https://betalist.com');
    const key = title.toLowerCase(); if (seen.has(key)) continue; seen.add(key);
    // try to grab tagline nearby
    const around = clean(html.slice(m.index, m.index+400).replace(/<[^>]+>/g,' '));
    let tagline = around.replace(title,'').trim();
    tagline = tagline.split(/\s{2,}/).map(s=>s.trim()).find(s=>s.length>15 && s.length<120 && !/^join beta$/i.test(s)) || '';
    items.push({ title, url, meta: tagline || 'Startup early-stage di BetaList' });
  }
  return uniq(items);
}

function parseStartupBase(html) {
  const items = []; const seen = new Set();
  const re = /href="(\/products\/[^"?#]+)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null && items.length < 20) {
    const slug = m[1];
    const name = slug.split('/').pop().replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
    if (!name || isBadTitle(name)) continue;
    const key = name.toLowerCase(); if (seen.has(key)) continue; seen.add(key);
    items.push({ title: name, url: absUrl(slug,'https://startupbase.io'), meta: 'Produk di StartupBase' });
  }
  return uniq(items).slice(0,10);
}

async function fetchSource({ key, name, url, periods, parser }) {
  const source = { name, url: typeof url === 'string' ? url : url(periods ? periods[0] : undefined), items: [] };
  if (periods && periods.length) {
    source.periods = {};
    for (const p of periods) {
      const pUrl = typeof url === 'function' ? url(p) : url;
      try {
        const text = await fetchText(pUrl);
        const items = uniq(parser(text, pUrl, p));
        source.periods[p] = { url: pUrl, items };
        if (!source.items.length && items.length) { source.items = items; source.url = pUrl; source.period = p; }
        console.log(`[ok] ${key}/${p} ${items.length} items`);
      } catch (e) {
        source.periods[p] = { url: pUrl, items: [], error: String(e.message || e) };
        console.log(`[warn] ${key}/${p} ${e.message || e}`);
      }
    }
    // pick default period items
    const def = periods.includes('weekly') ? 'weekly' : (periods.includes('daily') ? 'daily' : periods[0]);
    if (source.periods[def]?.items?.length) { source.items = source.periods[def].items; source.url = source.periods[def].url; source.period = def; }
  } else {
    try {
      const text = await fetchText(source.url);
      source.items = uniq(parser(text, source.url));
      console.log(`[ok] ${key} ${source.items.length} items`);
    } catch (e) {
      source.error = String(e.message || e);
      console.log(`[warn] ${key} ${e.message || e}`);
    }
  }
  // don't keep empty period entries noisy
  if (source.periods) {
    for (const p of Object.keys(source.periods)) {
      if (!source.periods[p].items?.length) delete source.periods[p].error; // keep clean
    }
  }
  return source;
}

function parseRssItems(text) {
  const items = [];
  const itemRe = /<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi;
  let m;
  while ((m = itemRe.exec(text)) !== null && items.length < 10) {
    const block = m[0];
    const title = clean((block.match(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i)?.[1] || '').replace(/<[^>]+>/g, ''));
    const link = clean((block.match(/<link[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i)?.[1] || '').replace(/<[^>]+>/g, ''))
      || clean(block.match(/<link[^>]+href="([^"]+)"/i)?.[1] || '');
    const desc = clean((block.match(/<(?:description|summary|content:encoded)[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/(?:description|summary|content:encoded)>/i)?.[1] || '').replace(/<[^>]+>/g, ''));
    if (!title || !/^https?:\/\//i.test(link)) continue;
    items.push({ title, url: link, meta: desc.slice(0, 100) });
  }
  return uniq(items);
}

const SOURCES = [
  { key: 'github', name: 'GitHub Trending', periods: ['daily','weekly','monthly'], url: (p) => `https://github.com/trending?since=${p}`, parser: parseGithubTrending },
  { key: 'upstar', name: 'Upstar', periods: ['daily','weekly','monthly'], url: (p) => p === 'weekly' ? 'https://upstar.dev/' : `https://upstar.dev/?period=${p}`, parser: parseUpstar },
  { key: 'trendshift', name: 'Trendshift', periods: ['daily','weekly','monthly'], url: (p) => `https://trendshift.io/${p === 'daily' ? '' : p}`, parser: parseTrendshift },
  { key: 'opentrend', name: 'OpenTrend', url: 'https://opentrend.org/ranking', parser: (t) => parseOpenTrend(t) },
  { key: 'reporanker', name: 'RepoRanker', url: 'https://reporanker.com/leaderboard', parser: (t) => parseRepoRanker(t) },
  { key: 'gitgem', name: 'GitGem', url: 'https://gitgem.dev/', parser: (t) => parseGitGem(t) },
  { key: 'starhistory', name: 'Star History', url: 'https://www.star-history.com/blog', parser: (t,u) => parseGenericLinks(t,u) },
  { key: 'hellogithub', name: 'HelloGitHub', url: 'https://hellogithub.com/rss', parser: (t) => parseRssItems(t) },
  { key: 'startupbase', name: 'StartupBase', url: 'https://startupbase.io/', parser: (t) => parseStartupBase(t) },
  { key: 'saascity', name: 'SaaSCity', url: 'https://saascity.io/', parser: (t,u) => parseGenericLinks(t,u) },
  { key: 'betalist', name: 'BetaList', url: 'https://betalist.com/', parser: (t) => parseBetaList(t) },
];

async function main() {
  const now = new Date();
  const out = {
    updatedAt: now.toISOString(),
    snapshotDate: now.toISOString().slice(0, 10),
    sources: {}
  };

  // Fetch in small batches to be polite.
  for (const src of SOURCES) {
    try {
      out.sources[src.key] = await fetchSource(src);
    } catch (e) {
      out.sources[src.key] = { name: src.name, url: typeof src.url === 'string' ? src.url : '', items: [], error: String(e.message || e) };
      console.log(`[err] ${src.key} ${e.message || e}`);
    }
  }

  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, JSON.stringify(out, null, 2) + '\n', 'utf8');

  const total = Object.values(out.sources).reduce((n, s) => n + (s.items?.length || 0), 0);
  console.log(`Wrote ${OUT} (${total} default items across ${Object.keys(out.sources).length} sources)`);
}

main().catch((e) => { console.error(e); process.exit(1); });

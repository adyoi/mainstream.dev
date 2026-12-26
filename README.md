# Mainstream Dev

One-page static site (HTML + CSS + Vanilla JS) untuk kurasi ekosistem bahasa pemrograman populer.

## Isi
- **25 bahasa** populer + **36 kategori** ekosistem (runtime, toolchain, package manager, package registry, build tool, web/desktop/mobile framework, ORM, database, object storage, search engine, messaging/queue, email/notifications, jobs/scheduling, testing, linter/formatter, CI/CD, observability, analytics/BI, security/appsec, auth/identity, feature flags/config, AI agent, data/ML, hosting/deploy, IaC/DevOps, gateway/proxy, API/protocol, realtime/collaboration, state management, CMS/headless, docs/API docs, game/graphics, template/dashboard)
- Pencarian/filter (scope, sort, reset), tampilan grid/tabel, export JSON
- Sinyal tren komunitas (14 sumber: CORS-native langsung + best-effort fetch/proxy + fallback snapshot bertanggal + preview progresif): GitHub Trending, GitHub API, Hacker News, Trendshift, OpenTrend, RepoRanker, GitGem, Star History, HelloGitHub, LibHunt, StartupBase, SaaSCity, BetaList, Product Hunt
- Tema dark/light (toggle)

## Struktur
```text
.
├─ index.html
├─ assets/
│  ├─ css/
│  │  └─ styles.css
│  └─ js/
│     ├─ data.js
│     └─ app.js
├─ scripts/
│  └─ validate.js
├─ .github/
│  └─ workflows/
│     ├─ ci.yml
│     └─ deploy.yml
└─ README.md
```

## Menjalankan lokal
Karena project ini static, cukup buka `index.html` langsung, atau jalankan static server:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Validasi
```bash
node --check assets/js/data.js
node --check assets/js/app.js
node --check scripts/validate.js
node scripts/validate.js
```

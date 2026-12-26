# Mainstream Dev

One-page static site (HTML + CSS + Vanilla JS) untuk kurasi ekosistem bahasa pemrograman populer.

## Isi
- **25 bahasa** populer + **36 kategori** ekosistem (runtime, toolchain, package manager, package registry, build tool, web/desktop/mobile framework, ORM, database, object storage, search engine, messaging/queue, email/notifications, jobs/scheduling, testing, linter/formatter, CI/CD, observability, analytics/BI, security/appsec, auth/identity, feature flags/config, AI agent, data/ML, hosting/deploy, IaC/DevOps, gateway/proxy, API/protocol, realtime/collaboration, state management, CMS/headless, docs/API docs, game/graphics, template/dashboard)
- Pencarian/filter (scope, sort, reset), tampilan grid/tabel, export JSON
- Sinyal tren komunitas (11 sumber, best-effort live fetch + proxy CORS + snapshot otomatis via GitHub Actions + fallback lokal bertanggal): GitHub Trending, Upstar, Trendshift, OpenTrend, RepoRanker, GitGem, Star History, HelloGitHub, StartupBase, SaaSCity, BetaList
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

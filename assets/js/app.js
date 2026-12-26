/**
 * Mainstream.dev - One-page ecosystem index
 * Handles: category listing, filtering, live clock, and trend fetching.
 */

(() => {
  'use strict';

  // --------------------------------------------------
  // DATA (from data.js)
  // --------------------------------------------------
  const DATA = window.MAINSTREAM_DATA || {};
  const LANGUAGES = Array.isArray(DATA.LANGUAGES) ? DATA.LANGUAGES : [];
  const CATEGORY_META = DATA.CATEGORY_META || {};
  const CATEGORY_DETAILS = {
    languages: 'Kategori ini menampilkan bahasa pemrograman yang umum dipakai di industri maupun komunitas. Bahasa pemrograman adalah fondasi utama untuk menulis logika aplikasi, dari scripting sederhana sampai sistem berskala besar. Di setiap kartu kamu bisa melihat ekosistem pendukungnya (runtime, package manager, build tool, framework, database, sampai template dashboard) supaya lebih mudah membandingkan kekuatan tiap bahasa, kesiapan tooling, dan kecocokannya dengan kebutuhan proyek.',
    runtimes: 'Runtime adalah lingkungan eksekusi yang menjalankan kode program, bisa berupa interpreter, virtual machine (VM), native runtime, atau engine khusus platform. Runtime menentukan bagaimana kode dijalankan, bagaimana memori dikelola, bagaimana performa aplikasi, serta di mana aplikasi bisa dideploy (server, browser, mobile, embedded, hingga edge). Memahami runtime penting saat memilih stack karena dampaknya langsung ke startup time, throughput, kompatibilitas library, dan model deployment.',
    toolchain: 'Toolchain adalah rangkaian alat utama dalam proses pengembangan software, mulai dari compiler/interpreter, SDK, language server, formatter, linter, debugger, sampai utilitas build dan release. Toolchain yang baik membuat workflow developer lebih cepat, konsisten, dan minim error. Di praktik nyata, toolchain juga mencakup alat versi (version manager), generator kode, profiler, dan integrasi ke CI/CD agar kualitas kode terjaga dari lokal sampai production.',
    packageManagers: 'Package manager adalah alat untuk mengelola dependensi proyek seperti library, framework, dan plugin. Fungsinya mencakup instalasi paket, penguncian versi (lockfile), update dependency, resolusi konflik, serta memastikan environment antar developer tetap konsisten. Package manager sangat penting untuk reproducible build, keamanan supply chain (audit dependency), dan efisiensi kolaborasi tim karena semua kebutuhan proyek terdokumentasi dan bisa dipasang ulang dengan mudah.',
    packageRegistry: 'Package registry adalah tempat menyimpan dan mendistribusikan paket software (library, module, container image, artifact, dll). Developer mempublikasikan paket ke registry agar bisa dipakai ulang oleh tim lain atau komunitas. Registry juga berperan dalam versioning, akses kontrol, metadata paket, dan integrasi dengan CI/CD. Dengan registry yang tepat, proses rilis dependency jadi lebih terstandar, aman, dan mudah ditelusuri.',
    buildTools: 'Build tool mengotomasi proses mengubah source code menjadi artifact yang siap dijalankan atau didistribusikan, misalnya hasil compile, bundle, package, atau binary. Selain build, tool ini sering menangani task lain seperti test, code generation, minify, dan optimasi aset. Build tool penting untuk menjaga proses rilis yang konsisten, mempercepat feedback saat development, serta mengurangi error manual pada proyek kecil maupun monorepo besar.',
    webFrameworks: 'Web framework adalah kerangka kerja untuk membangun aplikasi web dan API dengan struktur yang lebih rapi dan cepat. Biasanya sudah menyediakan routing, middleware, template/view layer, validasi, session/auth integration, hingga koneksi ke database. Framework membantu developer fokus ke fitur bisnis tanpa menulis semua fondasi dari nol. Pemilihan web framework memengaruhi kecepatan development, skalabilitas aplikasi, kemudahan testing, dan maintainability jangka panjang.',
    desktopFrameworks: 'Desktop framework dipakai untuk membuat aplikasi desktop yang berjalan di Windows, macOS, atau Linux, baik native maupun cross-platform. Framework ini menyediakan komponen UI, manajemen window, event handling, akses file system/OS API, dan kadang packaging installer. Cocok untuk aplikasi internal perusahaan, tool developer, dashboard lokal, hingga software produktivitas. Memilih framework desktop yang tepat membantu menyeimbangkan performa, ukuran aplikasi, dan pengalaman pengguna.',
    mobileFrameworks: 'Mobile framework membantu pengembangan aplikasi Android/iOS dengan pendekatan native, hybrid, atau cross-platform. Di dalamnya biasanya ada sistem UI, navigasi, state handling, akses fitur perangkat (kamera, GPS, notifikasi), serta tooling build/release ke app store. Framework mobile mempercepat delivery karena satu codebase bisa dipakai lintas platform (tergantung pendekatan). Pilihan framework berdampak pada performa, UX, dan biaya maintenance aplikasi.',
    orms: 'ORM (Object-Relational Mapper) atau data mapper adalah library yang menjembatani kode aplikasi dengan database, terutama database relasional. Dengan ORM, developer bisa bekerja lewat model/object tanpa selalu menulis SQL mentah untuk operasi umum (CRUD), sekaligus tetap bisa memakai query lanjutan saat dibutuhkan. ORM juga sering membantu migration, relasi antar tabel, validasi data, dan konsistensi akses data. Namun, pemakaiannya tetap perlu dipahami agar performa query tetap optimal.',
    databases: 'Database adalah sistem untuk menyimpan, mengelola, dan mengambil data secara terstruktur maupun fleksibel. Jenisnya beragam: relasional (SQL), NoSQL (document/key-value/graph), in-memory, embedded, time-series, sampai vector database. Database menjadi komponen kritis karena memengaruhi integritas data, kecepatan query, skalabilitas, strategi backup, dan biaya operasional. Pemilihan database sebaiknya mengikuti pola akses data, kebutuhan konsistensi, dan skala aplikasi.',
    objectStorage: 'Object storage adalah sistem penyimpanan berbasis object untuk file/blob seperti gambar, video, dokumen, backup, log archive, atau artifact build. Berbeda dari filesystem hirarkis tradisional, object storage diakses lewat API (umumnya kompatibel S3) dan dirancang untuk skala besar dengan durability tinggi. Layanan ini cocok untuk aplikasi modern yang butuh penyimpanan murah, elastis, dan mudah diintegrasikan dengan CDN, data pipeline, maupun sistem backup.',
    searchEngine: 'Search engine (untuk aplikasi) adalah sistem indexing dan pencarian yang dioptimalkan untuk menemukan data dengan cepat dan relevan. Fitur umumnya meliputi full-text search, ranking relevance, filter/facet, typo tolerance, autocomplete, hingga vector/hybrid search untuk kebutuhan AI. Komponen ini penting saat fitur pencarian database biasa tidak cukup, terutama untuk katalog produk, dokumen, log, atau knowledge base berskala besar.',
    messaging: 'Messaging/queue adalah teknologi untuk komunikasi asynchronous antar komponen atau service melalui pesan/event. Pola umum yang dipakai meliputi job queue, publish-subscribe, dan event streaming. Dengan messaging, sistem bisa lebih tahan beban (buffering), lebih longgar keterkaitannya (decoupled), dan lebih reliabel saat ada proses berat di background. Ini sangat berguna pada arsitektur microservices, pemrosesan notifikasi, dan pipeline data real-time/batch.',
    notifications: 'Kategori notifikasi mencakup tool/service untuk mengirim pesan ke pengguna atau tim melalui berbagai channel seperti email, SMS, push notification, chat app, dan webhook. Sistem notifikasi dipakai untuk OTP, transaksi, reminder, alert insiden, campaign, hingga update status proses. Implementasi yang baik biasanya memperhatikan template, retry, delivery tracking, preferensi user, dan observability agar pesan penting benar-benar sampai.',
    jobsScheduling: 'Jobs/scheduling adalah mekanisme untuk menjalankan tugas secara terjadwal (cron) atau di background (worker/queue). Contoh penggunaannya: kirim email berkala, sinkronisasi data, generate laporan, cleanup file, atau proses pembayaran async. Sistem ini penting agar tugas berat tidak menghambat request utama aplikasi. Fitur yang umum dicari meliputi retry, delay, priority, concurrency control, monitoring, dan idempotency untuk mencegah eksekusi ganda.',
    testing: 'Testing tool digunakan untuk memastikan kode bekerja sesuai harapan dan mencegah regresi saat perubahan dilakukan. Jenis testing meliputi unit test, integration test, end-to-end (E2E), contract/API test, sampai property-based testing. Di ekosistem modern, testing juga mencakup mocking, snapshot, coverage, dan test runner yang terintegrasi dengan CI. Investasi testing yang baik meningkatkan kepercayaan rilis dan mempercepat debugging.',
    linters: 'Linter dan formatter adalah alat untuk menjaga kualitas serta konsistensi kode. Linter mendeteksi potensi bug, bad practice, code smell, atau pelanggaran aturan style, sedangkan formatter merapikan format kode secara otomatis. Keduanya biasanya dipasang di editor, pre-commit hook, dan CI pipeline. Hasilnya: codebase lebih mudah dibaca, review lebih cepat, dan standar tim lebih konsisten meskipun dikerjakan banyak orang.',
    cicd: 'CI/CD (Continuous Integration / Continuous Delivery/Deployment) adalah praktik dan tooling untuk mengotomasi proses build, test, scan, hingga deploy aplikasi. CI memastikan setiap perubahan kode tervalidasi otomatis, sedangkan CD mempercepat distribusi ke staging/production dengan proses yang repeatable. Pipeline CI/CD mengurangi human error, memperpendek siklus rilis, dan meningkatkan visibilitas kualitas melalui status check, artifact, serta audit trail deployment.',
    observability: 'Observability adalah kemampuan memahami kondisi internal sistem dari data yang dipancarkan aplikasi/infrastruktur, terutama lewat logs, metrics, traces, dan profiling. Tujuannya bukan hanya monitoring, tapi juga memudahkan investigasi akar masalah saat incident. Observability penting untuk menjaga reliability, performa, dan SLO/SLA. Dengan tooling yang tepat, tim bisa mendeteksi anomali lebih cepat, menelusuri bottleneck, dan mengambil keputusan berbasis data operasional.',
    analyticsBI: 'Analytics/BI (Business Intelligence) adalah kategori tool untuk mengumpulkan, mengolah, menganalisis, dan memvisualisasikan data agar bisa dipakai untuk pengambilan keputusan. Contoh penggunaannya meliputi dashboard KPI, laporan penjualan, analitik produk, cohort analysis, dan monitoring performa bisnis. Stack BI biasanya mencakup data ingestion, warehouse/lakehouse, query/modeling, lalu visualisasi. Kategori ini penting untuk mengubah data mentah menjadi insight yang bisa ditindaklanjuti.',
    securityAppSec: 'Security/AppSec (Application Security) berfokus pada pencegahan, deteksi, dan perbaikan kerentanan pada aplikasi sepanjang software lifecycle. Tool di kategori ini mencakup SAST, DAST, SCA/dependency scanning, secret scanning, container security, hingga policy enforcement. Tujuannya mengurangi risiko kebocoran data, exploit, dan gangguan layanan. Praktik AppSec yang baik menggabungkan otomasi di CI/CD, secure coding, serta monitoring keamanan di production.',
    authIdentity: 'Auth/Identity mencakup solusi autentikasi (memastikan siapa pengguna) dan otorisasi (menentukan hak akses). Contohnya login passwordless, SSO, OAuth 2.0/OIDC, SAML, MFA, RBAC/ABAC, manajemen session/token, dan user directory. Komponen ini krusial karena menyentuh keamanan, compliance, dan user experience. Implementasi identity yang matang memudahkan integrasi antar aplikasi sekaligus menjaga kontrol akses tetap aman dan terpusat.',
    featureFlags: 'Feature flags/config management adalah teknik mengendalikan perilaku aplikasi lewat konfigurasi dinamis tanpa harus redeploy penuh. Dengan feature flag, tim bisa melakukan gradual rollout, canary release, A/B testing, kill switch saat incident, atau mengaktifkan fitur untuk segmen user tertentu. Pendekatan ini mengurangi risiko rilis dan mempercepat eksperimen produk. Biasanya dipadukan dengan observability agar dampak perubahan fitur bisa dipantau secara real-time.',
    aiAgents: 'AI Agent/Framework adalah tool untuk membangun aplikasi yang memakai LLM atau model AI sebagai komponen yang bisa berpikir, memanggil tool, dan menjalankan alur tugas. Framework ini biasanya menyediakan orchestration, prompt/tool calling, memory, RAG (retrieval-augmented generation), evaluasi, dan integrasi ke API/model provider. Kategori ini relevan untuk chatbot cerdas, copilots, otomasi workflow, dan sistem agentic yang perlu konteks bisnis serta kontrol eksekusi yang aman.',
    dataML: 'Data/ML mencakup library, framework, dan platform untuk mengolah data serta membangun model machine learning dari tahap eksperimen sampai produksi. Di dalamnya ada tools untuk ETL/data processing, feature engineering, training, evaluasi, inference, hingga MLOps. Kategori ini penting untuk use case seperti rekomendasi, prediksi, klasifikasi, NLP, computer vision, dan analitik lanjutan. Pemilihan stack Data/ML memengaruhi kecepatan eksperimen, performa model, dan kemudahan deployment.',
    hostingDeploy: 'Hosting/Deploy adalah platform untuk menjalankan aplikasi agar bisa diakses user, mulai dari shared hosting/PaaS, container platform, serverless, sampai edge runtime. Layanan ini biasanya menangani provisioning, scaling, networking, HTTPS, logging dasar, dan integrasi deployment dari Git/CI. Pemilihan platform hosting memengaruhi kecepatan rilis, biaya, kemudahan operasi, serta kemampuan menangani lonjakan trafik.',
    iacDevops: 'IaC/DevOps (Infrastructure as Code) adalah pendekatan mengelola infrastruktur dan konfigurasi sistem melalui kode atau deklarasi file, bukan setup manual satu per satu. Contohnya provisioning cloud resource, konfigurasi server, orchestration Kubernetes, dan policy automation. Manfaat utamanya adalah reproducibility, auditability, konsistensi environment (dev/staging/prod), serta kolaborasi tim yang lebih aman. IaC juga jadi fondasi penting untuk scaling dan disaster recovery.',
    gatewayInterfaces: 'Gateway/Proxy/Interface mencakup komponen yang menerima, meneruskan, atau menjembatani traffic antara client dan aplikasi. Contohnya reverse proxy, load balancer, API gateway, serta interface aplikasi seperti CGI, FastCGI, WSGI, dan ASGI. Komponen ini berperan pada routing, TLS termination, caching, rate limiting, auth enforcement, observability, hingga koneksi antara web server dan runtime bahasa. Desain gateway yang tepat sangat berpengaruh pada performa dan keamanan sistem.',
    apiProtocols: 'API/Protocol adalah standar dan mekanisme komunikasi antar aplikasi/service. Contohnya REST, GraphQL, gRPC, WebSocket, SOAP, webhooks, event protocol, sampai protokol AI seperti MCP. Setiap protokol punya trade-off pada latency, payload, streaming, compatibility, dan kemudahan integrasi. Memilih protokol yang tepat membantu kontrak API lebih jelas, interoperabilitas lebih baik, dan arsitektur sistem lebih mudah berkembang.',
    realtimeCollab: 'Realtime/Collaboration adalah teknologi untuk sinkronisasi data dan interaksi pengguna secara langsung (low-latency). Contoh use case-nya chat, notifikasi live, dashboard real-time, multiplayer presence, cursor sharing, dan collaborative editing dokumen. Biasanya melibatkan WebSocket/SSE, pub-sub, CRDT/OT, atau managed realtime platform. Kategori ini penting saat pengalaman pengguna bergantung pada update instan dan konsistensi data antar banyak klien.',
    stateManagement: 'State management adalah cara mengelola data/status aplikasi agar perubahan UI dan logika bisnis tetap konsisten, terprediksi, dan mudah di-debug. State bisa berupa local state, global store, server cache, form state, atau state machine untuk alur kompleks. Tool di kategori ini membantu mengurangi bug sinkronisasi data, mempermudah scaling fitur, dan menjaga arsitektur frontend/backend tetap rapi saat aplikasi bertambah besar.',
    cms: 'CMS (Content Management System), termasuk headless CMS, adalah sistem untuk membuat, mengelola, dan mempublikasikan konten seperti artikel, landing page, media, dan struktur data konten. CMS tradisional biasanya menyatukan admin + tampilan, sedangkan headless CMS menyediakan konten lewat API agar bisa dipakai di web, mobile, atau channel lain. Kategori ini penting untuk tim konten/marketing agar bisa update konten cepat tanpa bergantung penuh pada deploy kode.',
    docsTools: 'Docs/API Docs tools adalah alat untuk membuat dokumentasi teknis yang rapi, mudah dicari, dan mudah dipelihara. Cakupannya bisa berupa documentation site generator, API reference dari OpenAPI/annotation, knowledge base internal, sampai sistem versioned docs. Dokumentasi yang baik mempercepat onboarding developer, mengurangi beban support, dan membuat integrasi API lebih aman karena ekspektasi perilaku sistem tertulis jelas.',
    gameGraphics: 'Game/Graphics mencakup engine, library rendering, physics, audio, dan tooling untuk membangun game maupun aplikasi grafis 2D/3D real-time. Kategori ini berkaitan dengan game loop, rendering pipeline, asset pipeline, animasi, simulasi fisika, dan optimasi performa (FPS/latency/memory). Selain game, teknologi ini juga dipakai untuk simulasi, visualisasi interaktif, AR/VR, dan aplikasi kreatif.',
    dashboards: 'Template Dashboard/Admin Panel adalah kumpulan UI template siap pakai untuk membangun backoffice, admin panel, analytics dashboard, atau internal tools. Biasanya sudah menyediakan layout, komponen tabel/form/chart, autentikasi dasar, dan pola navigasi. Menggunakan template dashboard bisa mempercepat MVP dan development internal product secara signifikan, sambil tetap memberi ruang kustomisasi desain serta integrasi ke API/backend yang dipakai.'
  };
  const FALLBACK_TRENDS = DATA.FALLBACK_TRENDS || {};
  const FALLBACK_SNAPSHOT_DATE = DATA.FALLBACK_SNAPSHOT_DATE || '';

  // --------------------------------------------------
  // STATE
  // --------------------------------------------------
  const STORAGE_KEY = 'mainstream.dev.prefs.v1';
  let activeCategory = 'languages';
  let searchQuery = '';
  let viewMode = 'grid';
  let globalSearch = false;
  let searchScope = 'current'; // current | all | names
  let sortMode = 'default';
  let officialOnly = false;
  let themeMode = 'dark';

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const prefs = JSON.parse(raw);
      if (prefs && typeof prefs === 'object') {
        if (typeof prefs.activeCategory === 'string' && CATEGORY_META[prefs.activeCategory]) {
          activeCategory = prefs.activeCategory;
        }
        if (typeof prefs.viewMode === 'string' && (prefs.viewMode === 'grid' || prefs.viewMode === 'table')) {
          viewMode = prefs.viewMode;
        }
        if (typeof prefs.githubPeriod === 'string' && ['daily', 'weekly', 'monthly'].includes(prefs.githubPeriod)) {
          githubPeriod = prefs.githubPeriod;
        }
        if (typeof prefs.trendshiftPeriod === 'string' && ['daily', 'weekly', 'monthly', 'yearly'].includes(prefs.trendshiftPeriod)) {
          trendshiftPeriod = prefs.trendshiftPeriod;
        }
        if (typeof prefs.producthuntPeriod === 'string' && ['daily','weekly','monthly'].includes(prefs.producthuntPeriod)) {
          producthuntPeriod = prefs.producthuntPeriod;
        }
        if (typeof prefs.activeFeed === 'string' && FEEDS[prefs.activeFeed]) {
          activeFeed = prefs.activeFeed;
        }
        if (typeof prefs.searchQuery === 'string') {
          searchQuery = prefs.searchQuery;
        }
        if (typeof prefs.globalSearch === 'boolean') {
          globalSearch = prefs.globalSearch;
        }
        if (typeof prefs.searchScope === 'string' && ['current','all','names'].includes(prefs.searchScope)) {
          searchScope = prefs.searchScope;
        }
        if (typeof prefs.sortMode === 'string') {
          sortMode = prefs.sortMode;
        }
        if (typeof prefs.officialOnly === 'boolean') {
          officialOnly = prefs.officialOnly;
        }
        if (typeof prefs.themeMode === 'string' && (prefs.themeMode === 'dark' || prefs.themeMode === 'light')) {
          themeMode = prefs.themeMode;
        }
      }
    } catch (_) {
      // ignore storage errors
    }
  }

  function savePrefs() {
    try {
      const prefs = { activeCategory, viewMode, githubPeriod, trendshiftPeriod, producthuntPeriod, activeFeed, searchQuery, globalSearch, searchScope, sortMode, officialOnly, themeMode };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {
      // ignore storage errors
    }
  }

  // --------------------------------------------------
  // DOM
  // --------------------------------------------------
  const tabsContainer = document.getElementById('categoryTabs');
  const cardsGrid = document.getElementById('cardsGrid');
  const tableWrap = document.getElementById('tableWrap');
  const tableBody = document.getElementById('tableBody');
  const summaryLabel = document.getElementById('summaryLabel');
  const summaryCount = document.getElementById('summaryCount');
  const categoryDesc = document.getElementById('categoryDesc');
  const searchInput = document.getElementById('searchInput');
  const globalSearchToggle = document.getElementById('globalSearchToggle');
  const searchScopeSelect = document.getElementById('searchScopeSelect');
  const sortSelect = document.getElementById('sortSelect');
  const officialOnlyToggle = document.getElementById('officialOnlyToggle');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const emptyState = document.getElementById('emptyState');
  const refreshBtn = document.getElementById('refreshTrendsBtn');
  const viewGridBtn = document.getElementById('viewGridBtn');
  const viewTableBtn = document.getElementById('viewTableBtn');
  const exportBtn = document.getElementById('exportBtn');

  // --------------------------------------------------
  // UTIL
  // --------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const TOOL_URLS = {
  "npm": "https://www.npmjs.com/",
  "pnpm": "https://pnpm.io/",
  "Yarn": "https://yarnpkg.com/",
  "Bun": "https://bun.sh/",
  "Deno": "https://deno.com/",
  "Node.js": "https://nodejs.org/",
  "React": "https://react.dev/",
  "Next.js": "https://nextjs.org/",
  "Vue.js": "https://vuejs.org/",
  "Nuxt": "https://nuxt.com/",
  "Express": "https://expressjs.com/",
  "Angular": "https://angular.dev/",
  "SvelteKit": "https://svelte.dev/docs/kit/introduction",
  "Astro": "https://astro.build/",
  "Remix": "https://remix.run/",
  "Fastify": "https://fastify.dev/",
  "Vite": "https://vite.dev/",
  "Webpack": "https://webpack.js.org/",
  "esbuild": "https://esbuild.github.io/",
  "Rollup": "https://rollupjs.org/",
  "Turbopack": "https://turbo.build/pack",
  "Parcel": "https://parceljs.org/",
  "SWC": "https://swc.rs/",
  "Rspack": "https://rspack.dev/",
  "TypeScript": "https://www.typescriptlang.org/",
  "Go": "https://go.dev/",
  "Rust": "https://www.rust-lang.org/",
  "Python": "https://www.python.org/",
  "PostgreSQL": "https://www.postgresql.org/",
  "MongoDB": "https://www.mongodb.com/",
  "MySQL": "https://www.mysql.com/",
  "Redis": "https://redis.io/",
  "SQLite": "https://www.sqlite.org/",
  "Docker": "https://www.docker.com/",
  "Kubernetes": "https://kubernetes.io/",
  "GitHub Actions": "https://github.com/features/actions",
  "GitLab CI/CD": "https://docs.gitlab.com/ee/ci/",
  "Jenkins": "https://www.jenkins.io/",
  "Tailwind CSS": "https://tailwindcss.com/",
  "Prisma": "https://www.prisma.io/",
  "Drizzle ORM": "https://orm.drizzle.team/",
  "LangChain": "https://www.langchain.com/",
  "LangGraph": "https://www.langchain.com/langgraph",
  "Django": "https://www.djangoproject.com/",
  "FastAPI": "https://fastapi.tiangolo.com/",
  "Flask": "https://flask.palletsprojects.com/",
  "Laravel": "https://laravel.com/",
  "Spring Boot": "https://spring.io/projects/spring-boot",
  ".NET (CoreCLR)": "https://dotnet.microsoft.com/",
  "Electron": "https://www.electronjs.org/",
  "Tauri": "https://tauri.app/",
  "Flutter": "https://flutter.dev/",
  "React Native": "https://reactnative.dev/",
  "Volta (toolchain)": "https://volta.sh/",
  "pip": "https://pip.pypa.io/",
  "conda": "https://docs.conda.io/",
  "Poetry": "https://python-poetry.org/",
  "uv": "https://docs.astral.sh/uv/",
  "Pipenv": "https://pipenv.pypa.io/",
  "Hatch": "https://hatch.pypa.io/",
  "PDM": "https://pdm-project.org/",
  "Mamba": "https://mamba.readthedocs.io/",
  "Rye": "https://rye.astral.sh/",
  "pixi": "https://pixi.sh/",
  "Maven": "https://maven.apache.org/",
  "Gradle": "https://gradle.org/",
  "Ant + Ivy": "https://ant.apache.org/",
  "Bazel": "https://bazel.build/",
  "sbt (JVM)": "https://www.scala-sbt.org/",
  "Coursier": "https://get-coursier.io/",
  "Leiningen (JVM)": "https://leiningen.org/",
  "Grape": "https://www.ruby-grape.org/",
  "JBang": "https://www.jbang.dev/",
  "SDKMAN! (tooling)": "https://sdkman.io/",
  "NuGet": "https://www.nuget.org/",
  "Paket": "https://fsprojects.github.io/Paket/",
  "dotnet tool": "https://learn.microsoft.com/dotnet/core/tools/global-tools",
  "Chocolatey (dev tooling)": "https://chocolatey.org/",
  "Winget (tooling)": "https://learn.microsoft.com/windows/package-manager/winget/",
  "MyGet": "https://www.myget.org/",
  "Azure Artifacts": "https://azure.microsoft.com/products/devops/artifacts",
  "BaGet (self-hosted)": "https://loic-sharma.github.io/BaGet/",
  "vcpkg (interop)": "https://vcpkg.io/",
  "MSBuild": "https://learn.microsoft.com/visualstudio/msbuild/msbuild",
  "JSR": "https://jsr.io/",
  "Nx": "https://nx.dev/",
  "Turborepo (monorepo)": "https://turbo.build/repo",
  "Lerna": "https://lerna.js.org/",
  "Rush": "https://rushjs.io/",
  "Verdaccio (registry)": "https://verdaccio.org/",
  "Go Modules": "https://go.dev/ref/mod",
  "go get": "https://pkg.go.dev/cmd/go",
  "Go Workspaces": "https://go.dev/ref/mod#workspaces",
  "Athens (proxy)": "https://gomods.io/",
  "Goproxy": "https://proxy.golang.org/",
  "Cargo": "https://doc.rust-lang.org/cargo/",
  "crates.io": "https://crates.io/",
  "rustup (toolchain)": "https://rustup.rs/",
  "cargo-binstall": "https://github.com/cargo-bins/cargo-binstall",
  "cargo-edit": "https://github.com/killercup/cargo-edit",
  "Composer": "https://getcomposer.org/",
  "PEAR": "https://pear.php.net/",
  "PECL": "https://pecl.php.net/",
  "Packagist (registry)": "https://packagist.org/",
  "RubyGems (gem)": "https://rubygems.org/",
  "Bundler": "https://bundler.io/",
  "RubyGems.org": "https://rubygems.org/",
  "Hex": "https://hex.pm/",
  "Mix": "https://hexdocs.pm/mix/Mix.html",
  "Rebar3 (interop)": "https://rebar3.org/",
  "pub.dev": "https://pub.dev/",
  "dart pub": "https://dart.dev/tools/pub/cmd",
  "flutter pub": "https://docs.flutter.dev/packages-and-plugins/using-packages",
  "Swift Package Manager": "https://www.swift.org/package-manager/",
  "CocoaPods": "https://cocoapods.org/",
  "Carthage": "https://github.com/Carthage/Carthage",
  "Cabal": "https://www.haskell.org/cabal/",
  "Stack": "https://docs.haskellstack.org/",
  "Hackage": "https://hackage.haskell.org/",
  "GHCup (tooling)": "https://www.haskell.org/ghcup/",
  "CPAN": "https://www.cpan.org/",
  "cpanm": "https://metacpan.org/dist/App-cpanminus/view/bin/cpanm",
  "LuaRocks": "https://luarocks.org/",
  "Conan": "https://conan.io/",
  "vcpkg": "https://vcpkg.io/",
  "CMake": "https://cmake.org/",
  "Make": "https://www.gnu.org/software/make/",
  "Ninja": "https://ninja-build.org/",
  "Meson": "https://mesonbuild.com/",
  "sbt": "https://www.scala-sbt.org/",
  "Mill": "https://mill-build.org/",
  "Leiningen": "https://leiningen.org/",
  "Clojure CLI (deps.edn)": "https://clojure.org/guides/deps_and_cli",
  "Gradle (Kotlin DSL)": "https://docs.gradle.org/current/userguide/kotlin_dsl.html",
  "Google V8": "https://v8.dev/",
  "SpiderMonkey": "https://spidermonkey.dev/",
  "JavaScriptCore": "https://developer.apple.com/documentation/javascriptcore",
  "Hermes": "https://hermesengine.dev/",
  "QuickJS": "https://bellard.org/quickjs/",
  "GraalJS": "https://www.graalvm.org/javascript/",
  "Cloudflare Workers": "https://workers.cloudflare.com/",
  "CPython": "https://www.python.org/",
  "PyPy": "https://pypy.org/",
  "MicroPython": "https://micropython.org/",
  "Jython": "https://www.jython.org/",
  "IronPython": "https://ironpython.net/",
  "GraalPy": "https://www.graalvm.org/python/",
  "Pyodide": "https://pyodide.org/",
  "OpenJDK (HotSpot)": "https://openjdk.org/",
  "GraalVM": "https://www.graalvm.org/",
  "Eclipse Temurin": "https://adoptium.net/temurin/",
  "Amazon Corretto": "https://aws.amazon.com/corretto/",
  "Azul Zulu": "https://www.azul.com/downloads/",
  "Oracle JDK": "https://www.oracle.com/java/",
  "Android ART": "https://source.android.com/docs/core/runtime",
  ".NET CLR": "https://learn.microsoft.com/dotnet/standard/clr",
  "Mono": "https://www.mono-project.com/",
  "Native AOT": "https://learn.microsoft.com/dotnet/core/deploying/native-aot/",
  "Go Runtime (gc)": "https://go.dev/",
  "TinyGo": "https://tinygo.org/",
  "Tokio": "https://tokio.rs/",
  "async-std": "https://async.rs/",
  "Wasmer": "https://wasmer.io/",
  "PHP-FPM": "https://www.php.net/manual/en/install.fpm.php",
  "Zend Engine (PHP-FPM)": "https://www.php.net/",
  "FrankenPHP": "https://frankenphp.dev/",
  "RoadRunner": "https://roadrunner.dev/",
  "Swoole": "https://github.com/swoole/swoole-src",
  "OpenSwoole": "https://openswoole.com/",
  "CRuby (MRI/YARV)": "https://www.ruby-lang.org/",
  "JRuby": "https://www.jruby.org/",
  "TruffleRuby": "https://www.graalvm.org/ruby/",
  "JVM (OpenJDK)": "https://openjdk.org/",
  "Kotlin/Native": "https://kotlinlang.org/docs/native-overview.html",
  "Kotlin/JS": "https://kotlinlang.org/docs/js-overview.html",
  "Kotlin/WASM": "https://kotlinlang.org/docs/wasm-overview.html",
  "Dart VM": "https://dart.dev/overview",
  "Flutter Engine": "https://docs.flutter.dev/resources/architectural-overview",
  "Swift Runtime": "https://www.swift.org/",
  "BEAM (Erlang VM)": "https://www.erlang.org/",
  "GHC": "https://www.haskell.org/ghc/",
  "Lua VM": "https://www.lua.org/",
  "LuaJIT": "https://luajit.org/",
  "Perl 5": "https://www.perl.org/",
  "Zig Runtime": "https://ziglang.org/",
  "Starlette": "https://www.starlette.io/",
  "Tornado": "https://www.tornadoweb.org/",
  "Sanic": "https://sanic.dev/",
  "Litestar": "https://litestar.dev/",
  "Quarkus": "https://quarkus.io/",
  "Micronaut": "https://micronaut.io/",
  "ASP.NET Core": "https://dotnet.microsoft.com/apps/aspnet",
  "Blazor": "https://dotnet.microsoft.com/apps/aspnet/web-apps/blazor",
  "NestJS": "https://nestjs.com/",
  "Gin": "https://gin-gonic.com/",
  "Echo": "https://echo.labstack.com/",
  "Fiber": "https://gofiber.io/",
  "Axum": "https://github.com/tokio-rs/axum",
  "Actix Web": "https://actix.rs/",
  "Rocket": "https://rocket.rs/",
  "Symfony": "https://symfony.com/",
  "Ruby on Rails": "https://rubyonrails.org/",
  "Sinatra": "https://sinatrarb.com/",
  "Phoenix": "https://www.phoenixframework.org/",
  "Ktor": "https://ktor.io/",
  "Vapor": "https://vapor.codes/",
  "Dart Frog": "https://dartfrog.vgv.dev/",
  "Serverpod": "https://serverpod.dev/",
  "Play Framework": "https://www.playframework.com/",
  "Yesod": "https://www.yesodweb.com/",
  "Servant": "https://www.servant.dev/",
  "MariaDB": "https://mariadb.org/",
  "Microsoft SQL Server": "https://www.microsoft.com/sql-server",
  "Oracle Database": "https://www.oracle.com/database/",
  "Elasticsearch": "https://www.elastic.co/elasticsearch",
  "ClickHouse": "https://clickhouse.com/",
  "Supabase": "https://supabase.com/",
  "Firebase Firestore": "https://firebase.google.com/docs/firestore",
  "DynamoDB": "https://aws.amazon.com/dynamodb/",
  "Cassandra": "https://cassandra.apache.org/",
  "Neo4j": "https://neo4j.com/",
  "CockroachDB": "https://www.cockroachlabs.com/",
  "DuckDB": "https://duckdb.org/",
  "SurrealDB": "https://surrealdb.com/",
  "TiKV": "https://tikv.org/",
  "Realm": "https://realm.io/",
  "etcd": "https://etcd.io/",
  "RocksDB": "https://rocksdb.org/",
  "PlanetScale": "https://planetscale.com/",
  "Neon": "https://neon.tech/",
  "Supabase (Postgres)": "https://supabase.com/",
  "CloudKit": "https://developer.apple.com/icloud/cloudkit/",
  "tsup": "https://tsup.egoist.dev/",
  "Biome": "https://biomejs.dev/",
  "Vitest": "https://vitest.dev/",
  "Jest": "https://jestjs.io/",
  "Playwright": "https://playwright.dev/",
  "Cypress": "https://www.cypress.io/",
  "Mocha": "https://mochajs.org/",
  "Testing Library": "https://testing-library.com/",
  "WebdriverIO": "https://webdriver.io/",
  "Puppeteer": "https://pptr.dev/",
  "Storybook": "https://storybook.js.org/",
  "ESLint": "https://eslint.org/",
  "Prettier": "https://prettier.io/",
  "TypeScript ESLint": "https://typescript-eslint.io/",
  "StandardJS": "https://standardjs.com/",
  "Oxc": "https://oxc.rs/",
  "deno lint": "https://docs.deno.com/runtime/reference/cli/lint/",
  "TypeORM": "https://typeorm.io/",
  "Sequelize": "https://sequelize.org/",
  "MikroORM": "https://mikro-orm.io/",
  "Mongoose": "https://mongoosejs.com/",
  "Mongoose (C)": "https://mongoose.ws/",
  "Knex.js": "https://knexjs.org/",
  "Kysely": "https://kysely.dev/",
  "PyInstaller": "https://pyinstaller.org/",
  "Nuitka": "https://nuitka.net/",
  "Pip": "https://pip.pypa.io/",
  "pytest": "https://docs.pytest.org/",
  "unittest": "https://docs.python.org/3/library/unittest.html",
  "Hypothesis": "https://hypothesis.readthedocs.io/",
  "tox": "https://tox.wiki/",
  "nose2": "https://docs.nose2.io/",
  "Robot Framework": "https://robotframework.org/",
  "Ruff": "https://docs.astral.sh/ruff/",
  "Black": "https://black.readthedocs.io/",
  "Flake8": "https://flake8.pycqa.org/",
  "Pylint": "https://pylint.readthedocs.io/",
  "mypy": "https://mypy-lang.org/",
  "isort": "https://pycqa.github.io/isort/",
  "SQLAlchemy": "https://www.sqlalchemy.org/",
  "Django ORM": "https://docs.djangoproject.com/en/stable/topics/db/models/",
  "SQLModel": "https://sqlmodel.tiangolo.com/",
  "Tortoise ORM": "https://tortoise.github.io/",
  "Peewee": "https://docs.peewee-orm.com/",
  "Alembic": "https://alembic.sqlalchemy.org/",
  "JUnit": "https://junit.org/",
  "TestNG": "https://testng.org/",
  "Mockito": "https://site.mockito.org/",
  "AssertJ": "https://assertj.github.io/doc/",
  "JMeter": "https://jmeter.apache.org/",
  "Cucumber": "https://cucumber.io/",
  "Checkstyle": "https://checkstyle.org/",
  "SpotBugs": "https://spotbugs.github.io/",
  "PMD": "https://pmd.github.io/",
  "Error Prone": "https://errorprone.info/",
  "SonarQube": "https://www.sonarsource.com/products/sonarqube/",
  "Hibernate": "https://hibernate.org/orm/",
  "MyBatis": "https://mybatis.org/mybatis-3/",
  "jOOQ": "https://www.jooq.org/",
  "Spring Data JPA": "https://spring.io/projects/spring-data-jpa",
  "JPA": "https://jakarta.ee/specifications/persistence/",
  "xUnit.net": "https://xunit.net/",
  "NUnit": "https://nunit.org/",
  "MSTest": "https://learn.microsoft.com/dotnet/core/testing/unit-testing-with-mstest",
  "SpecFlow": "https://specflow.org/",
  "dotnet format": "https://learn.microsoft.com/dotnet/core/tools/dotnet-format",
  "StyleCop": "https://github.com/DotNetAnalyzers/StyleCopAnalyzers",
  "Roslyn Analyzers": "https://learn.microsoft.com/dotnet/fundamentals/code-analysis/overview",
  "Entity Framework Core": "https://learn.microsoft.com/ef/core/",
  "Dapper": "https://github.com/DapperLib/Dapper",
  "NHibernate": "https://nhibernate.info/",
  "LINQ to DB": "https://linq2db.github.io/",
  "go test": "https://pkg.go.dev/testing",
  "Testify": "https://github.com/stretchr/testify",
  "Ginkgo": "https://onsi.github.io/ginkgo/",
  "GoConvey": "https://github.com/smartystreets/goconvey",
  "golangci-lint": "https://golangci-lint.run/",
  "gofmt": "https://pkg.go.dev/cmd/gofmt",
  "go vet": "https://pkg.go.dev/cmd/vet",
  "staticcheck": "https://staticcheck.dev/",
  "GORM": "https://gorm.io/",
  "sqlc": "https://sqlc.dev/",
  "ent": "https://entgo.io/",
  "sqlx": "https://github.com/jmoiron/sqlx",
  "go-pg": "https://github.com/go-pg/pg",
  "cargo test": "https://doc.rust-lang.org/cargo/commands/cargo-test.html",
  "proptest": "https://github.com/proptest-rs/proptest",
  "criterion": "https://bheisler.github.io/criterion.rs/book/",
  "rstest": "https://github.com/la10736/rstest",
  "Clippy": "https://doc.rust-lang.org/clippy/",
  "rustfmt": "https://rust-lang.github.io/rustfmt/",
  "cargo-audit": "https://github.com/RustSec/rustsec/tree/main/cargo-audit",
  "Diesel": "https://diesel.rs/",
  "SeaORM": "https://www.sea-ql.org/SeaORM/",
  "SQLx": "https://github.com/launchbadge/sqlx",
  "rusqlite": "https://github.com/rusqlite/rusqlite",
  "PHPUnit": "https://phpunit.de/",
  "Pest": "https://pestphp.com/",
  "Codeception": "https://codeception.com/",
  "Behat": "https://docs.behat.org/",
  "PHPStan": "https://phpstan.org/",
  "Psalm": "https://psalm.dev/",
  "PHP_CodeSniffer": "https://github.com/PHPCSStandards/PHP_CodeSniffer",
  "PHP CS Fixer": "https://cs.symfony.com/",
  "Eloquent": "https://laravel.com/docs/eloquent",
  "Doctrine ORM": "https://www.doctrine-project.org/projects/orm.html",
  "Cycle ORM": "https://cycle-orm.dev/",
  "Minitest": "https://docs.seattlerb.org/minitest/",
  "RSpec": "https://rspec.info/",
  "Cucumber (Ruby)": "https://cucumber.io/",
  "Capybara": "https://teamcapybara.github.io/capybara/",
  "RuboCop": "https://rubocop.org/",
  "StandardRB": "https://github.com/standardrb/standard",
  "Reek": "https://github.com/troessner/reek",
  "Brakeman": "https://brakemanscanner.org/",
  "Active Record": "https://guides.rubyonrails.org/active_record_basics.html",
  "Sequel": "https://sequel.jeremyevans.net/",
  "xmake": "https://xmake.io/",
  "GoogleTest": "https://google.github.io/googletest/",
  "Catch2": "https://github.com/catchorg/Catch2",
  "CTest": "https://cmake.org/cmake/help/latest/manual/ctest.1.html",
  "doctest": "https://github.com/doctest/doctest",
  "Boost.Test": "https://www.boost.org/doc/libs/release/libs/test/",
  "clang-tidy": "https://clang.llvm.org/extra/clang-tidy/",
  "clang-format": "https://clang.llvm.org/docs/ClangFormat.html",
  "cppcheck": "https://cppcheck.sourceforge.io/",
  "Valgrind": "https://valgrind.org/",
  "JUnit 5": "https://junit.org/junit5/",
  "Kotest": "https://kotest.io/",
  "MockK": "https://mockk.io/",
  "Kover": "https://github.com/Kotlin/kotlinx-kover",
  "ktlint": "https://pinterest.github.io/ktlint/",
  "Detekt": "https://detekt.dev/",
  "Exposed": "https://www.jetbrains.com/exposed/",
  "SQLDelight": "https://sqldelight.github.io/sqldelight/",
  "XCTest": "https://developer.apple.com/documentation/xctest",
  "Swift Testing": "https://developer.apple.com/xcode/swift-testing/",
  "Quick": "https://github.com/Quick/Quick",
  "Nimble": "https://github.com/Quick/Nimble",
  "SwiftLint": "https://realm.github.io/SwiftLint/",
  "SwiftFormat": "https://github.com/nicklockwood/SwiftFormat",
  "SwiftData": "https://developer.apple.com/xcode/swiftdata/",
  "Core Data": "https://developer.apple.com/documentation/coredata",
  "GRDB": "https://github.com/groue/GRDB.swift",
  "flutter test": "https://docs.flutter.dev/testing/overview",
  "dart test": "https://dart.dev/tools/dart-test",
  "integration_test": "https://docs.flutter.dev/testing/integration-tests",
  "Mockito (Dart)": "https://pub.dev/packages/mockito",
  "Dart Analyzer": "https://dart.dev/tools/dart-analyze",
  "dart format": "https://dart.dev/tools/dart-format",
  "flutter_lints": "https://pub.dev/packages/flutter_lints",
  "Drift": "https://drift.simonbinder.eu/",
  "Isar": "https://isar.dev/",
  "Floor": "https://pub.dev/packages/floor",
  "Hive": "https://docs.hivedb.dev/",
  "ExUnit": "https://hexdocs.pm/ex_unit/ExUnit.html",
  "Credo": "https://hexdocs.pm/credo/overview.html",
  "Dialyxir": "https://hexdocs.pm/dialyxir/readme.html",
  "Ecto": "https://hexdocs.pm/ecto/Ecto.html",
  "ScalaTest": "https://www.scalatest.org/",
  "munit": "https://scalameta.org/munit/",
  "Specs2": "https://etorreborre.github.io/specs2/",
  "Scalafmt": "https://scalameta.org/scalafmt/",
  "Scalafix": "https://scalacenter.github.io/scalafix/",
  "WartRemover": "https://www.wartremover.org/",
  "Slick": "https://scala-slick.org/",
  "Doobie": "https://tpolecat.github.io/doobie/",
  "Quill": "https://zio.dev/zio-quill/",
  "Hspec": "https://hspec.github.io/",
  "QuickCheck": "https://hackage.haskell.org/package/QuickCheck",
  "tasty": "https://hackage.haskell.org/package/tasty",
  "HLint": "https://github.com/ndmitchell/hlint",
  "Ormolu": "https://github.com/tweag/ormolu",
  "Fourmolu": "https://fourmolu.github.io/",
  "Persistent": "https://www.yesodweb.com/book/persistent",
  "Esqueleto": "https://hackage.haskell.org/package/esqueleto",
  "clojure.test": "https://clojure.github.io/clojure/clojure.test-api.html",
  "Midje": "https://github.com/marick/Midje",
  "kaocha": "https://cljdoc.org/d/lambdaisland/kaocha/",
  "clj-kondo": "https://github.com/clj-kondo/clj-kondo",
  "cljfmt": "https://github.com/weavejester/cljfmt",
  "next.jdbc": "https://github.com/seancorfield/next-jdbc",
  "HoneySQL": "https://github.com/seancorfield/honeysql",
  "busted": "https://lunarmodules.github.io/busted/",
  "luaunit": "https://github.com/bluebird75/luaunit",
  "Luacheck": "https://github.com/mpeterv/luacheck",
  "StyLua": "https://github.com/JohnnyMorganz/StyLua",
  "Test::More": "https://perldoc.perl.org/Test::More",
  "Prove": "https://perldoc.perl.org/prove",
  "Perl::Critic": "https://metacpan.org/pod/Perl::Critic",
  "Perltidy": "https://metacpan.org/dist/Perl-Tidy/view/bin/perltidy",
  "DBI": "https://metacpan.org/pod/DBI",
  "DBIx::Class": "https://www.dbix-class.org/",
  "zig test": "https://ziglang.org/documentation/master/#Zig-Test",
  "zig fmt": "https://ziglang.org/documentation/master/#zig-fmt",
  "Qt": "https://www.qt.io/",
  ".NET MAUI": "https://learn.microsoft.com/dotnet/maui/",
  "WPF": "https://learn.microsoft.com/dotnet/desktop/wpf/",
  "WinForms": "https://learn.microsoft.com/dotnet/desktop/winforms/",
  "Avalonia": "https://avaloniaui.net/",
  "GTK": "https://www.gtk.org/",
  "Tkinter": "https://docs.python.org/3/library/tkinter.html",
  "PySide": "https://doc.qt.io/qtforpython-6/",
  "PyQt": "https://riverbankcomputing.com/software/pyqt/",
  "Kivy": "https://kivy.org/",
  "JavaFX": "https://openjfx.io/",
  "Swing": "https://docs.oracle.com/javase/tutorial/uiswing/",
  "Compose Multiplatform": "https://www.jetbrains.com/compose-multiplatform/",
  "SwiftUI": "https://developer.apple.com/xcode/swiftui/",
  "Tauri (via web UI)": "https://tauri.app/",
  "Electron (via web UI)": "https://www.electronjs.org/",
  "SDL": "https://www.libsdl.org/",
  "wxWidgets": "https://wxwidgets.org/",
  "Iced": "https://iced.rs/",
  "egui": "https://www.egui.rs/",
  "Tauri (Rust)": "https://tauri.app/",
  "Neutralinojs": "https://neutralino.js.org/",
  "Wails": "https://wails.io/",
  "Fyne": "https://fyne.io/",
  "Lazarus (LCL)": "https://www.lazarus-ide.org/",
  "Delphi VCL": "https://www.embarcadero.com/products/delphi",
  "FireMonkey (FMX)": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "Qt (C++/QML)": "https://www.qt.io/",
  "GitLab CI": "https://docs.gitlab.com/ee/ci/",
  "CircleCI": "https://circleci.com/",
  "Azure DevOps": "https://azure.microsoft.com/products/devops",
  "Bitbucket Pipelines": "https://bitbucket.org/product/features/pipelines",
  "TeamCity": "https://www.jetbrains.com/teamcity/",
  "Buildkite": "https://buildkite.com/",
  "Travis CI": "https://www.travis-ci.com/",
  "Argo CD": "https://argo-cd.readthedocs.io/",
  "Vercel": "https://vercel.com/",
  "Netlify": "https://www.netlify.com/",
  "Cloudflare Pages": "https://pages.cloudflare.com/",
  "AWS": "https://aws.amazon.com/",
  "Google Cloud": "https://cloud.google.com/",
  "Azure": "https://azure.microsoft.com/",
  "Render": "https://render.com/",
  "Fly.io": "https://fly.io/",
  "Railway": "https://railway.app/",
  "DigitalOcean": "https://www.digitalocean.com/",
  "LlamaIndex": "https://www.llamaindex.ai/",
  "AutoGen": "https://microsoft.github.io/autogen/",
  "CrewAI": "https://www.crewai.com/",
  "Semantic Kernel": "https://learn.microsoft.com/semantic-kernel/",
  "Haystack": "https://haystack.deepset.ai/",
  "OpenAI SDK": "https://platform.openai.com/docs",
  "Anthropic SDK": "https://docs.anthropic.com/",
  "Vercel AI SDK": "https://sdk.vercel.ai/",
  "Model Context Protocol (MCP)": "https://modelcontextprotocol.io/",
  "Ollama": "https://ollama.com/",
  "Dify": "https://dify.ai/",
  "n8n": "https://n8n.io/",
  "OpenAI API": "https://platform.openai.com/",
  "Hugging Face": "https://huggingface.co/",
  "MySQL/MariaDB": "https://www.mysql.com/",
  "SQLite (pysqlite)": "https://www.sqlite.org/",
  "Oracle": "https://www.oracle.com/database/",
  "DB2": "https://www.ibm.com/products/db2",
  "Snowflake": "https://www.snowflake.com/",
  "SQL Server": "https://www.microsoft.com/sql-server",
  "Amazon Aurora": "https://aws.amazon.com/rds/aurora/",
  "Google Cloud Spanner": "https://cloud.google.com/spanner",
  "CouchDB": "https://couchdb.apache.org/",
  "Couchbase": "https://www.couchbase.com/",
  "RethinkDB": "https://rethinkdb.com/",
  "InfluxDB": "https://www.influxdata.com/",
  "TimescaleDB": "https://www.timescale.com/",
  "QuestDB": "https://questdb.io/",
  "ScyllaDB": "https://www.scylladb.com/",
  "ArangoDB": "https://arangodb.com/",
  "Firebase Realtime Database": "https://firebase.google.com/products/realtime-database",
  "PocketBase": "https://pocketbase.io/",
  "MinIO": "https://min.io/",
  "Meilisearch": "https://www.meilisearch.com/",
  "Typesense": "https://typesense.org/",
  "Milvus": "https://milvus.io/",
  "Pinecone": "https://www.pinecone.io/",
  "Weaviate": "https://weaviate.io/",
  "Qdrant": "https://qdrant.tech/",
  "Chroma": "https://www.trychroma.com/",
  "pgvector": "https://github.com/pgvector/pgvector",
  "OpenSearch": "https://opensearch.org/",
  "Turso": "https://turso.tech/",
  "LiteFS": "https://fly.io/docs/litefs/",
  "D1": "https://developers.cloudflare.com/d1/",
  "Neon (Postgres)": "https://neon.tech/",
  "PlanetScale (MySQL)": "https://planetscale.com/",
  "EdgeDB": "https://www.edgedb.com/",
  "Fauna": "https://fauna.com/",
  "Valkey": "https://valkey.io/",
  "Memcached": "https://memcached.org/",
  "RabbitMQ": "https://www.rabbitmq.com/",
  "Kafka": "https://kafka.apache.org/",
  "NATS": "https://nats.io/",
  "Redpanda": "https://redpanda.com/",
  "H2": "https://www.h2database.com/",
  "Firebird": "https://firebirdsql.org/",
  "IBM Db2": "https://www.ibm.com/products/db2",
  "LiteDB": "https://www.litedb.org/",
  "RavenDB": "https://ravendb.net/",
  "OpenAI Codex": "https://openai.com/codex",
  "OpenAI Assistants API": "https://platform.openai.com/docs/assistants/overview",
  "Claude Code": "https://docs.anthropic.com/en/docs/claude-code/overview",
  "GitHub Copilot": "https://github.com/features/copilot",
  "Cursor": "https://www.cursor.com/",
  "Aider": "https://aider.chat/",
  "Cline": "https://cline.bot/",
  "Continue": "https://www.continue.dev/",
  "Windsurf": "https://codeium.com/windsurf",
  "Devin": "https://devin.ai/",
  "Amazon Q Developer": "https://aws.amazon.com/q/developer/",
  "Gemini CLI": "https://github.com/google-gemini/gemini-cli",
  "Sourcegraph Cody": "https://sourcegraph.com/cody",
  "JetBrains AI Assistant": "https://www.jetbrains.com/ai/",
  "Tabnine": "https://www.tabnine.com/",
  "Supermaven": "https://supermaven.com/",
  "Replit Agent": "https://replit.com/ai",
  "v0": "https://v0.dev/",
  "Bolt.new": "https://bolt.new/",
  "Lovable": "https://lovable.dev/",
  "smolagents": "https://github.com/huggingface/smolagents",
  "PydanticAI": "https://ai.pydantic.dev/",
  "Microsoft AutoGen": "https://microsoft.github.io/autogen/",
  "BabyAGI": "https://github.com/yoheinakajima/babyagi",
  "OpenDevin/OpenHands": "https://github.com/All-Hands-AI/OpenHands",
  "Langflow": "https://www.langflow.org/",
  "Flowise": "https://flowiseai.com/",
  "GitHub Pages": "https://pages.github.com/",
  "AWS Amplify": "https://aws.amazon.com/amplify/",
  "Firebase Hosting": "https://firebase.google.com/products/hosting",
  "Heroku": "https://www.heroku.com/",
  "Cloudflare Workers (deploy)": "https://workers.cloudflare.com/",
  "Deno Deploy": "https://deno.com/deploy",
  "Koyeb": "https://www.koyeb.com/",
  "Northflank": "https://northflank.com/",
  "Dokku": "https://dokku.com/",
  "Coolify": "https://coolify.io/",
  "CapRover": "https://caprover.com/",
  "SST": "https://sst.dev/",
  "Pulumi": "https://www.pulumi.com/",
  "Terraform": "https://www.terraform.io/",
  "Ansible": "https://www.ansible.com/",
  "Helm": "https://github.com/swift-nav/helm",
  "Next.js Commerce": "https://vercel.com/templates/next.js/nextjs-commerce",
  "Taxonomy": "https://tx.shadcn.com/",
  "shadcn/ui": "https://ui.shadcn.com/",
  "AdminLTE": "https://adminlte.io/",
  "Tabler": "https://tabler.io/",
  "Metronic": "https://keenthemes.com/metronic",
  "TailAdmin": "https://tailadmin.com/",
  "Horizon UI": "https://horizon-ui.com/",
  "Django Admin": "https://docs.djangoproject.com/en/stable/ref/contrib/admin/",
  "Wagtail": "https://wagtail.org/",
  "Laravel Jetstream": "https://jetstream.laravel.com/",
  "Filament": "https://filamentphp.com/",
  "Nova": "https://nova.laravel.com/",
  "ActiveAdmin": "https://activeadmin.info/",
  "RailsAdmin": "https://github.com/railsadminteam/rails_admin",
  "Spring Initializr": "https://start.spring.io/",
  "JHipster": "https://www.jhipster.tech/",
  "Blazor Hero": "https://github.com/fullstackhero/blazor-starter-kit",
  "ABP Framework": "https://abp.io/",
  "ASP.NET Boilerplate": "https://aspnetboilerplate.com/",
  "Phoenix LiveDashboard": "https://github.com/phoenixframework/phoenix_live_dashboard",
  "Petal Pro": "https://petal.build/",
  "Dioxus": "https://dioxuslabs.com/",
  "Leptos": "https://leptos.dev/",
  "Yew": "https://yew.rs/",
  "HTMX": "https://htmx.org/",
  "Svelte": "https://svelte.dev/",
  "Livewire": "https://livewire.laravel.com/",
  "Inertia.js": "https://inertiajs.com/",
  "Refine": "https://refine.dev/",
  "React Admin": "https://marmelab.com/react-admin/",
  "Vuexy": "https://pixinvent.com/vuexy-bootstrap-html-admin-template/",
  "Materio": "https://themeselection.com/item/materio-dashboard-pro/",
  "CoreUI": "https://coreui.io/",
  "Creative Tim": "https://www.creative-tim.com/",
  "shadcn-admin": "https://github.com/satnaing/shadcn-admin",
  "openstatus": "https://www.openstatus.dev/",
  "SaaS Boilerplate": "https://www.saasboilerplate.com/",
  "BoxyHQ SaaS Starter Kit": "https://github.com/boxyhq/saas-starter-kit",
  "Supabase Starter": "https://supabase.com/docs/guides/getting-started",
  "T3 Stack": "https://create.t3.gg/",
  "Create React App": "https://create-react-app.dev/",
  "Laravel Breeze": "https://laravel.com/docs/starter-kits#laravel-breeze",
  "Django Cookiecutter": "https://cookiecutter-django.readthedocs.io/",
  "FastAPI Template": "https://github.com/fastapi/full-stack-fastapi-template",
  "Docker (container runtime)": "https://www.docker.com/",
  "WebAssembly (WASI)": "https://wasi.dev/",
  "LLVM": "https://llvm.org/",
  "GCC": "https://gcc.gnu.org/",
  "Clang": "https://clang.llvm.org/",
  "MSVC": "https://visualstudio.microsoft.com/vs/features/cplusplus/",
  "MinGW-w64": "https://www.mingw-w64.org/",
  "Emscripten": "https://emscripten.org/",
  "WSL": "https://learn.microsoft.com/windows/wsl/",
  "Homebrew": "https://brew.sh/",
  "asdf": "https://asdf-vm.com/",
  "mise": "https://mise.jdx.dev/",
  "Nix": "https://nixos.org/",
  "Scoop": "https://scoop.sh/",
  "proto": "https://moonrepo.dev/proto",
  "Nginx": "https://nginx.org/",
  "Nginx (reverse proxy)": "https://nginx.org/",
  "Caddy": "https://caddyserver.com/",
  "Traefik": "https://traefik.io/traefik/",
  "Envoy": "https://www.envoyproxy.io/",
  "HAProxy": "https://www.haproxy.org/",
  "Apache HTTP Server": "https://httpd.apache.org/",
  "Apache": "https://httpd.apache.org/",
  "IIS": "https://www.iis.net/",
  "Kestrel": "https://learn.microsoft.com/aspnet/core/fundamentals/servers/kestrel",
  "YARP (reverse proxy)": "https://microsoft.github.io/reverse-proxy/",
  "YARP": "https://microsoft.github.io/reverse-proxy/",
  "Ocelot": "https://github.com/ThreeMammals/Ocelot",
  "Gunicorn": "https://gunicorn.org/",
  "Uvicorn": "https://www.uvicorn.org/",
  "uWSGI": "https://uwsgi-docs.readthedocs.io/",
  "Waitress": "https://docs.pylonsproject.org/projects/waitress/",
  "Hypercorn": "https://hypercorn.readthedocs.io/",
  "Daphne": "https://github.com/django/daphne",
  "ASGI": "https://asgi.readthedocs.io/",
  "WSGI": "https://wsgi.readthedocs.io/",
  "WSGI (PEP 3333)": "https://peps.python.org/pep-3333/",
  "ASGI (ASGI spec)": "https://asgi.readthedocs.io/en/latest/specs/main.html",
  "CGI": "https://datatracker.ietf.org/doc/html/rfc3875",
  "FastCGI": "https://fastcgi-archives.github.io/",
  "FastCGI (FCGI)": "https://fastcgi-archives.github.io/",
  "mod_php (Apache)": "https://www.php.net/manual/en/install.unix.apache2.php",
  "Rack": "https://rack.github.io/",
  "Puma": "https://puma.io/",
  "Unicorn": "https://yhbt.net/unicorn/",
  "Passenger": "https://www.phusionpassenger.com/",
  "Falcon": "https://falcon.readthedocs.io/",
  "Plug": "https://hexdocs.pm/plug/readme.html",
  "Cowboy": "https://ninenines.eu/docs/en/cowboy/",
  "Bandit": "https://bandit.readthedocs.io/",
  "Bandit (Elixir)": "https://github.com/mtrudel/bandit",
  "Phoenix Endpoint": "https://hexdocs.pm/phoenix/endpoint.html",
  "OpenResty (Nginx+Lua)": "https://openresty.org/",
  "WSAPI": "https://keplerproject.github.io/wsapi/",
  "PSGI": "https://metacpan.org/pod/PSGI",
  "Plack": "https://plackperl.org/",
  "Plack/PSGI": "https://plackperl.org/",
  "Starman": "https://metacpan.org/pod/Starman",
  "CGI.pm": "https://metacpan.org/pod/CGI",
  "FastCGI (FCGI.pm)": "https://metacpan.org/pod/FCGI",
  "FastCGI (lua-fcgi)": "https://github.com/mbalmer/luafcgi",
  "WAI (Web Application Interface)": "https://hackage.haskell.org/package/wai",
  "Warp": "https://github.com/seanmonstar/warp",
  "Warp (Haskell)": "https://hackage.haskell.org/package/warp",
  "WAI": "https://hackage.haskell.org/package/wai",
  "Warp/WAI": "https://hackage.haskell.org/package/wai",
  "Scotty": "https://hackage.haskell.org/package/scotty",
  "Spring Cloud Gateway": "https://spring.io/projects/spring-cloud-gateway",
  "Netty": "https://netty.io/",
  "Pingora": "https://github.com/cloudflare/pingora",
  "hyper": "https://hyper.rs/",
  "SwiftNIO": "https://swift.org/projects/swift-nio/",
  "Hummingbird": "https://hummingbird.codes/",
  "shelf (HTTP)": "https://pub.dev/packages/shelf",
  "dart:io HttpServer": "https://api.dart.dev/stable/dart-io/HttpServer-class.html",
  "http4s": "https://http4s.org/",
  "Akka HTTP": "https://doc.akka.io/docs/akka-http/current/",
  "Jetty": "https://jetty.org/",
  "gRPC": "https://grpc.io/",
  "Crow": "https://crowcpp.org/",
  "libmicrohttpd": "https://www.gnu.org/software/libmicrohttpd/",
  "mod_cgi/mod_proxy": "https://httpd.apache.org/docs/current/mod/mod_cgi.html",
  "ISAPI": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms525172(v=vs.90)",
  "WebBroker": "https://docwiki.embarcadero.com/RADStudio/en/Creating_WebBroker_Applications",
  "Horse": "https://github.com/HashLoad/horse",
  "Indy HTTP Server": "https://www.indyproject.org/",
  "West Wind Web Connection": "https://webconnection.west-wind.com/",
  "FoxInCloud (adapter)": "https://foxincloud.com/",
  "ARR (reverse proxy)": "https://learn.microsoft.com/iis/extensions/planning-for-arr/using-the-application-request-routing-module",
  "IIS (ARR/URL Rewrite)": "https://learn.microsoft.com/iis/extensions/url-rewrite-module/using-the-url-rewrite-module",
  "Node.js HTTP": "https://nodejs.org/api/http.html",
  "NestJS (HTTP adapter)": "https://docs.nestjs.com/faq/http-adapter",
  "ASP.NET Core Middleware": "https://learn.microsoft.com/aspnet/core/fundamentals/middleware/",
  "Jakarta Servlet": "https://jakarta.ee/specifications/servlet/",
  "Servlet API": "https://jakarta.ee/specifications/servlet/",
  "Cloud Run (gateway)": "https://cloud.google.com/run",
  "nvm": "https://github.com/nvm-sh/nvm",
  "fnm": "https://github.com/Schniz/fnm",
  "Corepack": "https://nodejs.org/api/corepack.html",
  "TypeScript Compiler (tsc)": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
  "Babel": "https://babeljs.io/",
  "pyenv": "https://github.com/pyenv/pyenv",
  "pipx": "https://pipx.pypa.io/",
  "virtualenv": "https://virtualenv.pypa.io/",
  "venv": "https://docs.python.org/3/library/venv.html",
  "Cython": "https://cython.org/",
  "Pyright": "https://github.com/microsoft/pyright",
  "SDKMAN!": "https://sdkman.io/",
  "jlink": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jlink.html",
  "jpackage": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jpackage.html",
  "JPMS": "https://openjdk.org/projects/jigsaw/",
  "GraalVM Native Image": "https://www.graalvm.org/latest/reference-manual/native-image/",
  ".NET SDK": "https://dotnet.microsoft.com/download",
  "dotnet CLI": "https://learn.microsoft.com/dotnet/core/tools/",
  "NuGet CLI": "https://learn.microsoft.com/nuget/reference/nuget-exe-cli-reference",
  "Roslyn": "https://github.com/dotnet/roslyn",
  "gopls": "https://pkg.go.dev/golang.org/x/tools/gopls",
  "Delve (dlv)": "https://github.com/go-delve/delve",
  "GoReleaser": "https://goreleaser.com/",
  "rustc": "https://www.rust-lang.org/",
  "rustup": "https://rustup.rs/",
  "cargo": "https://doc.rust-lang.org/cargo/",
  "LLVM (backend)": "https://llvm.org/",
  "phpize": "https://www.php.net/manual/en/install.pecl.phpize.php",
  "Xdebug": "https://xdebug.org/",
  "rbenv": "https://github.com/rbenv/rbenv",
  "rvm": "https://rvm.io/",
  "asdf (ruby)": "https://asdf-vm.com/",
  "Kotlin Compiler (kotlinc)": "https://kotlinlang.org/docs/command-line.html",
  "Dokka": "https://kotlinlang.org/docs/dokka-introduction.html",
  "KSP": "https://kotlinlang.org/docs/ksp-overview.html",
  "ts-node": "https://typestrong.org/ts-node/",
  "tsx": "https://tsx.is/",
  "GCC (g++)": "https://gcc.gnu.org/",
  "Clang/LLVM": "https://clang.llvm.org/",
  "GDB/LLDB": "https://lldb.llvm.org/",
  "swiftc": "https://www.swift.org/",
  "swift-format": "https://github.com/swiftlang/swift-format",
  "Dart SDK": "https://dart.dev/get-dart",
  "dart": "https://dart.dev/tools/dart-tool",
  "dart2js": "https://dart.dev/tools/dart2js",
  "Scala CLI": "https://scala-cli.virtuslab.org/",
  "scalac": "https://docs.scala-lang.org/",
  "Metals": "https://scalameta.org/metals/",
  "ZLS": "https://github.com/zigtools/zls",
  "Lua interpreter": "https://www.lua.org/",
  "luac": "https://www.lua.org/manual/5.4/luac.html",
  "perlbrew": "https://perlbrew.pl/",
  "perldoc": "https://perldoc.perl.org/",
  "RAD Studio": "https://www.embarcadero.com/products/rad-studio",
  "Delphi Compiler (dcc)": "https://docwiki.embarcadero.com/RADStudio/en/Delphi_Compilers",
  "PAServer": "https://docwiki.embarcadero.com/RADStudio/en/PAServer",
  "FastMM": "https://github.com/pleriche/FastMM4",
  "Babashka": "https://babashka.org/",
  "HLS (Haskell Language Server)": "https://haskell-language-server.readthedocs.io/",
  "Haddock": "https://haskell-haddock.readthedocs.io/",
  "VB.NET Compiler (vbc)": "https://learn.microsoft.com/dotnet/visual-basic/reference/command-line-compiler/",
  "Visual Studio": "https://visualstudio.microsoft.com/",
  "Visual FoxPro IDE": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP Runtime": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP OLE DB Provider": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/mt490121(v=msdn.10)",
  "West Wind Tools": "https://west-wind.com/",
  "VFPX": "https://github.com/VFPX",
  "WScript/CScript": "https://learn.microsoft.com/windows-server/administration/windows-commands/wscript",
  "COM/COM+": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "ASP Classic Runtime": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "Azure Pipelines": "https://azure.microsoft.com/products/devops/pipelines",
  "Azure DevOps Pipelines": "https://azure.microsoft.com/products/devops/pipelines",
  "DigitalOcean App Platform": "https://www.digitalocean.com/products/app-platform",
  "Google Cloud Run": "https://cloud.google.com/run",
  "AWS Elastic Beanstalk": "https://aws.amazon.com/elasticbeanstalk/",
  "Azure App Service": "https://azure.microsoft.com/products/app-service",
  "Drone CI": "https://www.drone.io/",
  "Drone": "https://www.drone.io/",
  "Grafana (embed)": "https://grafana.com/",
  "Grafana": "https://grafana.com/",
  "AWS EC2": "https://aws.amazon.com/ec2/",
  "DigitalOcean Droplets": "https://www.digitalocean.com/products/droplets",
  "Azure VM": "https://azure.microsoft.com/products/virtual-machines",
  "Google Compute Engine": "https://cloud.google.com/products/compute",
  "Selenium": "https://www.selenium.dev/",
  "EditorConfig": "https://editorconfig.org/",
  "Fastlane": "https://fastlane.tools/",
  "LMDB": "https://www.symas.com/lmdb",
  "Octopus Deploy": "https://octopus.com/",
  "SmarterASP.NET": "https://www.smarterasp.net/",
  "Woodpecker CI": "https://woodpecker-ci.org/",
  "Bitrise": "https://bitrise.io/",
  "Premake": "https://premake.github.io/",
  "WASI": "https://wasi.dev/",
  "CGI/FastCGI": "https://fastcgi-archives.github.io/",
  "Self-hosted Linux": "https://www.linux.org/",
  "Self-hosted Windows": "https://learn.microsoft.com/windows-server/",
  "Mason": "https://github.com/felangel/mason",
  "Mason (Dart)": "https://github.com/felangel/mason",
  "Mason (Perl)": "https://metacpan.org/pod/Mason",
  "Access": "https://www.microsoft.com/microsoft-365/access",
  "Objection.js": "https://vincit.github.io/objection.js/",
  "Proton Native": "https://proton-native.js.org/",
  "NodeGui": "https://docs.nodegui.org/",
  "Oxlint": "https://oxc.rs/docs/guide/usage/linter.html",
  "dprint": "https://dprint.dev/",
  "XO": "https://github.com/xojs/xo",
  "LangChain.js": "https://js.langchain.com/",
  "LlamaIndex.TS": "https://ts.llamaindex.ai/",
  "Mastra": "https://mastra.ai/",
  "OpenAI Agents SDK (JS)": "https://openai.github.io/openai-agents-js/",
  "Ant": "https://ant.apache.org/",
  "Javalin": "https://javalin.io/",
  "Spring Boot Admin": "https://github.com/codecentric/spring-boot-admin",
  "Spock": "https://spockframework.org/",
  "ArchUnit": "https://www.archunit.org/",
  "Spotless": "https://github.com/diffplug/spotless",
  "Bamboo": "https://hex.pm/packages/bamboo",
  "dotnet build": "https://learn.microsoft.com/dotnet/core/tools/dotnet-build",
  "dotnet publish": "https://learn.microsoft.com/dotnet/core/tools/dotnet-publish",
  "Cake": "https://cakebuild.net/",
  "NUKE": "https://nuke.build/",
  "NAnt (legacy)": "https://nant.sourceforge.net/",
  "ASP.NET MVC": "https://dotnet.microsoft.com/apps/aspnet/mvc",
  "NancyFx": "https://nancyfx.org/",
  "ServiceStack": "https://servicestack.net/",
  "PetaPoco": "https://github.com/CollaboratingPlatypus/PetaPoco",
  "LLBLGen Pro": "https://www.llblgen.com/",
  "WinUI 3": "https://learn.microsoft.com/windows/apps/winui/winui3/",
  "UWP": "https://learn.microsoft.com/windows/uwp/",
  "Xamarin Runtime": "https://dotnet.microsoft.com/apps/xamarin",
  "Moq": "https://github.com/devlooped/moq",
  "FluentAssertions": "https://fluentassertions.com/",
  "SonarAnalyzer": "https://www.sonarsource.com/products/sonarlint/",
  "ReSharper CLI": "https://www.jetbrains.com/resharper/features/command-line.html",
  "NDepend": "https://www.ndepend.com/",
  "FxCop": "https://learn.microsoft.com/visualstudio/code-quality/net-analyzers-faq",
  "AppVeyor": "https://www.appveyor.com/",
  "Microsoft Agent Framework": "https://learn.microsoft.com/semantic-kernel/",
  "LangChain.NET": "https://github.com/tryAGI/LangChain",
  "Azure AI Agent Service SDK": "https://learn.microsoft.com/azure/ai-services/agents/",
  "OpenAI .NET SDK": "https://github.com/openai/openai-dotnet",
  "Bot Framework SDK": "https://dev.botframework.com/",
  "Azure Functions": "https://azure.microsoft.com/products/functions",
  "k6": "https://k6.io/",
  "vendoring": "https://go.dev/ref/mod#vendoring",
  "AWS Lambda": "https://aws.amazon.com/lambda/",
  "Azure Container Apps": "https://azure.microsoft.com/products/container-apps",
  "release-plz": "https://release-plz.dev/",
  "typos": "https://github.com/crate-ci/typos",
  "Deployer": "https://deployer.org/",
  "Shared Hosting (cPanel)": "https://cpanel.net/",
  "Cloudways": "https://www.cloudways.com/",
  "Bundler Audit": "https://github.com/rubysec/bundler-audit",
  "Semaphore": "https://semaphoreci.com/",
  "Hatchbox": "https://hatchbox.io/",
  "Amper": "https://github.com/JetBrains/amper",
  "Spack": "https://spack.io/",
  "CPM.cmake": "https://github.com/cpm-cmake/CPM.cmake",
  "Meson WrapDB": "https://mesonbuild.com/Wrapdb-projects.html",
  "SCons": "https://scons.org/",
  "Autotools": "https://www.gnu.org/software/automake/",
  "CivetWeb": "https://github.com/civetweb/civetweb",
  "Native (GCC/Clang/MSVC)": "https://gcc.gnu.org/",
  "WebAssembly (Emscripten)": "https://emscripten.org/",
  "MinGW": "https://www.mingw-w64.org/",
  "FuzzTest": "https://github.com/google/fuzztest",
  "CodeChecker": "https://codechecker.readthedocs.io/",
  "llama.cpp": "https://github.com/ggml-org/llama.cpp",
  "whisper.cpp": "https://github.com/ggerganov/whisper.cpp",
  "Berkeley DB": "https://www.oracle.com/database/technologies/related/berkeleydb.html",
  "Bare metal": "https://en.wikipedia.org/wiki/Bare_machine",
  "QEMU": "https://www.qemu.org/",
  "Splint": "https://splint.org/",
  "Codemagic": "https://codemagic.io/",
  "Melos": "https://melos.invertase.dev/",
  "Chocolatey (tooling)": "https://chocolatey.org/",
  "Flutter Web": "https://flutter.dev/multi-platform/web",
  "ObjectBox": "https://objectbox.io/",
  "Pants": "https://www.pantsbuild.org/",
  "Clever Cloud": "https://www.clever-cloud.com/",
  "Burrito": "https://github.com/burrito-elixir/burrito",
  "Bakeware": "https://github.com/bake-bake-bake/bakeware",
  "Mnesia": "https://www.erlang.org/doc/apps/mnesia/mnesia.html",
  "Gigalixir": "https://www.gigalixir.com/",
  "Nix CI": "https://nixos.org/",
  "OpenResty": "https://openresty.org/",
  "Tarantool": "https://www.tarantool.io/",
  "Dist::Zilla": "https://dzil.org/",
  "FinalBuilder": "https://www.finalbuilder.com/",
  "Continua CI": "https://www.finalbuilder.com/continua-ci",
  "MSIX": "https://learn.microsoft.com/windows/msix/",
  "Inno Setup": "https://jrsoftware.org/isinfo.php",
  "NSIS": "https://nsis.sourceforge.io/",
  "WiX Toolset": "https://wixtoolset.org/",
  "Launch4j": "https://launch4j.sourceforge.net/",
  "jpackage (native image)": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jpackage.html",
  "GraalVM Native Image (tooling)": "https://www.graalvm.org/latest/reference-manual/native-image/",
  "Docker Compose": "https://docs.docker.com/compose/",
  "Podman": "https://podman.io/",
  "Nomad": "https://www.nomadproject.io/",
  "OpenShift": "https://www.redhat.com/en/technologies/cloud-computing/openshift",
  "Vagrant": "https://www.vagrantup.com/",
  "Minikube": "https://minikube.sigs.k8s.io/",
  "kind": "https://kind.sigs.k8s.io/",
  "Nginx Unit": "https://unit.nginx.org/",
  "Apache Tomcat": "https://tomcat.apache.org/",
  "Jetty (server)": "https://jetty.org/",
  "WildFly": "https://www.wildfly.org/",
  "IIS Express": "https://learn.microsoft.com/iis/extensions/introduction-to-iis-express/iis-express-overview",
  "Supervisor": "https://supervisord.org/",
  "systemd": "https://systemd.io/",
  "PM2": "https://pm2.keymetrics.io/",
  "Capistrano": "https://capistranorb.com/",
  "Ansible (deploy)": "https://www.ansible.com/",
  "Terraform (infra)": "https://www.terraform.io/",
  "serverless": "https://www.serverless.com/",
  "SST (serverless)": "https://sst.dev/",
  "LocalStack": "https://www.localstack.cloud/",
  "OpenTelemetry": "https://opentelemetry.io/",
  "Prometheus": "https://prometheus.io/",
  "Grafana Loki": "https://grafana.com/oss/loki/",
  "Jaeger": "https://www.jaegertracing.io/",
  "Zipkin": "https://zipkin.io/",
  "Sentry": "https://sentry.io/",
  "Datadog": "https://www.datadoghq.com/",
  "New Relic": "https://newrelic.com/",
  "Zabbix": "https://www.zabbix.com/",
  "Elastic APM": "https://www.elastic.co/observability/application-performance-monitoring",
  "LangSmith": "https://www.langchain.com/langsmith",
  "Weights & Biases": "https://wandb.ai/",
  "MLflow": "https://mlflow.org/",
  "Airflow": "https://airflow.apache.org/",
  "Prefect": "https://www.prefect.io/",
  "Dagster": "https://dagster.io/",
  "Celery": "https://docs.celeryq.dev/",
  "RabbitMQ (broker)": "https://www.rabbitmq.com/",
  "Kafka (broker)": "https://kafka.apache.org/",
  "Redis (broker)": "https://redis.io/",
  "dart analyze": "https://dart.dev/tools/dart-analyze",
  "zig build": "https://ziglang.org/learn/build-system/",
  "Zap": "https://github.com/zigzap/zap",
  "Zig build test": "https://ziglang.org/learn/build-system/",
  "RAD Server": "https://www.embarcadero.com/products/rad-server",
  "Custom LLM wrappers": "https://platform.openai.com/docs/api-reference",
  "Boot": "https://boot-clj.github.io/",
  "Babashka tasks": "https://book.babashka.org/#tasks",
  "Ring": "https://github.com/ring-clojure/ring",
  "Pedestal": "https://pedestal.io/",
  "Weeder": "https://github.com/ocharles/weeder",
  "MSDeploy": "https://learn.microsoft.com/iis/publish/using-web-deploy/introduction-to-web-deploy",
  "Azure SQL": "https://azure.microsoft.com/products/azure-sql/database/",
  "SSRS Reports": "https://learn.microsoft.com/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports",
  "FoxBin2Prg": "https://github.com/fdbozzo/foxbin2prg",
  "Stonefield Query": "https://stonefieldquery.com/",
  "Code References": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Python bridge for AI": "https://www.python.org/",
  "Ollama HTTP client": "https://ollama.com/",
  "Shared Windows Hosting": "https://www.smarterasp.net/",
  "(kurasi belum diisi)": "https://github.com/topics/awesome-list",
  "PowerShell deploy": "https://learn.microsoft.com/powershell/",
  "IIS ISAPI": "https://learn.microsoft.com/iis/",
  "Windows Script Host": "https://learn.microsoft.com/windows-server/administration/windows-commands/wscript",
  "Bun build": "https://bun.sh/docs/bundler",
  "Bookshelf.js": "https://bookshelfjs.org/",
  "Waterline": "https://waterlinejs.org/",
  "NW.js": "https://nwjs.io/",
  "Sciter.js": "https://sciter.com/",
  "DeskGap": "https://deskgap.com/",
  "Volt Dashboard": "https://demo.themesberg.com/volt/",
  "Star Admin": "https://www.bootstrapdash.com/product/star-admin-free",
  "ArchitectUI": "https://architectui.com/",
  "Material Dashboard": "https://www.creative-tim.com/product/material-dashboard",
  "Jasmine": "https://jasmine.github.io/",
  "AVA": "https://github.com/avajs/ava",
  "JSHint": "https://jshint.com/",
  "SonarJS": "https://github.com/SonarSource/SonarJS",
  "Rome (legacy)": "https://github.com/rome/tools",
  "Botpress": "https://botpress.com/",
  "setuptools": "https://setuptools.pypa.io/",
  "Hatchling": "https://hatch.pypa.io/latest/config/build/",
  "Flit": "https://flit.pypa.io/",
  "PDM build": "https://pdm-project.org/",
  "MesonPy": "https://mesonbuild.com/meson-python/",
  "scikit-build": "https://scikit-build.readthedocs.io/",
  "Pyramid": "https://trypyramid.com/",
  "aiohttp": "https://docs.aiohttp.org/",
  "Bottle": "https://bottlepy.org/",
  "Pony ORM": "https://ponyorm.org/",
  "Piccolo": "https://piccolo-orm.com/",
  "GINO": "https://python-gino.org/",
  "Ormar": "https://collerek.github.io/ormar/",
  "Beanie": "https://beanie-odm.dev/",
  "wxPython": "https://wxpython.org/",
  "Flet": "https://flet.dev/",
  "Dear PyGui": "https://dearpygui.readthedocs.io/",
  "PyGObject (GTK)": "https://pygobject.gnome.org/",
  "BeeWare (Toga)": "https://beeware.org/",
  "Toga": "https://toga.readthedocs.io/",
  "FastHTML": "https://fastht.ml/",
  "Dash": "https://dash.plotly.com/",
  "Streamlit": "https://streamlit.io/",
  "Gradio": "https://www.gradio.app/",
  "SQLAlchemy Core": "https://docs.sqlalchemy.org/en/20/core/",
  "Playwright (Python)": "https://playwright.dev/python/",
  "Locust": "https://locust.io/",
  "Behave": "https://behave.readthedocs.io/",
  "Nox": "https://nox.thea.codes/",
  "coverage.py": "https://coverage.readthedocs.io/",
  "Pyright (type check)": "https://github.com/microsoft/pyright",
  "OpenCV": "https://opencv.org/",
  "Pillow": "https://python-pillow.org/",
  "SQLAdmin": "https://aminalaee.dev/sqladmin/",
  "ReactPy": "https://reactpy.dev/",
  "NiceGUI": "https://nicegui.io/",
  "Solara": "https://solara.dev/",
  "Reflex": "https://reflex.dev/",
  "Django REST framework": "https://www.django-rest-framework.org/",
  "Connexion": "https://connexion.readthedocs.io/",
  "CherryPy": "https://cherrypy.dev/",
  "web2py": "http://www.web2py.com/",
  "Masonite": "https://docs.masoniteproject.com/",
  "Pathlib / os / io": "https://docs.python.org/3/library/pathlib.html",
  "TkEasyGUI": "https://github.com/kujirahand/tkeasygui-python",
  "Oracle ADB": "https://www.oracle.com/autonomous-database/",
  "PyWebview": "https://pywebview.flowrl.com/",
  "C++/CLI interop": "https://learn.microsoft.com/cpp/dotnet/dotnet-programming-with-cpp-cli-visual-cpp",
  "IronPython (interop)": "https://ironpython.net/",
  "PyO3": "https://pyo3.rs/",
  "AutoGen (Python)": "https://microsoft.github.io/autogen/",
  "OpenAI Python SDK": "https://github.com/openai/openai-python",
  "LiteLLM": "https://www.litellm.ai/",
  "Unsloth": "https://unsloth.ai/",
  "BentoML": "https://www.bentoml.com/",
  "Ray Serve": "https://docs.ray.io/en/latest/serve/index.html",
  "Modal": "https://modal.com/",
  "Poetry build": "https://python-poetry.org/",
  "Cython build": "https://cython.org/",
  "CustomTkinter": "https://customtkinter.tomschimansky.com/",
  "Brython": "https://brython.info/",
  "Pyston": "https://www.pyston.org/",
  "Jet Admin": "https://github.com/geex-arts/django-jet",
  "django-jazzmin": "https://github.com/farridav/django-jazzmin",
  "Flask-Admin": "https://flask-admin.readthedocs.io/",
  "FastAPI Admin": "https://github.com/fastapi-admin/fastapi-admin",
  "Appsmith (Python API)": "https://www.appsmith.com/",
  "Dash by Plotly": "https://dash.plotly.com/",
  "autopep8": "https://pypi.org/project/autopep8/",
  "pydocstyle": "https://www.pydocstyle.org/",
  "OpenAI Agents SDK": "https://github.com/openai/openai-agents-python",
  "PythonAnywhere": "https://www.pythonanywhere.com/",
  "Javac": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
  "Shade Plugin": "https://maven.apache.org/plugins/maven-shade-plugin/",
  "ProGuard": "https://www.guardsquare.com/proguard",
  "Spring Boot Maven Plugin": "https://docs.spring.io/spring-boot/maven-plugin/",
  "Jakarta EE": "https://jakarta.ee/",
  "Vert.x": "https://vertx.io/",
  "Dropwizard": "https://www.dropwizard.io/",
  "Helidon": "https://helidon.io/",
  "Struts": "https://struts.apache.org/",
  "Ebean": "https://ebean.io/",
  "QueryDSL": "https://querydsl.com/",
  "Apache Cayenne": "https://cayenne.apache.org/",
  "JDBI": "https://jdbi.org/",
  "ActiveJDBC": "https://javalite.io/activejdbc",
  "SWT": "https://www.eclipse.org/swt/",
  "AWT": "https://docs.oracle.com/javase/tutorial/awt/",
  "Apache Pivot": "https://pivot.apache.org/",
  "Griffon": "http://griffon-framework.org/",
  "Lanterna": "https://github.com/mabe02/lanterna",
  "JetBrains Compose Desktop": "https://www.jetbrains.com/compose-multiplatform/",
  "SWT/JFace": "https://wiki.eclipse.org/JFace",
  "Liberica JDK": "https://bell-sw.com/libericajdk/",
  "IBM Semeru": "https://developer.ibm.com/languages/java/semeru-runtimes/",
  "Microsoft Build of OpenJDK": "https://www.microsoft.com/openjdk",
  "Vaadin Dashboard": "https://vaadin.com/",
  "Vaadin": "https://vaadin.com/",
  "AdminFaces": "https://adminfaces.github.io/site/",
  "JHipster Admin": "https://www.jhipster.tech/",
  "Broadleaf Admin": "https://www.broadleafcommerce.com/",
  "Apache Superset (embed)": "https://superset.apache.org/",
  "Apache Superset": "https://superset.apache.org/",
  "Light Admin": "https://github.com/la-team/light-admin",
  "OpenXava": "https://www.openxava.org/",
  "Blossom": "https://github.com/mgautierfr/blossom",
  "Keycloak Admin (Java)": "https://www.keycloak.org/",
  "Cucumber-JVM": "https://github.com/cucumber/cucumber-jvm",
  "REST Assured": "https://rest-assured.io/",
  "NullAway": "https://github.com/uber/NullAway",
  "Google Java Format": "https://github.com/google/google-java-format",
  "JaCoCo": "https://www.jacoco.org/jacoco/",
  "LangChain4j": "https://docs.langchain4j.dev/",
  "Spring AI": "https://spring.io/projects/spring-ai",
  "Deeplearning4j Agents": "https://deeplearning4j.konduit.ai/",
  "Embabel": "https://github.com/embabel/embabel-agent",
  "JADE": "https://jade.tilab.com/",
  "Camel AI (Java)": "https://github.com/camel-ai/camel",
  "OpenAI Java SDK (agents)": "https://github.com/openai/openai-java",
  "Quarkus LangChain4j": "https://docs.quarkiverse.io/quarkus-langchain4j/dev/index.html",
  "Red Hat OpenShift": "https://www.redhat.com/en/technologies/cloud-computing/openshift",
  "Cloud Foundry": "https://www.cloudfoundry.org/",
  "JDK (javac)": "https://openjdk.org/",
  "FAKE": "https://fake.build/",
  "Psake": "https://github.com/psake/psake",
  "Minimal APIs": "https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis",
  "Carter": "https://github.com/CarterCommunity/Carter",
  "Umbraco": "https://umbraco.com/",
  "Orchard Core": "https://orchardcore.net/",
  "RepoDB": "https://repodb.net/",
  "Marten": "https://martendb.io/",
  "ServiceStack.OrmLite": "https://github.com/ServiceStack/ServiceStack.OrmLite",
  "Massive": "https://github.com/FransBouma/Massive",
  "Azure Cosmos DB": "https://azure.microsoft.com/products/cosmos-db",
  "Avalonia UI": "https://avaloniaui.net/",
  "Uno Platform": "https://platform.uno/",
  "Eto.Forms": "https://github.com/picoe/Eto",
  "Blazor Hybrid": "https://learn.microsoft.com/aspnet/core/blazor/hybrid/",
  "Prism (WPF)": "https://prismlibrary.com/",
  "Unity Runtime": "https://unity.com/",
  "Blazor WebAssembly": "https://learn.microsoft.com/aspnet/core/blazor/hosting-models#blazor-webassembly",
  ".NET Framework CLR": "https://learn.microsoft.com/dotnet/framework/",
  "CoreRT": "https://github.com/dotnet/corert",
  "Silverlight (legacy)": "https://learn.microsoft.com/lifecycle/products/silverlight-5",
  "MudBlazor Admin": "https://mudblazor.com/",
  "Radzen Blazor": "https://blazor.radzen.com/",
  "Ant Design Blazor": "https://antblazor.com/",
  "Blazorise Admin": "https://blazorise.com/",
  "AspNetCoreHero Boilerplate": "https://github.com/aspnetcorehero/Boilerplate",
  "SmartAdmin (.NET)": "https://www.gotbootstrap.com/themes/smartadmin/",
  "Bootstrap Admin (MVC)": "https://getbootstrap.com/",
  "Bogus": "https://github.com/bchavez/Bogus",
  "BenchmarkDotNet": "https://benchmarkdotnet.org/",
  "CSharpier": "https://csharpier.com/",
  "Meziantou.Analyzer": "https://github.com/meziantou/Meziantou.Analyzer",
  "Kernel Memory": "https://github.com/microsoft/kernel-memory",
  "Orleans (agent systems)": "https://learn.microsoft.com/dotnet/orleans/",
  "PromptFlow (C#)": "https://microsoft.github.io/promptflow/",
  "tsc": "https://www.typescriptlang.org/",
  "tRPC": "https://trpc.io/",
  "Hono": "https://hono.dev/",
  "AdonisJS": "https://adonisjs.com/",
  "SolidStart": "https://start.solidjs.com/",
  "Typegoose": "https://typegoose.github.io/typegoose/",
  "Remult": "https://remult.dev/",
  "NativeScript": "https://nativescript.org/",
  "Ionic + Capacitor": "https://ionicframework.com/",
  "Electrobun": "https://github.com/blackboardsh/electrobun",
  "Vercel Edge Runtime": "https://edge-runtime.vercel.app/",
  "shadcn/ui Dashboard": "https://ui.shadcn.com/examples/dashboard",
  "Tremor": "https://www.tremor.so/",
  "NextAdmin": "https://nextadmin.co/",
  "Vercel Dashboard Template": "https://vercel.com/templates/next.js/admin-dashboard-tailwind-postgres-react-nextjs",
  "OpenStatus Dashboard": "https://www.openstatus.dev/",
  "Storybook Test": "https://storybook.js.org/docs/writing-tests",
  "Supertest": "https://github.com/ladjs/supertest",
  "Testcontainers": "https://testcontainers.com/",
  "tsc --noEmit": "https://www.typescriptlang.org/docs/handbook/compiler-options.html",
  "SonarTS": "https://github.com/SonarSource/SonarTS",
  "go build": "https://pkg.go.dev/cmd/go#hdr-Compile_packages_and_dependencies",
  "go install": "https://pkg.go.dev/cmd/go#hdr-Compile_and_install_packages_and_dependencies",
  "Mage": "https://magefile.org/",
  "Task (go-task)": "https://taskfile.dev/",
  "Air (live reload)": "https://github.com/air-verse/air",
  "Wire": "https://github.com/google/wire",
  "Goreleaser": "https://goreleaser.com/",
  "ko": "https://ko.build/",
  "Chi": "https://go-chi.io/",
  "Beego": "https://github.com/beego/beego",
  "Revel": "https://revel.github.io/",
  "Buffalo": "https://gobuffalo.io/",
  "Hertz": "https://www.cloudwego.io/docs/hertz/",
  "sqlboiler": "https://github.com/volatiletech/sqlboiler",
  "pgx": "https://github.com/jackc/pgx",
  "bun (Go ORM)": "https://bun.uptrace.dev/",
  "upper/db": "https://upper.io/v4/",
  "go-admin": "https://github.com/GoAdminGroup/go-admin",
  "AdminLTE (Go)": "https://adminlte.io/",
  "Wails + React Admin": "https://wails.io/",
  "ginkgo CLI": "https://onsi.github.io/ginkgo/",
  "gotestsum": "https://github.com/gotestyourself/gotestsum",
  "httptest": "https://pkg.go.dev/net/http/httptest",
  "gomock": "https://github.com/uber-go/mock",
  "revive": "https://revive.run/",
  "errcheck": "https://github.com/kisielk/errcheck",
  "gosec": "https://github.com/securego/gosec",
  "LangChainGo": "https://github.com/tmc/langchaingo",
  "Genkit Go": "https://firebase.google.com/docs/genkit-go/get-started-go",
  "Eino": "https://github.com/cloudwego/eino",
  "LocalAI": "https://localai.io/",
  "Ollama Go SDK": "https://github.com/ollama/ollama/tree/main/api",
  "Rust (Cargo)": "https://doc.rust-lang.org/cargo/",
  "Cargo workspaces": "https://doc.rust-lang.org/book/ch14-03-cargo-workspaces.html",
  "cargo-make": "https://sagiegurari.github.io/cargo-make/",
  "just": "https://just.systems/",
  "Trunk": "https://trunkrs.dev/",
  "cross": "https://github.com/cross-rs/cross",
  "wasm-pack": "https://rustwasm.github.io/wasm-pack/",
  "maturin": "https://www.maturin.rs/",
  "Salvo": "https://salvo.rs/",
  "Poem": "https://github.com/poem-web/poem",
  "Tonic": "https://github.com/hyperium/tonic",
  "Tide": "https://github.com/http-rs/tide",
  "tokio-postgres": "https://docs.rs/tokio-postgres/",
  "redis-rs": "https://docs.rs/redis/",
  "mongodb (Rust)": "https://docs.rs/mongodb/",
  "Seaography": "https://github.com/SeaQL/seaography",
  "SeaORM Pro": "https://www.sea-ql.org/sea-orm-pro/",
  "RustDesk Admin (self-hosted)": "https://rustdesk.com/",
  "Leptos Admin (custom)": "https://leptos.dev/",
  "cargo-nextest": "https://nexte.st/",
  "mockall": "https://docs.rs/mockall/",
  "insta": "https://insta.rs/",
  "tarpaulin": "https://github.com/xd009642/tarpaulin",
  "clippy": "https://doc.rust-lang.org/clippy/",
  "rust-analyzer": "https://rust-analyzer.github.io/",
  "kani": "https://model-checking.github.io/kani/",
  "Rig": "https://rig.rs/",
  "AutoAgents": "https://github.com/liquidos-ai/AutoAgents",
  "LangChain Rust": "https://github.com/Abraxas-365/langchain-rust",
  "Candle": "https://github.com/huggingface/candle",
  "Shuttle": "https://www.shuttle.dev/",
  "cargo test (built-in)": "https://doc.rust-lang.org/cargo/commands/cargo-test.html",
  "PHP": "https://www.php.net/",
  "Phive": "https://phar.io/",
  "PHPUnit (phar)": "https://phpunit.de/",
  "Phing": "https://www.phing.info/",
  "Robo": "https://robo.li/",
  "Box (PHAR)": "https://github.com/box-project/box",
  "Laravel Zero": "https://laravel-zero.com/",
  "CodeIgniter": "https://codeigniter.com/",
  "Yii": "https://www.yiiframework.com/",
  "Laminas": "https://getlaminas.org/",
  "Slim": "https://www.slimframework.com/",
  "CakePHP": "https://cakephp.org/",
  "Spiral": "https://spiral.dev/",
  "PHPixie": "https://phpixie.com/",
  "Propel": "http://propelorm.org/",
  "RedBeanPHP": "https://redbeanphp.com/",
  "Medoo": "https://medoo.in/",
  "Yii Admin": "https://www.yiiframework.com/",
  "Backpack for Laravel": "https://backpackforlaravel.com/",
  "Voyager": "https://voyager.devdojo.com/",
  "MoonShine": "https://getmoonshine.app/",
  "PHPSpec": "https://phpspec.net/",
  "PsySH": "https://psysh.org/",
  "Infection (mutation testing)": "https://infection.github.io/",
  "Rector": "https://getrector.com/",
  "PHPMD": "https://phpmd.org/",
  "Laravel Pint": "https://laravel.com/docs/pint",
  "Larastan": "https://github.com/larastan/larastan",
  "PHPInsights": "https://phpinsights.com/",
  "LLPhant": "https://llphant.io/",
  "OpenAI PHP": "https://github.com/openai-php/client",
  "Symfony AI": "https://symfony.com/doc/current/ai.html",
  "Neuron AI": "https://github.com/inspector-apm/neuron-ai",
  "Rubinius": "https://rubinius.com/",
  "mruby": "https://mruby.org/",
  "mruby (embedded)": "https://mruby.org/",
  "Puma (built-in)": "https://puma.io/",
  "Rack (interface)": "https://rack.github.io/",
  "Hanami": "https://hanamirb.org/",
  "Roda": "https://roda.jeremyevans.net/",
  "Padrino": "http://padrinorb.com/",
  "Trailblazer": "https://trailblazer.to/",
  "Cuba": "https://cuba.is/",
  "DataMapper": "https://datamapper.org/",
  "ROM": "https://rom-rb.org/",
  "Mongoid": "https://www.mongodb.com/docs/mongoid/current/",
  "Ohm": "https://ohm.keyvalue.org/",
  "Rails Admin (gem)": "https://github.com/railsadminteam/rails_admin",
  "ActiveAdmin (Ruby)": "https://activeadmin.info/",
  "Administrate": "https://administrate-demo.herokuapp.com/",
  "Trestle": "https://trestle.io/",
  "Avo": "https://avohq.io/",
  "RSpec (test)": "https://rspec.info/",
  "shoulda-matchers": "https://github.com/thoughtbot/shoulda-matchers",
  "factory_bot": "https://github.com/thoughtbot/factory_bot",
  "SimpleCov": "https://github.com/simplecov-ruby/simplecov",
  "Sorbet": "https://sorbet.org/",
  "Steep": "https://github.com/soutaro/steep",
  "Ruby LSP": "https://shopify.github.io/ruby-lsp/",
  "LangChain.rb": "https://github.com/andreibondarev/langchainrb",
  "ruby-openai": "https://github.com/alexrudall/ruby-openai",
  "Kamal": "https://kamal-deploy.org/",
  "Dokku (Ruby)": "https://dokku.com/",
  "Knip": "https://knip.dev/",
  "Turborepo CI": "https://turbo.build/repo",
  "Nx Cloud": "https://nx.app/",
  "Model Context Protocol SDK": "https://modelcontextprotocol.io/",
  "CopilotKit": "https://www.copilotkit.ai/",
  "VoltAgent": "https://github.com/VoltAgent/voltagent",
  "AgentGPT (TS)": "https://github.com/reworkd/AgentGPT",
  "Azure Static Web Apps": "https://azure.microsoft.com/products/app-service/static",
  "dep (legacy)": "https://github.com/golang/dep",
  "Glide (legacy)": "https://github.com/Masterminds/glide",
  "gvm (tooling)": "https://github.com/moovweb/gvm",
  "asdf-go (tooling)": "https://github.com/asdf-community/asdf-golang",
  "Task": "https://taskfile.dev/",
  "Goreleaser Pro": "https://goreleaser.com/pro/",
  "Earthly": "https://earthly.dev/",
  "Dagger (Go)": "https://dagger.io/",
  "Dagger": "https://dagger.io/",
  "Iris": "https://www.iris-go.com/",
  "Gorilla Mux": "https://github.com/gorilla/mux",
  "XORM": "https://xorm.io/",
  "Beego ORM": "https://github.com/beego/beego",
  "Jet": "https://github.com/go-jet/jet",
  "BadgerDB": "https://github.com/dgraph-io/badger",
  "Gio UI": "https://gioui.org/",
  "Walk (Windows)": "https://github.com/lxn/walk",
  "gotk3 (GTK)": "https://github.com/gotk3/gotk3",
  "Qt for Go (therecipe)": "https://github.com/therecipe/qt",
  "Lorca": "https://github.com/zserge/lorca",
  "webview": "https://github.com/webview/webview",
  "go-astilectron": "https://github.com/asticode/go-astilectron",
  "Cogent Core": "https://www.cogentcore.org/core",
  "gVisor (sandbox)": "https://gvisor.dev/",
  "Yaegi (interpreter)": "https://github.com/traefik/yaegi",
  "GopherJS": "https://github.com/gopherjs/gopherjs",
  "WASM (Go)": "https://github.com/golang/go/wiki/WebAssembly",
  "gollvm (LLVM)": "https://go.googlesource.com/gollvm/",
  "gccgo": "https://go.dev/doc/install/gccgo",
  "Go on Google Cloud Run": "https://cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-go-service",
  "AWS Lambda Go": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-golang.html",
  "GoAdmin": "https://www.go-admin.cn/",
  "PocketBase Admin": "https://pocketbase.io/",
  "Gatus Dashboard": "https://gatus.io/",
  "Minio Console": "https://min.io/",
  "Portainer": "https://www.portainer.io/",
  "pgAdmin (concept)": "https://www.pgadmin.org/",
  "Qor Admin": "https://github.com/qor/admin",
  "Gomega": "https://onsi.github.io/gomega/",
  "Vegeta": "https://github.com/tsenart/vegeta",
  "ineffassign": "https://github.com/gordonklaus/ineffassign",
  "nilaway": "https://github.com/uber-go/nilaway",
  "goimports": "https://pkg.go.dev/golang.org/x/tools/cmd/goimports",
  "Tekton": "https://tekton.dev/",
  "Google ADK (Go)": "https://github.com/google/adk-go",
  "Go-OpenAI (agents)": "https://github.com/sashabaranov/go-openai",
  "Jetify AI SDK (Go)": "https://github.com/jetify-com/ai",
  "Agent (Go SDK)": "https://github.com/nlpodyssey/agents",
  "mcp-go": "https://github.com/mark3labs/mcp-go",
  "Go toolchain (go)": "https://go.dev/dl/",
  "net/http": "https://pkg.go.dev/net/http",
  "cargo-workspaces": "https://github.com/pksunkara/cargo-workspaces",
  "sccache": "https://github.com/mozilla/sccache",
  "cargo build": "https://doc.rust-lang.org/cargo/commands/cargo-build.html",
  "Loco": "https://loco.rs/",
  "Dioxus Fullstack": "https://dioxuslabs.com/learn/0.6/essentials/fullstack/",
  "Prisma Client Rust": "https://prisma.brendonovich.dev/",
  "rbatis": "https://github.com/rbatis/rbatis",
  "SeaQuery": "https://github.com/SeaQL/sea-query",
  "Cornucopia": "https://github.com/cornucopia-rs/cornucopia",
  "Tokio Postgres": "https://docs.rs/tokio-postgres/",
  "Sled (embedded)": "https://github.com/spacejam/sled",
  "Slint": "https://slint.dev/",
  "GTK-rs": "https://gtk-rs.org/",
  "FLTK-rs": "https://github.com/fltk-rs/fltk-rs",
  "Relm4": "https://relm4.org/",
  "Makepad": "https://github.com/makepad/makepad",
  "Native (LLVM)": "https://llvm.org/",
  "smol": "https://github.com/smol-rs/smol",
  "WASM (wasmtime)": "https://wasmtime.dev/",
  "Embassy (embedded)": "https://embassy.dev/",
  "Actix runtime": "https://actix.rs/",
  "Mio": "https://github.com/tokio-rs/mio",
  "Rust on AWS Lambda": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-rust.html",
  "Tauri Admin Template": "https://tauri.app/",
  "Dioxus Dashboard Starter": "https://dioxuslabs.com/",
  "Leptos Admin (starter)": "https://leptos.dev/",
  "Rust Admin (SeaORM)": "https://www.sea-ql.org/SeaORM/",
  "Actix Admin examples": "https://actix.rs/",
  "Yew Admin Template": "https://yew.rs/",
  "Console-rs based": "https://github.com/console-rs/console",
  "Ratatui (TUI dashboard)": "https://ratatui.rs/",
  "Salvo Admin": "https://salvo.rs/",
  "Tokio Test": "https://docs.rs/tokio/latest/tokio/attr.test.html",
  "Nextest": "https://nexte.st/",
  "Wasmtime tests": "https://wasmtime.dev/",
  "cargo-deny": "https://embarkstudios.github.io/cargo-deny/",
  "rust-analyzer checks": "https://rust-analyzer.github.io/",
  "cargo-semver-checks": "https://github.com/obi1kenobi/cargo-semver-checks",
  "Miri": "https://github.com/rust-lang/miri",
  "taplo": "https://taplo.tamasfe.dev/",
  "cargo-release": "https://github.com/crate-ci/cargo-release",
  "praisonai-rs": "https://github.com/MervinPraison/PraisonAI",
  "mcp-rust-sdk": "https://github.com/modelcontextprotocol/rust-sdk",
  "async-openai (agents)": "https://github.com/64bit/async-openai",
  "llm-chain": "https://github.com/sobelio/llm-chain",
  "Burn (ML agents)": "https://burn.dev/",
  "Pickle": "https://github.com/FriendsOfPHP/pickle",
  "Satis": "https://github.com/composer/satis",
  "Private Packagist": "https://packagist.com/",
  "Pie (PHP Installer)": "https://github.com/php/pie",
  "PHPBrew (tooling)": "https://github.com/phpbrew/phpbrew",
  "Composer scripts": "https://getcomposer.org/doc/articles/scripts.md",
  "Laravel Mix": "https://laravel-mix.com/",
  "PHPUnit build flow": "https://phpunit.de/",
  "Yii2": "https://www.yiiframework.com/",
  "Phalcon": "https://phalcon.io/",
  "FuelPHP": "https://fuelphp.com/",
  "Leaf PHP": "https://leafphp.dev/",
  "CakePHP ORM": "https://book.cakephp.org/orm/",
  "Yii ActiveRecord": "https://www.yiiframework.com/doc/guide/2.0/en/db-active-record",
  "Idiorm": "https://idiorm.readthedocs.io/",
  "Atlas ORM": "https://atlasphp.io/",
  "NativePHP": "https://nativephp.com/",
  "PHP Desktop": "https://github.com/cztomczak/phpdesktop",
  "GTK PHP (php-gtk)": "https://github.com/php/php-gtk",
  "WinBinder": "https://github.com/wagy/WinBinder",
  "PHP-GTK3": "https://github.com/scorninpc/php-gtk3",
  "wxPHP": "https://github.com/wxphp/wxphp",
  "DevelNext (legacy)": "https://github.com/jphp-group/develnext",
  "Laravel Desktop (NativePHP)": "https://nativephp.com/",
  "PHP-CLI": "https://www.php.net/manual/en/features.commandline.php",
  "ReactPHP": "https://reactphp.org/",
  "Laravel Octane": "https://laravel.com/docs/octane",
  "HHVM (legacy)": "https://hhvm.com/",
  "Workerman": "https://github.com/walkor/workerman",
  "Laravel Nova": "https://nova.laravel.com/",
  "Orchid": "https://orchid.software/",
  "Craft CMS Control Panel": "https://craftcms.com/",
  "Statamic CP": "https://statamic.com/",
  "Mockery": "https://github.com/mockery/mockery",
  "Laravel Dusk": "https://laravel.com/docs/dusk",
  "Infection (mutation)": "https://infection.github.io/",
  "PHP-CS-Fixer": "https://cs.symfony.com/",
  "PHP Insights": "https://phpinsights.com/",
  "Pint": "https://laravel.com/docs/pint",
  "EasyCodingStandard": "https://github.com/easy-coding-standard/easy-coding-standard",
  "Buddy": "https://funcool.github.io/buddy-auth/latest/",
  "Envoyer": "https://envoyer.io/",
  "LangChain PHP": "https://github.com/theodo-group/LLPhant",
  "Laravel AI SDK": "https://github.com/laravel/ai",
  "Prism (Laravel)": "https://prismphp.com/",
  "PHP-ML (agent workflows)": "https://php-ml.readthedocs.io/",
  "AutoGPT-PHP": "https://github.com/jean-moulinette/autogpt-php",
  "LLM Agents PHP": "https://github.com/llm-agents-php/agents",
  "Laravel Forge": "https://forge.laravel.com/",
  "Laravel Vapor": "https://vapor.laravel.com/",
  "PHP CLI": "https://www.php.net/manual/en/features.commandline.php",
  "asdf-ruby": "https://github.com/asdf-vm/asdf-ruby",
  "chruby": "https://github.com/postmodern/chruby",
  "Conservative Update": "https://bundler.io/",
  "gemstash": "https://github.com/rubygems/gemstash",
  "Rake": "https://ruby.github.io/rake/",
  "RubyGems build": "https://guides.rubygems.org/",
  "Rails assets pipeline": "https://guides.rubyonrails.org/asset_pipeline.html",
  "Propshaft": "https://github.com/rails/propshaft",
  "Sprockets": "https://github.com/rails/sprockets",
  "esbuild-rails": "https://github.com/rails/jsbundling-rails",
  "Thor": "https://github.com/rails/thor",
  "Camping": "https://camping.github.io/camping.io/",
  "Ramaze": "http://ramaze.net/",
  "Hanami::Model": "https://hanamirb.org/",
  "NoBrainer": "http://nobrainer.io/",
  "Redis-Objects": "https://github.com/nateware/redis-objects",
  "Neo4j.rb": "https://neo4jrb.io/",
  "Shoes": "https://shoesrb.com/",
  "Glimmer DSL for LibUI": "https://github.com/AndyObtiva/glimmer-dsl-libui",
  "Tk (Ruby)": "https://github.com/ruby/tk",
  "RubyMotion": "http://www.rubymotion.com/",
  "GTK3 (Ruby-GNOME)": "https://ruby-gnome.github.io/",
  "QtRuby": "https://github.com/KDE/qtruby",
  "FXRuby": "https://github.com/larskanis/fxruby",
  "JRubyFX": "https://github.com/jruby/jrubyfx",
  "Glimmer DSL for SWT": "https://github.com/AndyObtiva/glimmer-dsl-swt",
  "DragonRuby GTK": "https://dragonruby.org/",
  "Artichoke Ruby": "https://www.artichokeruby.org/",
  "Opal (JS)": "https://opalrb.com/",
  "Natalie": "https://natalie-lang.org/",
  "YJIT (in CRuby)": "https://github.com/ruby/ruby/blob/master/doc/yjit/yjit.md",
  "Ruby WASM": "https://github.com/ruby/ruby.wasm",
  "Motor Admin": "https://www.getmotoradmin.com/",
  "Hotwire Admin": "https://hotwired.dev/",
  "Forest Admin (Rails)": "https://www.forestadmin.com/",
  "Typus": "https://github.com/typus/typus",
  "Solidus Admin": "https://solidus.io/",
  "FactoryBot": "https://github.com/thoughtbot/factory_bot",
  "VCR": "https://github.com/vcr/vcr",
  "Shoulda Matchers": "https://github.com/thoughtbot/shoulda-matchers",
  "ERB Lint": "https://github.com/Shopify/erb_lint",
  "Fasterer": "https://github.com/DamirSvrtan/fasterer",
  "ruby-lint": "https://github.com/YorickPeterse/ruby-lint",
  "CodeShip": "https://www.cloudbees.com/products/codeship",
  "RubyLLM": "https://rubyllm.com/",
  "Boxcars": "https://github.com/BoxcarsAI/boxcars",
  "Sublayer": "https://sublayer.com/",
  "ActionMCP": "https://github.com/seuros/action_mcp",
  "LLM.rb": "https://github.com/llmrb/llm",
  "AIA": "https://github.com/MadBomber/aia",
  "Instruct (Ruby)": "https://github.com/instruct-rb/instruct",
  "Regent": "https://github.com/alchaplinsky/regent",
  "OpenAI Ruby (agents)": "https://github.com/alexrudall/ruby-openai",
  "Cleavr": "https://cleavr.io/",
  "CRuby": "https://www.ruby-lang.org/",
  "RubyGems": "https://rubygems.org/",
  "JetBrains Space Packages": "https://www.jetbrains.com/space/",
  "Kotlin Multiplatform": "https://kotlinlang.org/docs/multiplatform.html",
  "Version Catalogs": "https://docs.gradle.org/current/userguide/version_catalogs.html",
  "Gradle Wrapper": "https://docs.gradle.org/current/userguide/gradle_wrapper.html",
  "ShadowJar": "https://github.com/GradleUp/shadow",
  "Detekt Gradle": "https://detekt.dev/docs/gettingstarted/gradle/",
  "Http4k": "https://www.http4k.org/",
  "Jooby": "https://jooby.io/",
  "Kweb": "https://kweb.io/",
  "Ktorm": "https://www.ktorm.org/",
  "Room (Android)": "https://developer.android.com/training/data-storage/room",
  "Komapper": "https://www.komapper.org/",
  "Krush": "https://github.com/TouK/krush",
  "ObjectiveSQL": "https://github.com/braisdom/ObjectiveSql",
  "TornadoFX": "https://tornadofx.io/",
  "Compose Desktop": "https://www.jetbrains.com/lp/compose-multiplatform/",
  "Skiko": "https://github.com/JetBrains/skiko",
  "Jewel (JetBrains)": "https://github.com/JetBrains/jewel",
  "Kotlin Scripting": "https://kotlinlang.org/docs/custom-script-deps-tutorial.html",
  "Coroutines Runtime": "https://github.com/Kotlin/kotlinx.coroutines",
  "JetBrains Runtime": "https://github.com/JetBrains/JetBrainsRuntime",
  "Ktor Admin (starter)": "https://ktor.io/",
  "Vaadin Flow Dashboard": "https://vaadin.com/",
  "JetBrains Jewel UI": "https://github.com/JetBrains/jewel",
  "Kweb Dashboard": "https://kweb.io/",
  "Compose Admin Template": "https://www.jetbrains.com/compose-multiplatform/",
  "OpenAdmin (Ktor)": "https://ktor.io/",
  "CRUD Admin (Spring)": "https://spring.io/",
  "Espresso": "https://developer.android.com/training/testing/espresso",
  "Ktor Test": "https://ktor.io/docs/server-testing.html",
  "Turbine": "https://github.com/cashapp/turbine",
  "Robolectric": "https://robolectric.org/",
  "Strikt": "https://strikt.io/",
  "SonarKotlin": "https://github.com/SonarSource/sonar-kotlin",
  "Android Lint": "https://developer.android.com/studio/write/lint",
  "Konsist": "https://docs.konsist.lemonappdev.com/",
  "Diktat": "https://diktat.saveourtool.com/",
  "Qodana": "https://www.jetbrains.com/qodana/",
  "IntelliJ Inspections": "https://www.jetbrains.com/help/idea/code-inspection.html",
  "Koog": "https://github.com/JetBrains/koog",
  "Kotlin AI Agent SDK": "https://github.com/JetBrains/koog",
  "OpenAI Kotlin SDK": "https://github.com/aallam/openai-kotlin",
  "JetBrains AI SDK": "https://github.com/JetBrains/koog",
  "A2A4J": "https://github.com/a2a-ai/a2a4j",
  "AIAgents4j": "https://github.com/a2a-ai/a2a4j",
  "Arc (AI framework)": "https://github.com/eclipse-lmos/arc",
  "Firebase App Hosting": "https://firebase.google.com/docs/app-hosting",
  "Hunter": "https://github.com/cpp-pm/hunter",
  "xmake repo": "https://xmake.io/",
  "Buckaroo": "https://github.com/LoopPerfect/buckaroo",
  "Drogon": "https://drogon.org/",
  "Oat++": "https://oatpp.io/",
  "Pistache": "https://pistacheio.github.io/pistache/",
  "CppCMS": "http://cppcms.com/",
  "Wt": "https://www.webtoolkit.eu/wt",
  "Boost.Beast": "https://www.boost.org/doc/libs/release/libs/beast/",
  "Restbed": "https://github.com/Corvusoft/restbed",
  "userver": "https://userver.tech/",
  "ODB": "https://www.codesynthesis.com/products/odb/",
  "SOCI": "https://soci.sourceforge.net/",
  "sqlpp11": "https://github.com/rbock/sqlpp11",
  "Qt SQL": "https://doc.qt.io/qt-6/qtsql-index.html",
  "LiteSQL": "https://github.com/hughperkins/LiteSQL",
  "hiberlite": "https://github.com/paulftw/hiberlite",
  "TinyORM": "https://github.com/silverqx/TinyORM",
  "sqlgen": "https://github.com/getml/sqlgen",
  "mongocxx": "https://mongocxx.org/",
  "redis-plus-plus": "https://github.com/sewenew/redis-plus-plus",
  "LevelDB": "https://github.com/google/leveldb",
  "GTKmm": "https://gtkmm.gnome.org/",
  "Dear ImGui": "https://github.com/ocornut/imgui",
  "FLTK": "https://www.fltk.org/",
  "MFC": "https://learn.microsoft.com/cpp/mfc/mfc-desktop-applications",
  "CEF": "https://bitbucket.org/chromiumembedded/cef",
  "JUCE": "https://juce.com/",
  "Ultimate++": "https://www.ultimatepp.org/",
  "Nana": "https://github.com/cnjinhao/nana",
  "Intel oneAPI": "https://www.intel.com/content/www/us/en/developer/tools/oneapi/overview.html",
  "CUDA Runtime": "https://developer.nvidia.com/cuda-toolkit",
  "Cygwin": "https://www.cygwin.com/",
  "Android NDK": "https://developer.android.com/ndk",
  "WASM Runtime": "https://webassembly.org/",
  "Qt Dashboard": "https://www.qt.io/",
  "Wt Admin": "https://www.webtoolkit.eu/wt",
  "Drogon Admin (custom)": "https://drogon.org/",
  "ImGui Admin Panel": "https://github.com/ocornut/imgui",
  "Dear ImGui Bundle": "https://github.com/pthom/imgui_bundle",
  "NanoGUI Dashboard": "https://github.com/mitsuba-renderer/nanogui",
  "LVGL Dashboard": "https://lvgl.io/",
  "Metabase (embed)": "https://www.metabase.com/",
  "Custom C++ backend UI": "https://isocpp.org/",
  "CppUnit": "https://freedesktop.org/wiki/Software/cppunit/",
  "Google Benchmark": "https://github.com/google/benchmark",
  "Sanitizers": "https://github.com/google/sanitizers",
  "SonarQube C++": "https://www.sonarsource.com/products/sonarqube/",
  "cpplint": "https://github.com/cpplint/cpplint",
  "include-what-you-use": "https://include-what-you-use.org/",
  "PVS-Studio": "https://pvs-studio.com/",
  "CMakeLint": "https://github.com/cmake-lint/cmake-lint",
  "ReSharper C++": "https://www.jetbrains.com/resharper-cpp/",
  "ConanCenter CI": "https://conan.io/center",
  "Bazel Remote CI": "https://bazel.build/",
  "SonarCloud": "https://www.sonarsource.com/products/sonarcloud/",
  "ONNX Runtime C++": "https://onnxruntime.ai/",
  "TensorRT": "https://developer.nvidia.com/tensorrt",
  "OpenCV AI": "https://opencv.org/",
  "MLC LLM": "https://llm.mlc.ai/",
  "ggml ecosystem": "https://github.com/ggml-org/ggml",
  "MNN": "https://github.com/alibaba/MNN",
  "NCNN": "https://github.com/Tencent/ncnn",
  "LangChain C++ (community)": "https://github.com/tryAGI/LangChain",
  "Self-hosted (Linux/Windows)": "https://linuxhandbook.com/self-host/",
  "clib": "https://www.clibs.org/",
  "pkg-config": "https://www.freedesktop.org/wiki/Software/pkg-config/",
  "Apt/Yum (system)": "https://wiki.debian.org/Apt",
  "Buildroot packages": "https://buildroot.org/",
  "QMake": "https://doc.qt.io/qt-6/qmake-manual.html",
  "Onion": "https://github.com/davidmoreno/onion",
  "Kore.io": "https://kore.io/",
  "Facil.io": "https://facil.io/",
  "lwan": "https://github.com/lpereira/lwan",
  "H2O": "https://h2o.examp1e.net/",
  "Apache APR": "https://apr.apache.org/",
  "SQLite C API": "https://www.sqlite.org/c3ref/intro.html",
  "libpq": "https://www.postgresql.org/docs/current/libpq.html",
  "MySQL C API": "https://dev.mysql.com/doc/c-api/en/",
  "ODBC": "https://learn.microsoft.com/sql/odbc/microsoft-open-database-connectivity-odbc",
  "Hiredis": "https://github.com/redis/hiredis",
  "Oracle OCI": "https://www.oracle.com/database/technologies/appdev/oci.html",
  "unixODBC": "https://www.unixodbc.org/",
  "Redis C client": "https://github.com/redis/hiredis",
  "DuckDB C API": "https://duckdb.org/docs/api/c/overview",
  "Win32 API": "https://learn.microsoft.com/windows/win32/",
  "X11": "https://www.x.org/wiki/",
  "LVGL": "https://lvgl.io/",
  "IUP": "https://www.tecgraf.puc-rio.br/iup/",
  "Motif": "https://motif.ics.com/",
  "EFL": "https://www.enlightenment.org/",
  "Nuklear": "https://github.com/Immediate-Mode-UI/Nuklear",
  "raylib": "https://www.raylib.com/",
  "Musl": "https://musl.libc.org/",
  "glibc": "https://www.gnu.org/software/libc/",
  "Newlib": "https://sourceware.org/newlib/",
  "LVGL UI": "https://lvgl.io/",
  "ThingsBoard UI (C device)": "https://thingsboard.io/",
  "GTK Admin": "https://www.gtk.org/",
  "Web UI + C backend": "https://nginx.org/",
  "Embedded web dashboards": "https://lvgl.io/",
  "Netdata (C)": "https://www.netdata.cloud/",
  "Prometheus exporters": "https://prometheus.io/docs/instrumenting/exporters/",
  "Custom CGI dashboard": "https://datatracker.ietf.org/doc/html/rfc3875",
  "Busybox/httpd UI": "https://busybox.net/",
  "CUnit": "https://cunit.sourceforge.net/",
  "Unity (ThrowTheSwitch)": "https://www.throwtheswitch.org/unity",
  "Check": "https://libcheck.github.io/check/",
  "cmocka": "https://cmocka.org/",
  "MinUnit": "https://jera.com/techinfo/jtns/jtn002",
  "AceUnit": "https://aceunit.sourceforge.net/",
  "PC-lint": "https://pclintplus.com/",
  "Splint (legacy)": "https://splint.org/",
  "Cppcheck (C mode)": "https://cppcheck.sourceforge.io/",
  "Frama-C": "https://frama-c.com/",
  "clang-analyzer": "https://clang-analyzer.llvm.org/",
  "Coverity": "https://scan.coverity.com/",
  "MISRA tools": "https://www.misra.org.uk/",
  "Jenkins (C projects)": "https://www.jenkins.io/",
  "ghidra scripting": "https://ghidra-sre.org/",
  "Ollama C bindings": "https://github.com/ollama/ollama",
  "OpenAI C REST client": "https://platform.openai.com/docs/api-reference",
  "TinyML (TFLM)": "https://www.tensorflow.org/lite/microcontrollers",
  "Self-hosted (Linux)": "https://www.linux.org/",
  "Infer": "https://fbinfer.com/",
  "SonarQube C": "https://www.sonarsource.com/products/sonarqube/",
  "MISRA checkers": "https://www.misra.org.uk/",
  "Buildroot CI": "https://buildroot.org/",
  "Yocto CI": "https://www.yoctoproject.org/",
  "ggml": "https://github.com/ggml-org/ggml",
  "ONNX Runtime C API": "https://onnxruntime.ai/",
  "TensorFlow Lite C": "https://www.tensorflow.org/lite",
  "OpenVINO C API": "https://docs.openvino.ai/",
  "TinyML pipelines": "https://www.tinyml.org/",
  "NNC": "https://github.com/nthend/nnc",
  "Darknet": "https://github.com/pjreddie/darknet",
  "mlpack (C bindings)": "https://www.mlpack.org/",
  "Embedded targets": "https://www.embedded.com/",
  "Balena": "https://www.balena.io/",
  "Mint": "https://github.com/yonaskolb/Mint",
  "Tuist Dependencies": "https://docs.tuist.io/",
  "Xcode Packages": "https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app",
  "Accio (legacy)": "https://github.com/JamitLabs/Accio",
  "Rome (cache)": "https://github.com/tmspzz/Rome",
  "SwiftPM Plugins": "https://github.com/swiftlang/swift-package-manager",
  "Xcodebuild": "https://developer.apple.com/documentation/xcode/building-and-running-an-app",
  "Tuist": "https://tuist.io/",
  "xcodegen": "https://github.com/yonaskolb/XcodeGen",
  "Buck2": "https://buck2.build/",
  "Swift Build": "https://github.com/swiftlang/swift-build",
  "Kitura (legacy)": "https://www.kitura.dev/",
  "Perfect": "https://www.perfect.org/",
  "Smoke": "https://github.com/amzn/smoke-framework",
  "GCDWebServer": "https://github.com/swisspol/GCDWebServer",
  "Swifter": "https://github.com/httpswift/swifter",
  "Alamofire (client)": "https://github.com/Alamofire/Alamofire",
  "FlyingFox": "https://github.com/swhitty/FlyingFox",
  "Plot": "https://github.com/JohnSundell/Plot",
  "Fluent (Vapor)": "https://docs.vapor.codes/fluent/overview/",
  "SQLite.swift": "https://github.com/stephencelis/SQLite.swift",
  "Realm Swift": "https://realm.io/",
  "MongoKitten": "https://github.com/orlandos-nl/MongoKitten",
  "PostgresKit": "https://github.com/vapor/postgres-kit",
  "RedisKit": "https://github.com/vapor/redis-kit",
  "QueryKit": "https://github.com/vapor/sql-kit",
  "Core Data Store": "https://developer.apple.com/documentation/coredata",
  "AppKit": "https://developer.apple.com/documentation/appkit",
  "UIKit (Catalyst)": "https://developer.apple.com/mac-catalyst/",
  "Cocoa": "https://developer.apple.com/library/archive/documentation/General/Conceptual/DevPedia-CocoaCore/Cocoa.html",
  "GTK Swift (interop)": "https://github.com/rhx/gir2swift",
  "Objective-C bridge": "https://developer.apple.com/documentation/swift/importing-objective-c-into-swift",
  "SwiftUI for macOS": "https://developer.apple.com/xcode/swiftui/",
  "Apple Objective-C Runtime": "https://developer.apple.com/documentation/objectivec/objective-c_runtime",
  "Swift on Linux": "https://www.swift.org/getting-started/#using-the-repl",
  "SwiftWasm": "https://swiftwasm.org/",
  "Xcode Runtime": "https://developer.apple.com/xcode/",
  "iOS Runtime": "https://developer.apple.com/ios/",
  "Server-side Swift": "https://www.swift.org/server/",
  "Embedded Swift": "https://www.swift.org/blog/embedded-swift-examples/",
  "SwiftUI Charts Dashboard": "https://developer.apple.com/documentation/charts",
  "Vapor Admin": "https://vapor.codes/",
  "Feather CMS": "https://github.com/FeatherCMS/feather",
  "Perfect Admin examples": "https://www.perfect.org/",
  "GRDB Dashboard apps": "https://github.com/groue/GRDB.swift",
  "Xcode Cloud Dashboard": "https://developer.apple.com/xcode-cloud/",
  "Supabase Swift Admin": "https://supabase.com/docs/reference/swift/introduction",
  "Firebase Console": "https://console.firebase.google.com/",
  "Custom SwiftUI Dashboard": "https://developer.apple.com/xcode/swiftui/",
  "SnapshotTesting": "https://github.com/pointfreeco/swift-snapshot-testing",
  "OCMockito": "https://github.com/jonreid/OCMockito",
  "Cuckoo": "https://github.com/Brightify/Cuckoo",
  "XCUITest": "https://developer.apple.com/documentation/xctest/user_interface_tests",
  "KIF": "https://github.com/kif-framework/KIF",
  "OHHTTPStubs": "https://github.com/AliSoftware/OHHTTPStubs",
  "Periphery": "https://github.com/peripheryapp/periphery",
  "SwiftGen": "https://github.com/SwiftGen/SwiftGen",
  "SonarSwift": "https://github.com/SonarSource/sonar-swift",
  "SourceKitten": "https://github.com/jpsim/SourceKitten",
  "Danger Swift": "https://github.com/danger/swift",
  "SwiftPM plugins": "https://github.com/swiftlang/swift-package-manager",
  "Xcode Analyzer": "https://developer.apple.com/documentation/xcode/identifying-and-addressing-framework-module-issues",
  "DrString": "https://github.com/dduan/DrString",
  "Xcode Cloud": "https://developer.apple.com/xcode-cloud/",
  "Swift Transformers": "https://github.com/huggingface/swift-transformers",
  "MLX Swift": "https://github.com/ml-explore/mlx-swift",
  "Core ML": "https://developer.apple.com/documentation/coreml",
  "Apple Foundation Models": "https://developer.apple.com/documentation/foundationmodels",
  "OpenAI Swift SDK": "https://github.com/MacPaw/OpenAI",
  "LlamaSwift": "https://github.com/ShenghaiWang/SwiftLlama",
  "WhisperKit": "https://github.com/argmaxinc/WhisperKit",
  "SwiftAI": "https://github.com/mi12labs/SwiftAI",
  "AgentKit (Swift)": "https://github.com/simonweniger/AgentKit",
  "Apple App Store": "https://www.apple.com/app-store/",
  "TestFlight": "https://developer.apple.com/testflight/",
  "Vapor on Fly.io": "https://fly.io/",
  "Vapor on Railway": "https://railway.app/",
  "Vapor on Render": "https://render.com/",
  "Swift Toolchain": "https://www.swift.org/download/",
  "Xcode": "https://developer.apple.com/xcode/",
  "LLDB": "https://lldb.llvm.org/",
  "Vapor HTTP Server": "https://vapor.codes/",
  "FVM (tooling)": "https://fvm.app/",
  "Puro (tooling)": "https://puro.dev/",
  "Flutter build": "https://docs.flutter.dev/deployment",
  "dart compile": "https://dart.dev/tools/dart-compile",
  "build_runner": "https://pub.dev/packages/build_runner",
  "Grinder": "https://pub.dev/packages/grinder",
  "Webdev": "https://dart.dev/tools/webdev",
  "dart2native": "https://dart.dev/tools/dart-compile",
  "Shelf": "https://pub.dev/packages/shelf",
  "Angel3": "https://angel3-framework.web.app/",
  "Aqueduct (legacy)": "https://github.com/stablekernel/aqueduct",
  "Jaspr": "https://jaspr.site/",
  "Conduit": "https://www.theconduit.dev/",
  "Alfred": "https://github.com/rknell/alfred",
  "Dart Web (dart:html)": "https://dart.dev/web",
  "Realm Dart": "https://realm.io/",
  "Supabase Dart": "https://supabase.com/docs/reference/dart/introduction",
  "Firebase SDK": "https://firebase.google.com/docs/flutter/setup",
  "sqfentity": "https://pub.dev/packages/sqfentity",
  "Prisma ORM (Dart)": "https://prisma.pub/",
  "Flutter Desktop": "https://flutter.dev/multi-platform/desktop",
  "Bitsdojo Window": "https://github.com/bitsdojo/bitsdojo_window",
  "Acrylic": "https://pub.dev/packages/flutter_acrylic",
  "Fluent UI (Flutter)": "https://pub.dev/packages/fluent_ui",
  "Yaru (Linux)": "https://github.com/ubuntu/yaru.dart",
  "macos_ui": "https://macosui.dev/",
  "Win32 (Dart)": "https://pub.dev/packages/win32",
  "GTK Dart (interop)": "https://pub.dev/packages/gtk",
  "Dart AOT": "https://dart.dev/overview#platform",
  "Dart JIT": "https://dart.dev/overview#platform",
  "dart2wasm": "https://dart.dev/tools/dart-compile#wasm",
  "Dart Native": "https://dart.dev/overview#native-platform",
  "Fuchsia Dart Runner": "https://fuchsia.dev/",
  "Embedder API": "https://docs.flutter.dev/embedded",
  "Flutter Admin Panel": "https://github.com/abuanwar072/Flutter-Responsive-Admin-Panel-or-Dashboard",
  "FlutKit": "https://flutkit.com/",
  "Syncfusion Flutter Admin": "https://www.syncfusion.com/flutter-widgets",
  "FlutterFlow Admin": "https://flutterflow.io/",
  "Dashboard Kit Flutter": "https://github.com/Ivaskuu/dashboard",
  "Serverpod Insights": "https://serverpod.dev/",
  "Flutter Web Dashboard": "https://flutter.dev/multi-platform/web",
  "Responsive Admin Panel": "https://github.com/abuanwar072/Flutter-Responsive-Admin-Panel-or-Dashboard",
  "Stac Admin templates": "https://stac.dev/",
  "Minia Flutter Admin": "https://themeforest.net/search/minia%20flutter",
  "flutter_test": "https://api.flutter.dev/flutter/flutter_test/flutter_test-library.html",
  "mocktail": "https://pub.dev/packages/mocktail",
  "Patrol": "https://patrol.leancode.co/",
  "Golden Toolkit": "https://pub.dev/packages/golden_toolkit",
  "Bloc Test": "https://pub.dev/packages/bloc_test",
  "Fake Async": "https://api.flutter.dev/flutter/quiver.testing.async/FakeAsync-class.html",
  "Very Good Test": "https://pub.dev/packages/very_good_analysis",
  "Dart Code Metrics": "https://dcm.dev/",
  "very_good_analysis": "https://pub.dev/packages/very_good_analysis",
  "lints": "https://pub.dev/packages/lints",
  "custom_lint": "https://pub.dev/packages/custom_lint",
  "analyzer plugins": "https://dart.dev/tools/analysis",
  "DCM": "https://dcm.dev/",
  "pedantic (legacy)": "https://pub.dev/packages/pedantic",
  "Firebase App Distribution": "https://firebase.google.com/products/app-distribution",
  "Shorebird": "https://shorebird.dev/",
  "LangChain.dart": "https://langchaindart.dev/",
  "Dart OpenAI": "https://pub.dev/packages/dart_openai",
  "Google Generative AI (Dart)": "https://pub.dev/packages/google_generative_ai",
  "Firebase Genkit (Dart)": "https://firebase.google.com/docs/genkit",
  "Ollama Dart": "https://pub.dev/packages/ollama_dart",
  "Gemini Dart SDK": "https://pub.dev/packages/google_generative_ai",
  "Flutter AI Toolkit": "https://docs.flutter.dev/ai-toolkit",
  "Serverpod AI": "https://serverpod.dev/",
  "Dart MCP SDK": "https://pub.dev/packages/mcp_dart",
  "AI Agent Dart (community)": "https://pub.dev/packages/langchain",
  "Globe.dev": "https://globe.dev/",
  "Bleep": "https://github.com/oyvindberg/bleep",
  "Ivy": "https://ant.apache.org/ivy/",
  "Fury (legacy)": "https://github.com/alipay/fury",
  "Bloop": "https://scalacenter.github.io/bloop/",
  "ZIO HTTP": "https://zio.dev/zio-http/",
  "Tapir": "https://tapir.softwaremill.com/",
  "Scalatra": "https://scalatra.org/",
  "Lift": "https://liftweb.net/",
  "Finatra": "https://twitter.github.io/finatra/",
  "Cask": "https://com-lihaoyi.github.io/cask/",
  "ScalikeJDBC": "https://scalikejdbc.org/",
  "Anorm": "https://playframework.github.io/anorm/",
  "Squeryl": "https://www.squeryl.org/",
  "Phantom (Cassandra)": "https://outworkers.github.io/phantom/",
  "ReactiveMongo": "http://reactivemongo.org/",
  "Skunk": "https://tpolecat.github.io/skunk/",
  "tsec": "https://jmcardon.github.io/tsec/",
  "ScalaFX": "http://www.scalafx.org/",
  "Scala Swing": "https://github.com/scala/scala-swing",
  "Scala Native GTK": "https://scala-native.org/",
  "LWJGL (Scala)": "https://www.lwjgl.org/",
  "ZIO (TUI)": "https://zio.dev/",
  "Laminar (web desktop)": "https://laminar.dev/",
  "Scala Native": "https://scala-native.org/",
  "Scala.js": "https://www.scala-js.org/",
  "Android Runtime": "https://developer.android.com/",
  "Scala CLI Runner": "https://scala-cli.virtuslab.org/",
  "sbt runner": "https://www.scala-sbt.org/",
  "Ammonite": "https://ammonite.io/",
  "ZIO Runtime": "https://zio.dev/",
  "Cats Effect Runtime": "https://typelevel.org/cats-effect/",
  "Play Admin": "https://www.playframework.com/",
  "Kibana integrations": "https://www.elastic.co/kibana",
  "Scala.js Dashboard": "https://www.scala-js.org/",
  "ZIO Console": "https://zio.dev/",
  "Apache Spark UI": "https://spark.apache.org/",
  "Airflow UI (Scala jobs)": "https://airflow.apache.org/",
  "Superset (embed)": "https://superset.apache.org/",
  "Custom Akka Dashboard": "https://akka.io/",
  "Smashing (legacy)": "https://smashing.github.io/",
  "ScalaCheck": "https://scalacheck.org/",
  "uTest": "https://github.com/com-lihaoyi/utest",
  "ZIO Test": "https://zio.dev/reference/test/",
  "Cats Effect Test": "https://typelevel.org/cats-effect/",
  "Mockito-Scala": "https://github.com/mockito/mockito-scala",
  "Weaver Test": "https://disneystreaming.github.io/weaver-test/",
  "Gatling": "https://gatling.io/",
  "Scapegoat": "https://github.com/scapegoat-scala/scapegoat",
  "SonarScala": "https://github.com/sonar-scala/sonar-scala",
  "sbt-tpolecat": "https://github.com/typelevel/sbt-tpolecat",
  "Scalastyle (legacy)": "http://www.scalastyle.org/",
  "Codacy Scala": "https://www.codacy.com/",
  "IntelliJ Scala Inspections": "https://www.jetbrains.com/help/idea/discover-intellij-idea-for-scala.html",
  "sbt-ci-release": "https://github.com/sbt/sbt-ci-release",
  "Scala OpenAI": "https://github.com/cequence-io/openai-scala-client",
  "ZIO AI (community)": "https://zio.dev/",
  "Apache Spark MLlib": "https://spark.apache.org/mllib/",
  "Akka Agents": "https://akka.io/",
  "LLM4S": "https://github.com/llm4s/llm4s",
  "Breeze (ML)": "https://github.com/scalanlp/breeze",
  "DeepLearning.scala": "https://github.com/ThoughtWorksInc/DeepLearning.scala",
  "Storch": "https://storch.dev/",
  "OpenAI Scala SDK": "https://github.com/cequence-io/openai-scala-client",
  "Hex.pm": "https://hex.pm/",
  "ElixirLS tooling": "https://github.com/elixir-lsp/elixir-ls",
  "Release tools": "https://hexdocs.pm/mix/Mix.Tasks.Release.html",
  "Elixir compiler": "https://elixir-lang.org/",
  "Rebar3": "https://rebar3.org/",
  "Tailwind CLI (Phoenix)": "https://github.com/phoenixframework/tailwind",
  "Distillery": "https://github.com/bitwalker/distillery",
  "Nerves build": "https://nerves-project.org/",
  "Absinthe (GraphQL)": "https://absinthe-graphql.org/",
  "N2O": "https://n2o.dev/",
  "Maru": "https://github.com/elixir-maru/maru",
  "Raxx": "https://github.com/CrowdHailer/raxx",
  "Sugar (legacy)": "https://github.com/sugar-framework/sugar",
  "Ash Framework": "https://ash-hq.org/",
  "Ash": "https://ash-hq.org/",
  "Ets (built-in)": "https://www.erlang.org/doc/apps/stdlib/ets.html",
  "Amnesia": "https://github.com/meh/amnesia",
  "Ecto SQL": "https://github.com/elixir-ecto/ecto_sql",
  "Postgrex": "https://github.com/elixir-ecto/postgrex",
  "Mongo.Ecto": "https://github.com/elixir-mongo/mongodb_ecto",
  "Rummage.Ecto": "https://github.com/aditya7iyengar/rummage_ecto",
  "Trifle": "https://github.com/elixir-trifle/trifle",
  "LiveView Native": "https://native.live/",
  "Scenic": "https://scenicframework.org/",
  "Hologram": "https://hologram.page/",
  "Phoenix Desktop": "https://github.com/elixir-desktop/desktop",
  "Elixir Desktop": "https://github.com/elixir-desktop/desktop",
  "Nerves UI": "https://nerves-project.org/",
  "Livebook (UI)": "https://livebook.dev/",
  "OTP": "https://www.erlang.org/doc/system_architecture_intro/sys_arch_intro.html",
  "Nerves (embedded)": "https://nerves-project.org/",
  "Fly.io Runtime": "https://fly.io/",
  "pub": "https://dart.dev/tools/pub/cmd",
  "Fury": "https://github.com/apache/fury",
  "ElixirLS": "https://github.com/elixir-lsp/elixir-ls",
  "Mix Release": "https://hexdocs.pm/mix/Mix.Tasks.Release.html",
  "Docker BEAM": "https://hub.docker.com/_/elixir",
  "Livebook Runtime": "https://livebook.dev/",
  "Oban Web": "https://getoban.pro/",
  "Kaffy": "https://github.com/aesmail/kaffy",
  "ExAdmin": "https://github.com/smpallen99/ex_admin",
  "Torch": "https://github.com/mojotech/torch",
  "Backoffice": "https://github.com/nccgroup/backoffice",
  "Flop Phoenix": "https://github.com/woylie/flop_phoenix",
  "Surface UI": "https://surface-ui.org/",
  "Mox": "https://hexdocs.pm/mox/Mox.html",
  "Wallaby": "https://github.com/elixir-wallaby/wallaby",
  "StreamData": "https://hexdocs.pm/stream_data/StreamData.html",
  "Bypass": "https://github.com/PSPDFKit-labs/bypass",
  "Hammox": "https://github.com/msz/hammox",
  "ExMachina": "https://github.com/beam-community/ex_machina",
  "Benchee": "https://github.com/bencheeorg/benchee",
  "Dialyzer": "https://www.erlang.org/doc/apps/dialyzer/dialyzer.html",
  "PropCheck": "https://github.com/alfert/propcheck",
  "mix format": "https://hexdocs.pm/mix/main/Mix.Tasks.Format.html",
  "Sobelow": "https://github.com/nccgroup/sobelow",
  "Doctor": "https://github.com/akoutmos/doctor",
  "ExDoc (docs)": "https://github.com/elixir-lang/ex_doc",
  "Styler": "https://github.com/adobe/elixir-styler",
  "Excellent Migrations": "https://github.com/Artur-Sulej/excellent_migrations",
  "Boundary": "https://github.com/sasa1977/boundary",
  "Bless": "https://github.com/Osintowl/bless",
  "Fly.io Deploy": "https://fly.io/docs/elixir/getting-started/",
  "Gigalixir CI": "https://gigalixir.readthedocs.io/",
  "Render Deploy": "https://render.com/docs/deploy-phoenix",
  "LangChain Elixir": "https://github.com/brainlid/langchain",
  "Elixir Nx": "https://github.com/elixir-nx/nx",
  "Bumblebee": "https://github.com/elixir-nx/bumblebee",
  "Axon": "https://github.com/elixir-nx/axon",
  "Instructor Elixir": "https://github.com/thmsmlr/instructor_ex",
  "OpenAI Ex": "https://github.com/restlessronin/openai_ex",
  "Ollama Elixir": "https://github.com/lebrunel/ollama-ex",
  "Phoenix LiveView AI": "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  "Ash AI": "https://github.com/ash-project/ash_ai",
  "ReqLLM": "https://github.com/agentjido/req_llm",
  "Elixir": "https://elixir-lang.org/",
  "erl": "https://www.erlang.org/",
  "IEx": "https://hexdocs.pm/iex/IEx.html",
  "zigmod": "https://github.com/nektro/zigmod",
  "gyro (legacy)": "https://github.com/mattnite/gyro",
  "Zig package manager (build.zig.zon)": "https://ziglang.org/learn/build-system/",
  "zig fetch": "https://ziglang.org/learn/build-system/",
  "Aquila": "https://github.com/nektro/aquila",
  "ZPM (community)": "https://github.com/zigtools/zpm",
  "asdf-zig (tooling)": "https://github.com/cheetah/asdf-zig",
  "zig-pkg": "https://ziglang.org/",
  "Zig compiler": "https://ziglang.org/",
  "Zig CC": "https://andrewkelley.me/post/zig-cc-powerful-drop-in-replacement-gcc-clang.html",
  "Build.zig": "https://ziglang.org/learn/build-system/",
  "http.zig": "https://github.com/karlseguin/http.zig",
  "Jetzig": "https://www.jetzig.dev/",
  "Tokamak": "https://github.com/cztomsik/tokamak",
  "zhp": "https://github.com/frmdstryr/zhp",
  "zin": "https://github.com/zigcc/zin",
  "zzz": "https://github.com/tardy-org/zzz",
  "serv": "https://github.com/dasimmet/serv",
  "zig-router": "https://github.com/Cloudef/zig-router",
  "zig-sqlite": "https://github.com/vrischmann/zig-sqlite",
  "pg.zig": "https://github.com/karlseguin/pg.zig",
  "zqlite": "https://github.com/karlseguin/zqlite.zig",
  "sqlite3.zig": "https://github.com/vrischmann/zig-sqlite",
  "redis.zig": "https://github.com/karlseguin/redis.zig",
  "myzql": "https://github.com/speed2exe/myzql",
  "mongo-zig-driver": "https://github.com/mongodb/mongo-c-driver",
  "Zig ORM (community)": "https://github.com/vrischmann/zig-sqlite",
  "tikv-zig-client": "https://github.com/tikv/client-c",
  "Capy": "https://capy-ui.org/",
  "DVUI": "https://github.com/david-vanderson/dvui",
  "Zig GTK": "https://github.com/zig-gir-ffi/zig-gir-ffi",
  "SDL2 (Zig)": "https://github.com/zig-gamedev/zig-gamedev",
  "Mach Engine UI": "https://machengine.org/",
  "ZGUI": "https://github.com/zig-gamedev/zgui",
  "webview-zig": "https://github.com/thechampagne/webview-zig",
  "GLFW (Zig)": "https://github.com/zig-gamedev/zglfw",
  "Native (Zig/LLVM)": "https://ziglang.org/",
  "WebAssembly": "https://webassembly.org/",
  "Linux runtime": "https://www.kernel.org/",
  "Windows runtime": "https://learn.microsoft.com/windows/",
  "WasmEdge": "https://wasmedge.org/",
  "Zap Admin (custom)": "https://github.com/zigzap/zap",
  "Jetzig Admin (custom)": "https://www.jetzig.dev/",
  "DVUI Dashboard": "https://github.com/david-vanderson/dvui",
  "Web UI + Zig backend": "https://ziglang.org/",
  "Prometheus UI (embed)": "https://prometheus.io/",
  "Netdata (C/Zig env)": "https://www.netdata.cloud/",
  "Terminal UI (tuile)": "https://github.com/akarpovskii/tuile",
  "Custom Zig web dashboard": "https://ziglang.org/",
  "Mach dashboard apps": "https://machengine.org/",
  "std.testing": "https://ziglang.org/documentation/master/#Zig-Test",
  "Zig benchmark": "https://ziglang.org/",
  "Fuzzing (zig test)": "https://ziglang.org/documentation/master/#Fuzzing",
  "qemu test harness": "https://www.qemu.org/",
  "custom test runners": "https://ziglang.org/documentation/master/#Zig-Test",
  "zig ast-check": "https://ziglang.org/documentation/master/",
  "ZLS diagnostics": "https://github.com/zigtools/zls",
  "zig fmt --check": "https://ziglang.org/documentation/master/#zig-fmt",
  "static analysis (community)": "https://github.com/ziglang/zig",
  "Sonar (C/Zig mixed)": "https://www.sonarsource.com/products/sonarqube/",
  "CodeQL (limited)": "https://codeql.github.com/",
  "SourceHut builds": "https://builds.sr.ht/",
  "zig-llm (community)": "https://github.com/ggerganov/llama.cpp",
  "ggml interop": "https://github.com/ggml-org/ggml",
  "MLX interop (C)": "https://github.com/ml-explore/mlx",
  "ONNX C API (Zig)": "https://onnxruntime.ai/",
  "Zig ML (community)": "https://ziglang.org/",
  "WASM (edge)": "https://webassembly.org/",
  "Zig toolchain": "https://ziglang.org/",
  "LuaDist": "https://github.com/LuaDist/Repository",
  "Lit (Luvit)": "https://github.com/luvit/lit",
  "OPM (OpenResty)": "https://opm.openresty.org/",
  "asdf-lua (tooling)": "https://github.com/Stratus3D/asdf-lua",
  "Hererocks": "https://github.com/luarocks/hererocks",
  "Lua Toolbox": "https://lua-toolbox.com/",
  "System packages": "https://luarocks.org/",
  "LuaRocks build": "https://luarocks.org/",
  "Luarocks make": "https://luarocks.org/",
  "OpenResty build": "https://openresty.org/",
  "Lapis": "https://leafo.net/lapis/",
  "Sailor": "https://sailorproject.org/",
  "Kong (Lua plugins)": "https://konghq.com/",
  "Turbo.lua": "https://turbo.readthedocs.io/",
  "Pegasus.lua": "https://github.com/EvandroLG/pegasus.lua",
  "Milua": "https://github.com/MiguelMJ/Milua",
  "Vanilla": "https://github.com/idevz/vanilla",
  "Nginx Lua Module": "https://github.com/openresty/lua-nginx-module",
  "Ophal": "https://github.com/ophal/ophal",
  "lapis.db": "https://leafo.net/lapis/reference/database.html",
  "lua-resty-mysql": "https://github.com/openresty/lua-resty-mysql",
  "lua-resty-postgres": "https://github.com/openresty/lua-resty-postgres",
  "pgmoon": "https://github.com/leafo/pgmoon",
  "kong.db": "https://docs.konghq.com/gateway/latest/plugin-development/access-the-datastore/",
  "4DaysORM": "https://github.com/itdxer/4DaysORM",
  "LuaSQL": "https://lunarmodules.github.io/luasql/",
  "ledge (Redis)": "https://github.com/ledgetech/ledge",
  "OpenResty ORM libs": "https://openresty.org/",
  "OpenResty shared dict": "https://github.com/openresty/lua-nginx-module#ngxshareddict",
  "LÃ–VE": "https://love2d.org/",
  "wxLua": "https://github.com/pkulchenko/wxlua",
  "LuaJIT FFI + SDL": "https://luajit.org/ext_ffi.html",
  "IUPLua": "https://www.tecgraf.puc-rio.br/iup/",
  "QtLua": "https://github.com/nongeneric/qt-lua",
  "Gideros": "https://gideros.rocks/",
  "Corona/Solar2D": "https://solar2d.com/",
  "Defold (Lua)": "https://defold.com/",
  "raylib-lua": "https://github.com/TSnake41/raylib-lua",
  "ImGui Lua bindings": "https://github.com/patrickriordan/imgui_lua_bindings",
  "Luvit": "https://luvit.io/",
  "Redis Lua": "https://redis.io/docs/latest/develop/interact/programmability/eval-intro/",
  "Neovim Lua": "https://neovim.io/",
  "WoW Lua": "https://wowpedia.fandom.com/wiki/Lua",
  "Roblox Luau": "https://luau.org/",
  "Defold runtime": "https://defold.com/",
  "Kong Manager": "https://docs.konghq.com/gateway/latest/kong-manager/",
  "OpenResty Admin (custom)": "https://openresty.org/",
  "Netdata (Lua plugins)": "https://www.netdata.cloud/",
  "Lapis Admin (custom)": "https://leafo.net/lapis/",
  "Tarantool Dashboard": "https://www.tarantool.io/",
  "Neovim Dashboard": "https://github.com/nvimdev/dashboard-nvim",
  "RedisInsight (Lua scripts)": "https://redis.io/insight/",
  "Wireshark Lua UI": "https://www.wireshark.org/docs/wsdg_html_chunked/wsluarm.html",
  "Custom Lua web dashboard": "https://www.lua.org/",
  "Testy": "https://github.com/siffiejoe/lua-testy",
  "telescope": "https://github.com/norman/telescope",
  "luassert": "https://github.com/lunarmodules/luassert",
  "luacov": "https://github.com/lunarmodules/luacov",
  "lust": "https://github.com/bjornbytes/lust",
  "lemock": "https://github.com/LuaDist/lemock",
  "amalg.lua (build/test)": "https://github.com/siffiejoe/lua-amalg",
  "LÃ–VE test harness": "https://love2d.org/",
  "Selene": "https://kampfkarren.github.io/selene/",
  "lua-format": "https://github.com/Koihik/LuaFormatter",
  "LDoc (docs)": "https://github.com/lunarmodules/LDoc",
  "Luau type checker": "https://luau.org/",
  "SonarQube Lua (plugin)": "https://www.sonarsource.com/products/sonarqube/",
  "LuaRocks upload CI": "https://luarocks.org/",
  "Torch7 (Lua legacy)": "http://torch.ch/",
  "OpenAI API via Lua HTTP": "https://platform.openai.com/docs/api-reference",
  "Neovim AI plugins (Lua)": "https://neovim.io/",
  "Kong AI Gateway (Lua)": "https://konghq.com/",
  "RedisAI + Lua": "https://redis.io/docs/latest/develop/interact/programmability/",
  "LÃ–VE AI experiments": "https://love2d.org/",
  "Roblox agent scripts (Luau)": "https://create.roblox.com/",
  "Fennel AI tools": "https://fennel-lang.org/",
  "Lua ML (community)": "https://luarocks.org/",
  "OpenResty on VPS": "https://openresty.org/",
  "Self-hosted Nginx": "https://nginx.org/",
  "Carton": "https://metacpan.org/pod/Carton",
  "cpm": "https://metacpan.org/pod/App::cpm",
  "ppm (ActivePerl)": "https://www.activestate.com/products/perl/",
  "local::lib": "https://metacpan.org/pod/local::lib",
  "plenv (tooling)": "https://github.com/tokuhirom/plenv",
  "Pinto": "https://metacpan.org/pod/Pinto",
  "MakeMaker": "https://metacpan.org/pod/ExtUtils::MakeMaker",
  "Module::Build": "https://metacpan.org/pod/Module::Build",
  "dzil": "https://dzil.org/",
  "Minilla": "https://metacpan.org/pod/Minilla",
  "ShipIt": "https://metacpan.org/pod/ShipIt",
  "carton exec": "https://metacpan.org/pod/Carton",
  "Mojolicious": "https://mojolicious.org/",
  "Dancer2": "https://perldancer.org/",
  "Catalyst": "https://www.catalystframework.org/",
  "Interchange": "https://www.interchangecommerce.org/",
  "Web::Simple": "https://metacpan.org/pod/Web::Simple",
  "Kelp": "https://metacpan.org/pod/Kelp",
  "Rose::DB::Object": "https://metacpan.org/pod/Rose::DB::Object",
  "Class::DBI (legacy)": "https://metacpan.org/pod/Class::DBI",
  "Teng": "https://metacpan.org/pod/Teng",
  "SQL::Abstract": "https://metacpan.org/pod/SQL::Abstract",
  "Mojo::Pg": "https://metacpan.org/pod/Mojo::Pg",
  "Mojo::mysql": "https://metacpan.org/pod/Mojo::mysql",
  "Fey::ORM": "https://metacpan.org/pod/Fey::ORM",
  "DBIx::Simple": "https://metacpan.org/pod/DBIx::Simple",
  "Tk (Perl/Tk)": "https://metacpan.org/pod/Tk",
  "WxPerl": "https://www.wxperl.it/",
  "Prima": "https://metacpan.org/pod/Prima",
  "Gtk2/3": "https://metacpan.org/pod/Gtk3",
  "Win32::GUI": "https://metacpan.org/pod/Win32::GUI",
  "SDL Perl": "https://metacpan.org/pod/SDL",
  "Tkx": "https://metacpan.org/pod/Tkx",
  "XUL::Gui": "https://metacpan.org/pod/XUL::Gui",
  "IUP Perl": "https://metacpan.org/pod/IUP",
  "Rakudo (Perl 6/Raku)": "https://rakudo.org/",
  "ActivePerl": "https://www.activestate.com/products/perl/",
  "Strawberry Perl": "https://strawberryperl.com/",
  "mod_perl": "https://perl.apache.org/",
  "Perlito": "https://github.com/fglock/Perlito",
  "Inline::Perl5": "https://metacpan.org/pod/Inline::Perl5",
  "Docker Perl": "https://hub.docker.com/_/perl",
  "CPAN Runtime": "https://www.cpan.org/",
  "WSL Perl": "https://learn.microsoft.com/windows/wsl/",
  "Webmin (Perl)": "https://webmin.com/",
  "Bugzilla (Perl)": "https://www.bugzilla.org/",
  "RT (Request Tracker)": "https://bestpractical.com/request-tracker",
  "OTRS (Perl)": "https://otrs.com/",
  "cPanel (Perl)": "https://cpanel.net/",
  "Awstats": "https://awstats.sourceforge.io/",
  "Munin": "https://munin-monitoring.org/",
  "Smokeping": "https://oss.oetiker.ch/smokeping/",
  "Mojolicious Admin (custom)": "https://mojolicious.org/",
  "Custom PSGI dashboard": "https://plackperl.org/",
  "Test2": "https://metacpan.org/pod/Test2",
  "Test::Harness": "https://metacpan.org/pod/Test::Harness",
  "Devel::Cover": "https://metacpan.org/pod/Devel::Cover",
  "Test::Exception": "https://metacpan.org/pod/Test::Exception",
  "Test::Deep": "https://metacpan.org/pod/Test::Deep",
  "Selenium::Remote::Driver": "https://metacpan.org/pod/Selenium::Remote::Driver",
  "TAP::Harness": "https://metacpan.org/pod/TAP::Harness",
  "Test::Class": "https://metacpan.org/pod/Test::Class",
  "Perl::Tidy": "https://metacpan.org/dist/Perl-Tidy/view/bin/perltidy",
  "PPI": "https://metacpan.org/pod/PPI",
  "Devel::NYTProf": "https://metacpan.org/pod/Devel::NYTProf",
  "B::Lint": "https://metacpan.org/pod/B::Lint",
  "perl -c": "https://perldoc.perl.org/perlrun",
  "Test::Perl::Critic": "https://metacpan.org/pod/Test::Perl::Critic",
  "Pod::Checker": "https://metacpan.org/pod/Pod::Checker",
  "SonarQube Perl (plugin)": "https://github.com/sonar-perl/sonar-perl",
  "cpan-release CI": "https://www.cpan.org/",
  "Docker Perl CI": "https://hub.docker.com/_/perl",
  "OpenAI Perl API (community)": "https://metacpan.org/pod/OpenAI::API",
  "LangChain Perl (community)": "https://metacpan.org/pod/LangChain",
  "AI::MXNet": "https://metacpan.org/pod/AI::MXNet",
  "AI::TensorFlow (bindings)": "https://metacpan.org/pod/AI::TensorFlow",
  "ChatGPT Perl SDK": "https://metacpan.org/pod/OpenAI::API",
  "Ollama HTTP (Perl)": "https://ollama.com/",
  "AI::Categorizer": "https://metacpan.org/pod/AI::Categorizer",
  "GetIt Package Manager": "https://getitnow.embarcadero.com/",
  "Delphinus": "https://github.com/Memnarch/Delphinus",
  "Boss": "https://github.com/HashLoad/boss",
  "MultiInstaller": "https://github.com/Danieleteti/multiinstaller",
  "tms (TMS Manager)": "https://www.tmssoftware.com/",
  "RAD Studio Library": "https://www.embarcadero.com/products/rad-studio",
  "Jedi Package Manager": "https://github.com/project-jedi/jcl",
  "Lazy Installer": "https://getitnow.embarcadero.com/",
  "Manual packages": "https://docwiki.embarcadero.com/RADStudio/en/Packages",
  "dcc32/dcc64": "https://docwiki.embarcadero.com/RADStudio/en/Delphi_Compilers",
  "Delphi Command Line Compiler": "https://docwiki.embarcadero.com/RADStudio/en/Delphi_Compilers",
  "Automated Build Studio": "https://smartbear.com/product/automated-build-studio/",
  "PAServer build": "https://docwiki.embarcadero.com/RADStudio/en/PAServer",
  "DelphiMVCFramework": "https://github.com/danieleteti/delphimvcframework",
  "MARS-Curiosity": "https://github.com/andrea-magni/MARS",
  "IntraWeb": "https://www.atozed.com/intraweb/",
  "TMS Web Core": "https://www.tmssoftware.com/site/tmswebcore.asp",
  "uniGUI": "http://www.unigui.com/",
  "mORMot": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "Kitto": "https://github.com/EtheaDev/kitto2",
  "FireDAC": "https://docwiki.embarcadero.com/RADStudio/en/FireDAC",
  "mORMot ORM": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "Aurelius": "https://www.tmssoftware.com/site/aurelius.asp",
  "EntityDAC": "https://www.devart.com/entitydac/",
  "InstantObjects": "https://github.com/EtheaDev/InstantObjects",
  "tiOPF": "https://github.com/graemeg/tiopf",
  "DelphiORM": "https://github.com/danieleteti/delphi-orm",
  "Marshmallow ORM": "https://github.com/lminuti/Marshmallow",
  "DORM": "https://github.com/danieleteti/dorm",
  "Synopse ORM": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "InterBase": "https://www.embarcadero.com/products/interbase",
  "VCL": "https://docwiki.embarcadero.com/RADStudio/en/VCL",
  "FMX (FireMonkey)": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "LCL (Lazarus)": "https://wiki.lazarus.freepascal.org/LCL",
  "DevExpress VCL": "https://www.devexpress.com/products/vcl/",
  "TMS VCL UI Pack": "https://www.tmssoftware.com/site/tmsvcluipack.asp",
  "JVCL": "https://github.com/project-jedi/jvcl",
  "KControls": "https://github.com/kryslt/KControls",
  "Raize Components": "https://www.raize.com/",
  "TMS FNC UI": "https://www.tmssoftware.com/site/tmsfncuipack.asp",
  "AlphaControls": "https://www.alphaskins.com/",
  "Delphi RTL": "https://docwiki.embarcadero.com/RADStudio/en/Using_the_RTL_(Run-Time_Library)",
  "FMX Runtime": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "VCL Runtime": "https://docwiki.embarcadero.com/RADStudio/en/VCL",
  "iOS/Android Delphi Runtime": "https://www.embarcadero.com/products/rad-studio",
  "Windows Native": "https://learn.microsoft.com/windows/",
  "macOS Native": "https://developer.apple.com/macos/",
  "Linux Native (FMX)": "https://docwiki.embarcadero.com/RADStudio/en/FireMonkey_for_Linux",
  "Lazarus/FPC Runtime": "https://www.lazarus-ide.org/",
  "TMS Web Core Dashboard": "https://www.tmssoftware.com/site/tmswebcore.asp",
  "uniGUI Admin": "http://www.unigui.com/",
  "DelphiMVCFramework Admin": "https://github.com/danieleteti/delphimvcframework",
  "Horse Admin (custom)": "https://github.com/HashLoad/horse",
  "RAD Server Console": "https://www.embarcadero.com/products/rad-server",
  "VCL Dashboard": "https://docwiki.embarcadero.com/RADStudio/en/VCL",
  "FMX Dashboard": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "mORMot Web Admin": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "FastReport Dashboard": "https://www.fast-report.com/en/product/fast-report-vcl/",
  "TeeChart Dashboard": "https://www.steema.com/product/vcl",
  "DUnitX": "https://github.com/VSoftTechnologies/DUnitX",
  "DUnit": "https://dunit.sourceforge.net/",
  "TestInsight": "https://bitbucket.org/sglienke/testinsight/wiki/Home",
  "DelphiCodeCoverage": "https://github.com/DelphiCodeCoverage/DelphiCodeCoverage",
  "DUnit2": "https://github.com/Valentin-V-Mokhov/dunit2",
  "MadExcept": "https://madshi.net/madExceptDescription.htm",
  "PasMock": "https://github.com/code-kungfu/pasmock",
  "MARS Testing": "https://github.com/andrea-magni/MARS",
  "FPCUnit (Lazarus)": "https://wiki.lazarus.freepascal.org/fpcunit",
  "FixInsight": "https://tmssoftware.com/site/fixinsight.asp",
  "Pascal Analyzer": "https://www.peganza.com/products_pal.html",
  "Peganza Pascal Analyzer": "https://www.peganza.com/products_pal.html",
  "DelphiLint": "https://github.com/integrated-application-development/delphilint",
  "SonarDelphi": "https://github.com/integrated-application-development/sonar-delphi",
  "CodeHealer": "http://www.socksoftware.com/codehealer.php",
  "Audit (Delphi)": "https://www.peganza.com/",
  "Documentation Insight": "https://devjetsoftware.com/products/documentation-insight/",
  "ErrorInsight": "https://docwiki.embarcadero.com/RADStudio/en/Error_Insight",
  "MMX Code Explorer": "https://www.mmx-delphi.de/",
  "RAD Studio Build Automation": "https://docwiki.embarcadero.com/RADStudio/en/Automated_Building_of_Applications",
  "Docker Delphi builds": "https://www.embarcadero.com/products/rad-studio",
  "Delphi OpenAI Client": "https://github.com/HemulGM/DelphiOpenAI",
  "mORMot AI integration": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "LLM API via REST (Delphi)": "https://platform.openai.com/docs/api-reference",
  "Azure AI SDK (Delphi)": "https://azure.microsoft.com/products/ai-services",
  "FireDAC + AI pipelines": "https://docwiki.embarcadero.com/RADStudio/en/FireDAC",
  "Python4Delphi (AI interop)": "https://github.com/pyscripter/python4delphi",
  "OpenAI for Delphi": "https://github.com/HemulGM/DelphiOpenAI",
  "Ollama REST client (Delphi)": "https://ollama.com/",
  "Delphi Gemini API client": "https://github.com/HemulGM/DelphiGemini",
  "PaaS via containers": "https://www.docker.com/",
  "On-premise deploy": "https://learn.microsoft.com/windows-server/",
  "FMX Toolchain": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "Clojars": "https://clojars.org/",
  "tools.deps": "https://clojure.org/guides/deps_and_cli",
  "clj-new": "https://github.com/seancorfield/clj-new",
  "Clojure CLI": "https://clojure.org/guides/deps_and_cli",
  "tools.build": "https://clojure.org/guides/tools_build",
  "shadow-cljs": "https://github.com/thheller/shadow-cljs",
  "Figwheel": "https://figwheel.org/",
  "deps-new": "https://github.com/seancorfield/deps-new",
  "Compojure": "https://github.com/weavejester/compojure",
  "Reitit": "https://github.com/metosin/reitit",
  "Luminus": "https://luminusweb.com/",
  "Duct": "https://github.com/duct-framework/duct",
  "Kit": "https://kit-clj.github.io/",
  "Bidi": "https://github.com/juxt/bidi",
  "yada": "https://juxt.pro/yada/",
  "Fulcro (full-stack)": "https://fulcro.fulcrologic.com/",
  "HugSQL": "https://www.hugsql.org/",
  "TensorFlow C API (Perl)": "https://www.tensorflow.org/install/lang_c",
  "Mojo::UserAgent AI clients": "https://docs.mojolicious.org/Mojo/UserAgent",
  "Perl ML workflows": "https://metacpan.org/search?q=AI",
  "Linode": "https://www.linode.com/",
  "XS toolchain": "https://perldoc.perl.org/perlxs",
  "Toucan": "https://github.com/ndevreeze/toucan",
  "Korma": "https://sqlkorma.com/",
  "clojure.java.jdbc": "https://github.com/clojure/java.jdbc",
  "Walkable": "https://github.com/walkable-server/walkable",
  "Datomic client": "https://docs.datomic.com/cloud/index.html",
  "XTDB client": "https://xtdb.com/",
  "Monger": "http://clojuremongodb.info/",
  "Datomic": "https://www.datomic.com/",
  "XTDB": "https://xtdb.com/",
  "seesaw": "https://github.com/clj-commons/seesaw",
  "cljfx (JavaFX)": "https://github.com/cljfx/cljfx",
  "Membrane": "https://github.com/phronmophobic/membrane",
  "HumbleUI": "https://github.com/HumbleUI/HumbleUI",
  "Quil (Processing)": "https://quil.info/",
  "LWJGL (Clojure)": "https://www.lwjgl.org/",
  "Trident (interop)": "https://github.com/jpmonettas/trident",
  "ClojureScript (JS)": "https://clojurescript.org/",
  "SCI": "https://github.com/babashka/sci",
  "nbb": "https://github.com/babashka/nbb",
  "ClojureCLR (.NET)": "https://github.com/clojure/clojure-clr",
  "Planck (legacy)": "https://planck-repl.org/",
  "Joker": "https://joker-lang.org/",
  "ClojureDart": "https://github.com/Tensegritics/ClojureDart",
  "Fulcro RAD": "https://fulcro.fulcrologic.com/",
  "Reagent Dashboard": "https://reagent-project.github.io/",
  "re-frame Admin": "https://day8.github.io/re-frame/",
  "Metabase (Clojure)": "https://www.metabase.com/",
  "Duct Admin (custom)": "https://github.com/duct-framework/duct",
  "Pedestal Admin (custom)": "https://pedestal.io/",
  "Cognitect REBL": "https://docs.datomic.com/cloud/other-tools/REBL.html",
  "Portal": "https://github.com/djblue/portal",
  "Expectations": "https://github.com/clojure-expectations/clojure-test",
  "test.check": "https://github.com/clojure/test.check",
  "ClojureScript test": "https://clojurescript.org/tools/testing",
  "Etaoin": "https://github.com/clj-commons/etaoin",
  "Ghostwheel": "https://github.com/gnl/ghostwheel",
  "Statecharts test": "https://github.com/lucywang000/clj-statecharts",
  "Matcher-combinators": "https://github.com/nubank/matcher-combinators",
  "zprint": "https://github.com/kkinnear/zprint",
  "Eastwood": "https://github.com/jonase/eastwood",
  "joker lint": "https://joker-lang.org/",
  "Kibit": "https://github.com/jonase/kibit",
  "clojure-lsp diagnostics": "https://clojure-lsp.io/",
  "SonarClojure": "https://github.com/fsantiag/sonar-clojure",
  "lein-ancient": "https://github.com/xsc/lein-ancient",
  "Clojars deploy": "https://clojars.org/",
  "Bosquet": "https://github.com/zmedelis/bosquet",
  "clojure-openai": "https://github.com/wkok/openai-clojure",
  "OpenAI Clojure SDK": "https://github.com/wkok/openai-clojure",
  "libpython-clj (AI bridge)": "https://github.com/clj-python/libpython-clj",
  "scicloj.ml": "https://github.com/scicloj/scicloj.ml",
  "DeepDiamond": "https://github.com/uncomplicate/deep-diamond",
  "Cortex (legacy)": "https://github.com/originrose/cortex",
  "clj-llama": "https://github.com/phronmophobic/clj-llama",
  "MCP Clojure SDK": "https://github.com/unravel-team/mcp-clojure-sdk",
  "Stackage": "https://www.stackage.org/",
  "cabal-install": "https://www.haskell.org/cabal/",
  "stack snapshots": "https://docs.haskellstack.org/",
  "Nixpkgs": "https://github.com/NixOS/nixpkgs",
  "Shake": "https://shakebuild.com/",
  "Hadrian": "https://gitlab.haskell.org/ghc/ghc/-/tree/master/hadrian",
  "Nix build": "https://nixos.org/",
  "Hpack": "https://github.com/sol/hpack",
  "cabal v2-build": "https://cabal.readthedocs.io/",
  "IHP": "https://ihp.digitallyinduced.com/",
  "Happstack": "https://happstack.com/",
  "Snap": "http://snapframework.com/",
  "Reflex-FRP": "https://reflex-frp.org/",
  "Obelisk": "https://github.com/obsidiansystems/obelisk",
  "Beam": "https://haskell-beam.github.io/beam/",
  "Opaleye": "https://github.com/tomjaguarpaw/haskell-opaleye",
  "Selda": "https://selda.link/",
  "Hasql": "https://github.com/nikita-volkov/hasql",
  "HDBC": "https://github.com/hdbc/hdbc",
  "Squeal": "https://github.com/morphismtech/squeal",
  "Rel8": "https://rel8.readthedocs.io/",
  "Groundhog": "https://github.com/lykahb/groundhog",
  "wxHaskell": "https://wiki.haskell.org/WxHaskell",
  "FLTKHS": "https://github.com/deech/fltkhs",
  "Threepenny-gui": "https://hackage.haskell.org/package/threepenny-gui",
  "Monomer": "https://github.com/fjvallarino/monomer",
  "Reflex-DOM": "https://github.com/reflex-frp/reflex-dom",
  "SDL2 (Haskell)": "https://hackage.haskell.org/package/sdl2",
  "Brick (TUI)": "https://github.com/jtdaugherty/brick",
  "GHCi": "https://downloads.haskell.org/ghc/latest/docs/users_guide/ghci.html",
  "GHCJS": "https://github.com/ghcjs/ghcjs",
  "Asterius (WASM)": "https://github.com/tweag/asterius",
  "Play HTTP": "https://www.playframework.com/documentation/latest/JavaHttpServer",
  "Nerves": "https://nerves-project.org/",
  "Phoenix LiveView": "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  "Livebook": "https://livebook.dev/",
  "Ash Admin": "https://github.com/ash-project/ash_admin",
  "ClojureScript compiler": "https://clojurescript.org/",
  "Aleph": "https://github.com/clj-commons/aleph",
  "Haskell WASM backend": "https://ghc.gitlab.haskell.org/ghc/doc/users_guide/wasm.html",
  "Stack runner": "https://docs.haskellstack.org/",
  "Cabal runner": "https://cabal.readthedocs.io/",
  "Native (GHC)": "https://www.haskell.org/ghc/",
  "Docker Haskell": "https://hub.docker.com/_/haskell",
  "Hugs (legacy)": "https://www.haskell.org/hugs/",
  "IHP Admin": "https://ihp.digitallyinduced.com/",
  "Yesod Admin": "https://www.yesodweb.com/",
  "PostgREST UI (Haskell)": "https://postgrest.org/",
  "threepenny-gui dashboard": "https://hackage.haskell.org/package/threepenny-gui",
  "Monomer dashboard": "https://github.com/fjvallarino/monomer",
  "Reflex dashboard": "https://reflex-frp.org/",
  "Custom Haskell web UI": "https://www.haskell.org/",
  "Haskell Admin (custom)": "https://www.haskell.org/",
  "HUnit": "https://hackage.haskell.org/package/HUnit",
  "Hedgehog": "https://hedgehog.qa/",
  "Sydtest": "https://github.com/NorfairKing/sydtest",
  "hspec-wai": "https://hackage.haskell.org/package/hspec-wai",
  "Stylish Haskell": "https://github.com/haskell/stylish-haskell",
  "Brittany (legacy)": "https://github.com/lspitzner/brittany",
  "Stan": "https://github.com/kowainik/stan",
  "GHC warnings": "https://downloads.haskell.org/ghc/latest/docs/users_guide/using-warnings.html",
  "cabal-fmt": "https://github.com/phadej/cabal-fmt",
  "hie-bios diagnostics": "https://github.com/haskell/hie-bios",
  "Haskell CI (haskell-ci)": "https://github.com/haskell-CI/haskell-ci",
  "Docker Haskell CI": "https://hub.docker.com/_/haskell",
  "Hasktorch": "https://hasktorch.github.io/",
  "grenade": "https://github.com/HuwCampbell/grenade",
  "simple-neural-networks": "https://hackage.haskell.org/package/simple-neural-networks",
  "OpenAI Haskell client": "https://github.com/mercurialsoftware/openai-hs",
  "LangChain Haskell (community)": "https://github.com/tusharad/langchain-hs",
  "HLearn": "https://github.com/mikeizbicki/HLearn",
  "TensorFlow Haskell bindings": "https://github.com/tensorflow/haskell",
  "Ollama HTTP (Haskell)": "https://ollama.com/",
  "ML in Haskell (community)": "https://hackage.haskell.org/packages/tag/machine-learning",
  "Conduit AI pipelines": "https://github.com/snoyberg/conduit",
  "NixOS deploy": "https://nixos.org/",
  "GHCup": "https://www.haskell.org/ghcup/",
  "Paket CLI": "https://fsprojects.github.io/Paket/",
  "TeamCity Build": "https://www.jetbrains.com/teamcity/",
  "Azure DevOps Build": "https://azure.microsoft.com/products/devops/pipelines",
  "ASP.NET Web Forms": "https://learn.microsoft.com/aspnet/web-forms/",
  "Web API": "https://learn.microsoft.com/aspnet/web-api/",
  "DotVVM": "https://www.dotvvm.com/",
  "Owin/Katana": "https://learn.microsoft.com/aspnet/aspnet/overview/owin-and-katana/",
  "ADO.NET": "https://learn.microsoft.com/dotnet/framework/data/adonet/",
  "LINQ to SQL": "https://learn.microsoft.com/dotnet/framework/data/adonet/sql/linq/",
  "Telerik Data Access": "https://www.telerik.com/products/orm.aspx",
  "Entity Framework 6": "https://learn.microsoft.com/ef/ef6/",
  "DataSet/TableAdapter": "https://learn.microsoft.com/visualstudio/data-tools/dataset-tools-in-visual-studio",
  "Firebase (REST)": "https://firebase.google.com/docs/reference/rest/database",
  "Windows Forms": "https://learn.microsoft.com/dotnet/desktop/winforms/",
  "Xamarin.Forms": "https://learn.microsoft.com/xamarin/xamarin-forms/",
  "Console Apps": "https://learn.microsoft.com/dotnet/core/tutorials/with-visual-studio",
  "VB6 Migration Forms": "https://learn.microsoft.com/dotnet/visual-basic/",
  "DevExpress WinForms": "https://www.devexpress.com/products/net/controls/winforms/",
  "Telerik UI for WinForms": "https://www.telerik.com/products/winforms.aspx",
  ".NET Framework": "https://dotnet.microsoft.com/download/dotnet-framework",
  "Blazor Server Runtime": "https://learn.microsoft.com/aspnet/core/blazor/hosting-models#blazor-server",
  ".NET Native AOT": "https://learn.microsoft.com/dotnet/core/deploying/native-aot/",
  "DevExpress Dashboard": "https://www.devexpress.com/products/net/dashboard/",
  "Telerik Reporting": "https://www.telerik.com/products/reporting.aspx",
  "Power BI Embedded": "https://powerbi.microsoft.com/power-bi-embedded/",
  "Blazor Admin (interop)": "https://dotnet.microsoft.com/apps/aspnet/web-apps/blazor",
  "ASP.NET Web Forms Dashboard": "https://learn.microsoft.com/aspnet/web-forms/",
  "DotNetDash": "https://github.com/dotnetdash/dotnetdash",
  "Custom WinForms Dashboard": "https://learn.microsoft.com/dotnet/desktop/winforms/",
  "Coverlet": "https://github.com/coverlet-coverage/coverlet",
  "NSubstitute": "https://nsubstitute.github.io/",
  "CodeRush": "https://www.devexpress.com/products/coderush/",
  "Visual Studio Code Analysis": "https://learn.microsoft.com/visualstudio/code-quality/",
  "Azure OpenAI SDK": "https://learn.microsoft.com/azure/ai-services/openai/",
  "ML.NET": "https://dotnet.microsoft.com/apps/machinelearning-ai/ml-dotnet",
  "PromptFlow": "https://microsoft.github.io/promptflow/",
  "FoxGet": "https://github.com/VFPX/FoxGet",
  "ProjectHook packages": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/aa975814(v=vs.71)",
  "Manual libraries": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Git submodules (libs)": "https://git-scm.com/docs/git-submodule",
  "CodePlex archives": "https://archive.codeplex.com/",
  "GitHub VFPX repos": "https://github.com/VFPX",
  "West-Wind Tools": "https://west-wind.com/",
  "FoxInCloud packages": "https://foxincloud.com/",
  "VFP Build Project": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/aa975720(v=vs.71)",
  "VFP9 SP2": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/mt490117(v=msdn.10)",
  "InstallShield (legacy)": "https://www.revenera.com/install/products/installshield",
  "Thor build tools": "https://github.com/VFPX/Thor",
  "VFP Compiler": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "DeployFox": "https://github.com/JoelLeach/DeployFox",
  "ActiveVFP": "https://github.com/activevfp/activevfp",
  "FoxWeb": "http://www.foxweb.com/",
  "VFP2IIS": "https://github.com/vfp2iis/vfp2iis",
  "RestFox": "https://github.com/Irwin1985/RestFox",
  "FoxServer": "https://github.com/VFPX",
  "Web Connection": "https://webconnection.west-wind.com/",
  "COM+ Web Services": "https://learn.microsoft.com/windows/win32/cossdk/component-services-portal",
  "VFP native DBF engine": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "CursorAdapter": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/aa975822(v=vs.71)",
  "FoxPro SQL": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "CodePlex ORM libs": "https://archive.codeplex.com/",
  "West Wind Data": "https://github.com/RickStrahl/Westwind.Data",
  "VFP Entity Framework bridge": "https://github.com/VFPX",
  "ADO/OLEDB": "https://learn.microsoft.com/sql/ado/guide/appendixes/microsoft-ole-db-provider-for-sql-server",
  "SQL Pass-Through": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/aa977078(v=vs.71)",
  "Remote Views": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/aa977073(v=vs.71)",
  "DBF (native)": "https://www.dbase.com/",
  "FoxPro DBC": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP Forms": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP Visual Class Library": "https://github.com/VFPX/Thor",
  "FoxInCloud (web/desktop)": "https://foxincloud.com/",
  "GDIPlusX": "https://github.com/VFPX/GDIPlusX",
  "VFPX frameworks": "https://github.com/VFPX",
  "Stonefield Toolkit": "https://stonefield.com/",
  "West Wind wwClient": "https://github.com/RickStrahl/wwDotnetBridge",
  "ActiveX Controls": "https://learn.microsoft.com/windows/win32/com/activex-controls",
  "VFP Reports": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "ctl32 controls": "https://github.com/VFPX/ctl32",
  "VFP9 Runtime": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/mt490117(v=msdn.10)",
  "VFP8 Runtime": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Windows 32-bit Runtime": "https://learn.microsoft.com/windows/",
  "COM Runtime": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "FoxPro OLEDB Provider": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/mt490121(v=msdn.10)",
  "VFP Advanced (VFPA)": "https://github.com/VFPX/VFPA",
  "Wine (limited)": "https://www.winehq.org/",
  "IIS Runtime (web)": "https://www.iis.net/",
  "Windows Desktop": "https://learn.microsoft.com/windows/apps/",
  "SQL Server Linked Server": "https://learn.microsoft.com/sql/relational-databases/linked-servers/linked-servers-database-engine",
  "FoxInCloud Dashboard": "https://foxincloud.com/",
  "VFP Reports Dashboard": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "FastReport VFP": "https://www.fast-report.com/en/product/fast-report-vfp/",
  "Crystal Reports (VFP)": "https://www.sap.com/products/technology-platform/crystal-reports.html",
  "XFRX Reports": "http://www.xfrx.com/",
  "Excel Automation": "https://learn.microsoft.com/office/vba/api/overview/excel",
  "West Wind Reports": "https://webconnection.west-wind.com/",
  "Custom VFP Forms": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "SQL BI Dashboards": "https://powerbi.microsoft.com/",
  "FoxUnit": "https://github.com/VFPX/FoxUnit",
  "VFPUnit": "https://github.com/VFPX/VFPUnit",
  "MustangPeak Test": "https://github.com/VFPX",
  "FoxTDD": "https://github.com/VFPX/FoxTDD",
  "VFP Debugger": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Coverage Profiler": "https://github.com/VFPX/CoverageProfiler",
  "Unit Testing (VFPX)": "https://github.com/VFPX",
  "FoxBin2Prg diff tests": "https://github.com/fdbozzo/foxbin2prg",
  "Manual test harness": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP Code Analyst": "https://github.com/VFPX/CodeAnalyst",
  "Beautify (VFPX)": "https://github.com/VFPX/Beautify",
  "Thor Tools": "https://github.com/VFPX/Thor",
  "Source Control (VFPX)": "https://github.com/VFPX",
  "FoxRef": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Documenting Wizard": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Project Cleaner": "https://github.com/VFPX",
  "PEM Editor checks": "https://github.com/VFPX/PEMEditor",
  "Task Scheduler builds": "https://learn.microsoft.com/windows/win32/taskschd/task-scheduler-start-page",
  "Inno Setup pipelines": "https://jrsoftware.org/isinfo.php",
  "Custom scripts": "https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands",
  "Batch deploy scripts": "https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands",
  "OpenAI API via HTTP (VFP)": "https://platform.openai.com/docs/api-reference",
  "West Wind .NET bridge + AI": "https://github.com/RickStrahl/wwDotnetBridge",
  "COM interop AI SDK": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "REST API LLM clients": "https://platform.openai.com/docs/api-reference",
  "SQL Server ML Services bridge": "https://learn.microsoft.com/sql/machine-learning/sql-server-machine-learning-services",
  "Azure AI via HTTP": "https://learn.microsoft.com/azure/ai-services/",
  "Power Automate + VFP": "https://www.microsoft.com/power-platform/products/power-automate",
  "Windows Server (on-premise)": "https://learn.microsoft.com/windows-server/",
  "FoxInCloud hosting": "https://foxincloud.com/",
  "Remote Desktop Server": "https://learn.microsoft.com/windows-server/remote/remote-desktop-services/welcome-to-rds",
  "VMware/Hyper-V": "https://www.vmware.com/",
  "Citrix": "https://www.citrix.com/",
  "Manual includes": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524876(v=vs.90)",
  "IIS Modules": "https://www.iis.net/learn/get-started/introduction-to-iis/iis-modules-overview",
  "Chocolatey (server tooling)": "https://chocolatey.org/",
  "Web Platform Installer": "https://www.microsoft.com/web/downloads/platform.aspx",
  "Git libraries": "https://git-scm.com/",
  "COM components": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "WSC components": "https://learn.microsoft.com/previous-versions/windows/desktop/wsc/components",
  "Classic ASP includes": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524876(v=vs.90)",
  "Server packages": "https://www.iis.net/",
  "Batch scripts": "https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands",
  "XCOPY deploy": "https://learn.microsoft.com/windows-server/administration/windows-commands/xcopy",
  "Web Deploy": "https://www.iis.net/downloads/microsoft/web-deploy",
  "Classic ASP": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "ASP.NET (migration target)": "https://dotnet.microsoft.com/apps/aspnet",
  "WSC Components": "https://learn.microsoft.com/previous-versions/windows/desktop/wsc/components",
  "ASP AJAX (legacy)": "https://learn.microsoft.com/aspnet/web-forms/overview/older-versions-getting-started/aspnet-ajax/",
  "JScript ASP": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524720(v=vs.90)",
  "VBScript ASP": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "COM+ Services": "https://learn.microsoft.com/windows/win32/cossdk/component-services-portal",
  "ADO Web Apps": "https://learn.microsoft.com/sql/ado/guide/ado-introduction",
  "ASPInclude patterns": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524876(v=vs.90)",
  "ADO": "https://learn.microsoft.com/sql/ado/microsoft-activex-data-objects-ado",
  "ADO.NET (interop)": "https://learn.microsoft.com/dotnet/framework/data/adonet/",
  "SQL stored procedures": "https://learn.microsoft.com/sql/relational-databases/stored-procedures/stored-procedures-database-engine",
  "ADODB.Recordset": "https://learn.microsoft.com/sql/ado/reference/ado-api/recordset-object-ado",
  "Command/Parameter objects": "https://learn.microsoft.com/sql/ado/reference/ado-api/command-object-ado",
  "VBScript data classes": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/t0aew7h6(v=vs.84)",
  "COM data layers": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "Manual SQL mapping": "https://learn.microsoft.com/sql/ado/guide/data/",
  "Linq-to-SQL (migration)": "https://learn.microsoft.com/dotnet/framework/data/adonet/sql/linq/",
  "Entity Framework (migration)": "https://learn.microsoft.com/ef/ef6/",
  "FoxPro DBF": "https://www.dbase.com/",
  "Excel/CSV (ODBC)": "https://learn.microsoft.com/sql/odbc/microsoft/excel-driver-programming-considerations",
  "HTA (HTML Application)": "https://learn.microsoft.com/previous-versions/ms536496(v=vs.85)",
  "WScript Shell": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/aew9yb99(v=vs.84)",
  "VBScript + COM UI": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/t0aew7h6(v=vs.84)",
  "Internet Explorer Host": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752038(v=vs.85)",
  "ActiveX": "https://learn.microsoft.com/windows/win32/com/activex-controls",
  "Classic VB Forms (related)": "https://learn.microsoft.com/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy",
  ".NET WinForms (migration)": "https://learn.microsoft.com/dotnet/desktop/winforms/",
  "PowerShell GUI": "https://learn.microsoft.com/powershell/scripting/samples/creating-a-custom-input-box?view=powershell-7.4",
  "IIS ASP Runtime": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "VBScript Engine": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/t0aew7h6(v=vs.84)",
  "JScript Engine": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/hbxc2t98(v=vs.84)",
  "COM/DCOM": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "PWS (legacy)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "Windows Server IIS": "https://www.iis.net/",
  "Classic ASP on IIS 10": "https://learn.microsoft.com/iis/application-frameworks/running-classic-asp-applications-on-iis-7-and-iis-8/classic-asp-not-installed-by-default-on-iis",
  "Classic ASP Admin (custom)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "IIS Manager": "https://learn.microsoft.com/iis/get-started/getting-started-with-iis/getting-started-with-the-iis-manager-in-iis-7-and-iis-8",
  "Crystal Reports": "https://www.sap.com/products/technology-platform/crystal-reports.html",
  "Excel Web Reports": "https://learn.microsoft.com/office/vba/api/overview/excel",
  "Access Web Reports": "https://support.microsoft.com/office/create-a-report-in-access-6b9b4b9f-9f3f-4c6e-8a2a-8a1e2e9f1f7f",
  "ASP-based CMS admin": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "Custom SQL dashboards": "https://powerbi.microsoft.com/",
  "Power BI (embed)": "https://powerbi.microsoft.com/power-bi-embedded/",
  "ASPUnit": "https://github.com/aspunit/aspunit",
  "WScript test scripts": "https://learn.microsoft.com/windows-server/administration/windows-commands/wscript",
  "Postman (API)": "https://www.postman.com/",
  "VBScript assertions": "https://learn.microsoft.com/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/t0aew7h6(v=vs.84)",
  "IIS Failed Request Tracing": "https://learn.microsoft.com/iis/troubleshoot/using-failed-request-tracing/troubleshoot-with-failed-request-tracing",
  "Manual test scripts": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "HTTP smoke tests": "https://learn.microsoft.com/iis/troubleshoot/using-failed-request-tracing/troubleshoot-with-failed-request-tracing",
  "Pester (interop)": "https://pester.dev/",
  "VBScript syntax check (cscript)": "https://learn.microsoft.com/windows-server/administration/windows-commands/cscript",
  "ASP lint (community)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "Visual Studio legacy tools": "https://visualstudio.microsoft.com/vs/older-downloads/",
  "Code formatter scripts": "https://editorconfig.org/",
  "HTML validators": "https://validator.w3.org/",
  "Manual code review": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "SQL lint (stored procs)": "https://github.com/tsqllint/tsqllint",
  "MSDeploy pipelines": "https://www.iis.net/downloads/microsoft/web-deploy",
  "IIS Web Deploy": "https://www.iis.net/downloads/microsoft/web-deploy",
  "FTP/SFTP deploy scripts": "https://learn.microsoft.com/iis/publish/using-web-deploy/introduction-to-web-deploy",
  "OpenAI API via HTTP (VBScript)": "https://platform.openai.com/docs/api-reference",
  "Azure AI via REST": "https://learn.microsoft.com/azure/ai-services/",
  "COM HTTP + LLM APIs": "https://platform.openai.com/docs/api-reference",
  "Power Automate + AI": "https://www.microsoft.com/power-platform/products/power-automate",
  "Copilot Studio integration": "https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio",
  "Azure OpenAI REST": "https://learn.microsoft.com/azure/ai-services/openai/reference",
  "Gemini API via REST": "https://ai.google.dev/gemini-api/docs",
  "Custom REST LLM wrappers": "https://platform.openai.com/docs/api-reference",
  "GoDaddy Windows Hosting": "https://www.godaddy.com/hosting/windows-hosting",
  "HostGator Windows": "https://www.hostgator.com/windows-hosting",
  "Liquid Web": "https://www.liquidweb.com/",
  "Self-hosted IIS": "https://www.iis.net/",
  "std.http": "https://ziglang.org/documentation/master/std/#std.http",
  "FoxInCloud": "https://foxincloud.com/",
  "Expo": "https://expo.dev/",
  "Capacitor": "https://capacitorjs.com/",
  "Cordova (legacy)": "https://cordova.apache.org/",
  "Ionic": "https://ionicframework.com/",
  "Gomobile": "https://pkg.go.dev/golang.org/x/mobile/cmd/gomobile",
  "Ebiten (mobile)": "https://ebitengine.org/",
  "Tauri Mobile": "https://tauri.app/",
  "Dioxus Mobile": "https://dioxuslabs.com/",
  "Flutter (Rust FFI)": "https://flutter.dev/",
  "Slint (embedded/mobile)": "https://slint.dev/",
  "Bevy (mobile)": "https://bevyengine.org/",
  "Codename One": "https://www.codenameone.com/",
  "Android SDK": "https://developer.android.com/",
  "Jetpack Compose (Android)": "https://developer.android.com/compose",
  "React Native (Swift modules)": "https://reactnative.dev/",
  "Flutter (iOS)": "https://flutter.dev/",
  "Flutter (API backend)": "https://flutter.dev/",
  "Flutter (Dart)": "https://flutter.dev/",
  "Flutter (PHP API)": "https://flutter.dev/",
  "React Native (PHP API)": "https://reactnative.dev/",
  "React Native (Rails API)": "https://reactnative.dev/",
  "React Native (Scala.js)": "https://reactnative.dev/",
  "React Native (CLJS)": "https://reactnative.dev/",
  "React Native (ClojureScript)": "https://reactnative.dev/",
  "Hotwire Native": "https://native.hotwired.dev/",
  "Turbo Native (Rails)": "https://github.com/hotwired/turbo-ios",
  "Elixir Desktop (mobile-adjacent)": "https://github.com/elixir-desktop/desktop",
  "Phoenix + React Native": "https://phoenixframework.org/",
  "Defold": "https://defold.com/",
  "Solar2D (Corona)": "https://solar2d.com/",
  "LÃ–VE (mobile)": "https://love2d.org/",
  "Playdate SDK": "https://play.date/dev/",
  "Chaquopy (Android)": "https://chaquo.com/chaquopy/",
  "PWA (PHP backend)": "https://web.dev/progressive-web-apps/",
  "PWA backend": "https://web.dev/progressive-web-apps/",
  "Ionic (Ruby backend)": "https://ionicframework.com/",
  "Ionic (PHP backend)": "https://ionicframework.com/",
  "Laravel + NativePHP": "https://nativephp.com/",
  "Flame": "https://flame-engine.org/",
  "Flutter Web/PWA": "https://flutter.dev/multi-platform/web",
  "Flutter Desktop/Mobile": "https://flutter.dev/multi-platform",
  "ClojureDart (Flutter)": "https://github.com/Tensegritics/ClojureDart",
  "ClojureScript PWA": "https://clojurescript.org/",
  "Fulcro Native": "https://fulcro.fulcrologic.com/",
  "Avalonia Mobile": "https://avaloniaui.net/",
  "Qt (mobile)": "https://www.qt.io/",
  "Cocos2d-x": "https://www.cocos.com/en/cocos2d-x",
  "NDK (Android)": "https://developer.android.com/ndk",
  "OpenTelemetry JS": "https://opentelemetry.io/docs/languages/js/",
  "OpenTelemetry Python": "https://opentelemetry.io/docs/languages/python/",
  "OpenTelemetry Java": "https://opentelemetry.io/docs/languages/java/",
  "OpenTelemetry .NET": "https://opentelemetry.io/docs/languages/dotnet/",
  "OpenTelemetry Go": "https://opentelemetry.io/docs/languages/go/",
  "OpenTelemetry Rust": "https://opentelemetry.io/docs/languages/rust/",
  "OpenTelemetry PHP": "https://opentelemetry.io/docs/languages/php/",
  "OpenTelemetry Ruby": "https://opentelemetry.io/docs/languages/ruby/",
  "OpenTelemetry Swift": "https://opentelemetry.io/docs/languages/swift/",
  "OpenTelemetry C++": "https://opentelemetry.io/docs/languages/cpp/",
  "OpenTelemetry Erlang/Elixir": "https://opentelemetry.io/docs/languages/erlang/",
  "OpenTelemetry Haskell": "https://hackage.haskell.org/package/hs-opentelemetry-sdk",
  "OpenTelemetry (community)": "https://opentelemetry.io/",
  "OpenTelemetry C (limited)": "https://opentelemetry.io/docs/languages/cpp/",
  "OpenTelemetry Dart (community)": "https://pub.dev/packages/opentelemetry",
  "Pino": "https://getpino.io/",
  "Winston": "https://github.com/winstonjs/winston",
  "prom-client": "https://github.com/siimon/prom-client",
  "Datadog APM": "https://www.datadoghq.com/product/apm/",
  "Prometheus client": "https://prometheus.io/docs/instrumenting/clientlibs/",
  "Prometheus client (prom-client)": "https://github.com/siimon/prom-client",
  "Prometheus client_golang": "https://github.com/prometheus/client_golang",
  "Prometheus-net": "https://github.com/prometheus-net/prometheus-net",
  "Prometheus PHP client": "https://github.com/promphp/prometheus_client_php",
  "Prometheus client_ruby": "https://github.com/prometheus/client_ruby",
  "Prometheus (prometheus crate)": "https://crates.io/crates/prometheus",
  "Prometheus-cpp": "https://github.com/jupp0r/prometheus-cpp",
  "Prometheus C client": "https://github.com/digitalocean/prometheus-client-c",
  "Prometheus nginx-lua": "https://github.com/knyar/nginx-lua-prometheus",
  "Prometheus (custom exporter)": "https://prometheus.io/docs/instrumenting/writing_exporters/",
  "Prometheus (C interop)": "https://prometheus.io/",
  "Prometheus::Tiny": "https://metacpan.org/pod/Prometheus::Tiny",
  "Prometheus (prometheus-haskell)": "https://hackage.haskell.org/package/prometheus",
  "Prometheus Java client": "https://prometheus.github.io/client_java/",
  "PromEx/Prometheus": "https://github.com/akoutmos/prom_ex",
  "structlog": "https://www.structlog.org/",
  "Logback": "https://logback.qos.ch/",
  "SLF4J/Logback": "https://www.slf4j.org/",
  "Serilog": "https://serilog.net/",
  "Serilog/NLog": "https://serilog.net/",
  "NLog": "https://nlog-project.org/",
  "Sentry .NET": "https://docs.sentry.io/platforms/dotnet/",
  "Sentry Go": "https://docs.sentry.io/platforms/go/",
  "Sentry Rust": "https://docs.sentry.io/platforms/rust/",
  "Sentry PHP": "https://docs.sentry.io/platforms/php/",
  "Sentry Ruby": "https://docs.sentry.io/platforms/ruby/",
  "Sentry Elixir": "https://docs.sentry.io/platforms/elixir/",
  "Sentry Dart/Flutter": "https://docs.sentry.io/platforms/flutter/",
  "Sentry Cocoa": "https://docs.sentry.io/platforms/apple/",
  "Sentry Native": "https://docs.sentry.io/platforms/native/",
  "Sentry Lua": "https://github.com/cloudflare/raven-lua",
  "Sentry (HTTP API)": "https://docs.sentry.io/api/",
  "Sentry (REST API)": "https://docs.sentry.io/api/",
  "Sentry (C interop)": "https://docs.sentry.io/platforms/native/",
  "Application Insights": "https://learn.microsoft.com/azure/azure-monitor/app/app-insights-overview",
  "Firebase Crashlytics": "https://firebase.google.com/products/crashlytics",
  "Jaeger/Tempo": "https://grafana.com/oss/tempo/",
  "Jaeger/Zipkin": "https://www.jaegertracing.io/",
  "AppSignal": "https://www.appsignal.com/",
  "Log4D/QuickLogger": "https://github.com/exilon/QuickLogger",
  "EurekaLog/MadExcept": "https://www.eurekalog.com/",
  "Windows Event Log": "https://learn.microsoft.com/windows/win32/eventlog/event-logging",
  "West Wind Log4VFP": "https://github.com/RickStrahl/Westwind.Log4Net",
  "SQL audit logs": "https://learn.microsoft.com/sql/relational-databases/security/auditing/sql-server-audit-database-engine",
  "BullMQ": "https://bullmq.io/",
  "RabbitMQ (amqplib)": "https://www.rabbitmq.com/",
  "Kafka (kafkajs)": "https://kafka.js.org/",
  "Redis Pub/Sub (ioredis)": "https://github.com/redis/ioredis",
  "NATS (nats.js)": "https://github.com/nats-io/nats.js",
  "NATS (nats.go)": "https://github.com/nats-io/nats.go",
  "NATS (nats-py)": "https://github.com/nats-io/nats.py",
  "NATS (NATS.Net)": "https://github.com/nats-io/nats.net",
  "NATS (jnats)": "https://github.com/nats-io/nats.java",
  "NATS (async-nats)": "https://github.com/nats-io/nats.rs",
  "NATS (nats.swift)": "https://github.com/nats-io/nats.swift",
  "NATS (Gnat)": "https://github.com/nats-io/nats.ex",
  "NATS (lua-nats)": "https://github.com/DawnAngel/lua-nats",
  "NATS (nats.c)": "https://github.com/nats-io/nats.c",
  "NATS (dart-nats)": "https://github.com/chartchuo/dart-nats",
  "NATS (clj-nats)": "https://github.com/monkey-projects/clj-nats-async",
  "MassTransit": "https://masstransit.io/",
  "Sidekiq/Resque": "https://sidekiq.org/",
  "RabbitMQ (pika/celery)": "https://www.rabbitmq.com/",
  "Kafka (confluent-kafka/aiokafka)": "https://github.com/confluentinc/confluent-kafka-python",
  "Redis (redis-py)": "https://github.com/redis/redis-py",
  "Redis Streams (go-redis)": "https://redis.io/docs/latest/develop/data-types/streams/",
  "Redis Streams (redis-rs)": "https://docs.rs/redis/",
  "Redis (Sidekiq/Resque)": "https://redis.io/",
  "Redis (BullMQ/ioredis)": "https://redis.io/",
  "Redis Queue (Laravel Queue)": "https://laravel.com/docs/queues",
  "Redis (Lettuce/Jedis)": "https://redis.io/",
  "AWS SQS (aws-sdk)": "https://aws.amazon.com/sqs/",
  "AWS SQS SDK": "https://aws.amazon.com/sqs/",
  "Azure Service Bus": "https://azure.microsoft.com/products/service-bus",
  "Google Cloud Pub/Sub": "https://cloud.google.com/pubsub",
  "Apache Pulsar": "https://pulsar.apache.org/",
  "Pulsar (pulsar-client)": "https://pulsar.apache.org/",
  "Pulsar (pulsar-rs)": "https://github.com/streamnative/pulsar-rs",
  "pulsar4s": "https://github.com/CleverCloud/pulsar4s",
  "ZeroMQ": "https://zeromq.org/",
  "NSQ": "https://nsq.io/",
  "Beanstalkd": "https://beanstalkd.github.io/",
  "Symfony Messenger": "https://symfony.com/doc/current/messenger.html",
  "Resque": "https://github.com/resque/resque",
  "GraphQL": "https://graphql.org/",
  "WebSocket": "https://developer.mozilla.org/docs/Web/API/WebSockets_API",
  "REST": "https://restfulapi.net/",
  "SOAP": "https://www.w3.org/TR/soap/",
  "JSON-RPC": "https://www.jsonrpc.org/",
  "GraphQL (Apollo/GraphQL Yoga)": "https://graphql.org/",
  "GraphQL (Apollo/Nexus)": "https://www.apollographql.com/",
  "GraphQL (Strawberry/Graphene)": "https://strawberry.rocks/",
  "GraphQL (Spring GraphQL)": "https://spring.io/projects/spring-graphql",
  "GraphQL (HotChocolate)": "https://chillicream.com/docs/hotchocolate/",
  "GraphQL (gqlgen)": "https://gqlgen.com/",
  "GraphQL (async-graphql)": "https://async-graphql.github.io/async-graphql/",
  "GraphQL (lighthouse/webonyx)": "https://lighthouse-php.com/",
  "GraphQL (graphql-ruby)": "https://graphql-ruby.org/",
  "GraphQL (KGraphQL/Spring GraphQL)": "https://kgraphql.io/",
  "GraphQL (Sangria/Caliban)": "https://sangria-graphql.github.io/",
  "GraphQL (Absinthe)": "https://absinthe-graphql.org/",
  "GraphQL (lua-graphql)": "https://github.com/bjornbytes/graphql-lua",
  "GraphQL (GraphQL.pm)": "https://metacpan.org/pod/GraphQL",
  "GraphQL (cpp-graphqlgen)": "https://github.com/microsoft/cppgraphqlgen",
  "GraphQL (Morpheus)": "https://morpheusgraphql.com/",
  "GraphQL (Lacinia)": "https://lacinia.readthedocs.io/",
  "GraphQL (Graphiti)": "https://github.com/GraphQLSwift/Graphiti",
  "GraphQL (graphql_flutter/ferry)": "https://pub.dev/packages/graphql_flutter",
  "gRPC (grpc-js)": "https://github.com/grpc/grpc-node",
  "gRPC (grpcio)": "https://grpc.io/docs/languages/python/",
  "gRPC (grpc-java)": "https://grpc.io/docs/languages/java/",
  "gRPC (Grpc.AspNetCore)": "https://learn.microsoft.com/aspnet/core/grpc/",
  "gRPC (grpc-go)": "https://grpc.io/docs/languages/go/",
  "gRPC (tonic)": "https://github.com/hyperium/tonic",
  "gRPC (grpc-php)": "https://grpc.io/docs/languages/php/",
  "gRPC (grpc-ruby)": "https://grpc.io/docs/languages/ruby/",
  "gRPC (grpc-kotlin)": "https://github.com/grpc/grpc-kotlin",
  "gRPC (ts-proto)": "https://github.com/stephenh/ts-proto",
  "gRPC (grpc)": "https://grpc.io/",
  "gRPC (C core)": "https://grpc.io/docs/languages/cpp/",
  "gRPC (grpc-swift)": "https://github.com/grpc/grpc-swift",
  "gRPC (grpc-dart)": "https://pub.dev/packages/grpc",
  "gRPC (ScalaPB/Akka gRPC)": "https://doc.akka.io/docs/akka-grpc/current/",
  "gRPC (grpc-elixir)": "https://github.com/elixir-grpc/grpc",
  "gRPC (grpc-haskell)": "https://github.com/awakesecurity/gRPC-haskell",
  "gRPC (protojure)": "https://github.com/protojure/protojure",
  "WebSocket (ws/Socket.IO)": "https://socket.io/",
  "WebSocket (Starlette/Channels)": "https://www.starlette.io/websockets/",
  "WebSocket (Spring)": "https://docs.spring.io/spring-framework/reference/web/websocket.html",
  "WebSocket (gorilla/websocket)": "https://github.com/gorilla/websocket",
  "WebSocket (tokio-tungstenite)": "https://github.com/snapview/tokio-tungstenite",
  "WebSocket (Ratchet/Swoole)": "https://github.com/ratchetphp/Ratchet",
  "WebSocket (Action Cable)": "https://guides.rubyonrails.org/action_cable_overview.html",
  "WebSocket (Ktor)": "https://ktor.io/docs/server-websockets.html",
  "WebSocket (Socket.IO/ws)": "https://socket.io/",
  "WebSocket (Boost.Beast/uWebSockets)": "https://github.com/uNetworking/uWebSockets",
  "WebSocket (libwebsockets)": "https://libwebsockets.org/",
  "WebSocket (Vapor/WebSocketKit)": "https://docs.vapor.codes/websockets/",
  "WebSocket (dart:io/web_socket_channel)": "https://pub.dev/packages/web_socket_channel",
  "WebSocket (Akka HTTP)": "https://doc.akka.io/docs/akka-http/current/server-side/websocket-support.html",
  "WebSocket (Phoenix Channels)": "https://hexdocs.pm/phoenix/channels.html",
  "WebSocket (Mojolicious)": "https://docs.mojolicious.org/Mojolicious/Guides/Tutorial#WebSockets",
  "WebSocket (lua-resty-websocket)": "https://github.com/openresty/lua-resty-websocket",
  "WebSocket (http-kit)": "https://github.com/http-kit/http-kit",
  "WebSocket (Indy/TMS)": "https://www.indyproject.org/",
  "WebSocket (zap/ws)": "https://github.com/zigzap/zap",
  "Sentry SDK": "https://sentry.io/",
  "LibGDX": "https://libgdx.com/",
  "JMS (ActiveMQ/Artemis)": "https://activemq.apache.org/components/artemis/",
  "Unity (mobile)": "https://unity.com/",
  "Connect RPC": "https://connectrpc.com/",
  "zap/zerolog": "https://github.com/uber-go/zap",
  "tracing/log": "https://github.com/tokio-rs/tracing",
  "Monolog": "https://github.com/Seldaek/monolog",
  "Semantic Logger/Lograge": "https://github.com/reidmorrison/semantic_logger",
  "Jetpack Compose Multiplatform": "https://www.jetbrains.com/compose-multiplatform/",
  "Kotlin Coroutines channels": "https://kotlinlang.org/docs/channels.html",
  "Micrometer": "https://micrometer.io/",
  "Unreal Engine": "https://www.unrealengine.com/",
  "SDL2 (mobile)": "https://www.libsdl.org/",
  "spdlog/glog": "https://github.com/gabime/spdlog",
  "SDL2": "https://www.libsdl.org/",
  "MQTT (Paho C)": "https://eclipse.dev/paho/",
  "syslog/log4c": "https://www.rfc-editor.org/rfc/rfc5424",
  "Collectd/StatsD": "https://collectd.org/",
  "UIKit": "https://developer.apple.com/documentation/uikit",
  "KMM (interop)": "https://kotlinlang.org/docs/multiplatform.html",
  "MQTT (CocoaMQTT)": "https://github.com/emqx/CocoaMQTT",
  "OSLog/SwiftLog": "https://developer.apple.com/documentation/os/logging",
  "Metrics (swift-metrics)": "https://github.com/apple/swift-metrics",
  "Datadog iOS": "https://docs.datadoghq.com/mobile/",
  "Firebase Cloud Messaging": "https://firebase.google.com/docs/cloud-messaging",
  "logger": "https://pub.dev/packages/logger",
  "Datadog Flutter": "https://docs.datadoghq.com/real_user_monitoring/mobile_and_tv_monitoring/flutter/",
  "Android (Scala)": "https://scala-android.org/",
  "Akka actors": "https://akka.io/",
  "Logger/Telemetry": "https://hexdocs.pm/logger/Logger.html",
  "WASM/PWA": "https://web.dev/progressive-web-apps/",
  "Mach (experimental)": "https://machengine.org/",
  "HTTP/JSON APIs": "https://developer.mozilla.org/docs/Web/HTTP",
  "MQTT (C interop)": "https://mqtt.org/",
  "std.log": "https://ziglang.org/documentation/master/std/#std.log",
  "OpenTelemetry C interop": "https://opentelemetry.io/",
  "Micrometer/Prometheus": "https://micrometer.io/",
  "Prometheus (client_java)": "https://prometheus.github.io/client_java/",
  "JMS": "https://jakarta.ee/specifications/messaging/",
  "ActiveMQ/Artemis": "https://activemq.apache.org/components/artemis/",
  "Socket.IO": "https://socket.io/",
  "JSON-RPC (JSON::RPC)": "https://metacpan.org/pod/JSON::RPC",
  "SOAP (SOAP::Lite)": "https://metacpan.org/pod/SOAP::Lite",
  "SOAP (WSDL Importer)": "https://docwiki.embarcadero.com/RADStudio/en/Using_Web_Services",
  "REST (Express/Fastify)": "https://expressjs.com/",
  "REST (FastAPI/Django REST)": "https://fastapi.tiangolo.com/",
  "REST (Spring MVC/JAX-RS)": "https://spring.io/guides/gs/rest-service",
  "REST (ASP.NET Core Web API)": "https://learn.microsoft.com/aspnet/core/web-api/",
  "REST (net/http/Gin)": "https://gin-gonic.com/",
  "REST (Axum/Actix)": "https://github.com/tokio-rs/axum",
  "REST (Laravel/Symfony)": "https://laravel.com/docs/routing",
  "REST (Rails/Grape)": "https://guides.rubyonrails.org/api_app.html",
  "REST (Ktor/Spring)": "https://ktor.io/",
  "REST (NestJS/Fastify)": "https://nestjs.com/",
  "REST (Drogon/Oat++)": "https://drogon.org/",
  "REST (libmicrohttpd)": "https://www.gnu.org/software/libmicrohttpd/",
  "REST (Vapor)": "https://vapor.codes/",
  "REST (shelf/dart_frog)": "https://pub.dev/packages/shelf",
  "REST (Akka HTTP/http4s)": "https://doc.akka.io/docs/akka-http/current/",
  "REST (Phoenix)": "https://hexdocs.pm/phoenix/routing.html",
  "REST (OpenResty/Lapis)": "https://leafo.net/lapis/",
  "REST (Mojolicious/Dancer2)": "https://mojolicious.org/",
  "REST (DelphiMVCFramework/MARS)": "https://github.com/danieleteti/delphimvcframework",
  "REST (Ring/Compojure)": "https://github.com/ring-clojure/ring",
  "REST (Servant/Scotty)": "https://www.servant.dev/",
  "REST (ASP/JSON)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "SOAP (JAX-WS)": "https://jakarta.ee/specifications/xml-web-services/",
  "SOAP (CoreWCF)": "https://github.com/CoreWCF/CoreWCF",
  "SOAP (ext-soap)": "https://www.php.net/manual/en/book.soap.php",
  "SOAP (MSXML)": "https://learn.microsoft.com/previous-versions/windows/desktop/ms763742(v=vs.85)",
  "SOAP/WCF": "https://learn.microsoft.com/dotnet/framework/wcf/",
  "SOAP (COM)": "https://learn.microsoft.com/windows/win32/wsw/portal",
  "HTTP/CGI": "https://datatracker.ietf.org/doc/html/rfc3875",
  "HTTP (Pegasus)": "https://github.com/EvandroLG/pegasus.lua",
  "HTTP (WinHTTP)": "https://learn.microsoft.com/windows/win32/winhttp/winhttp-start-page",
  "HTTP (Request/Response)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524948(v=vs.90)",
  "Pulsar (pulsar4s)": "https://github.com/CleverCloud/pulsar4s",
  "Phoenix PubSub": "https://hexdocs.pm/phoenix_pubsub/Phoenix.PubSub.html",
  "StatsD/metrics (custom)": "https://github.com/statsd/statsd",
  "OpenResty queues": "https://openresty.org/",
  "lua-log/nginx logs": "https://nginx.org/en/docs/ngx_core_module.html#error_log",
  "Kong observability": "https://docs.konghq.com/hub/?category=logging",
  "Perl (backend API)": "https://www.perl.org/",
  "Mojolicious API": "https://mojolicious.org/",
  "Dancer2 API": "https://perldancer.org/",
  "ActiveMQ (STOMP)": "https://activemq.apache.org/components/classic/",
  "Beanstalk (Beanstalk::Client)": "https://metacpan.org/pod/Beanstalk::Client",
  "Log::Log4perl": "https://metacpan.org/pod/Log::Log4perl",
  "Delphi Mobile (iOS/Android)": "https://www.embarcadero.com/products/rad-studio",
  "TMS FMX": "https://www.tmssoftware.com/site/tmsfmxuipack.asp",
  "RAD Studio Mobile": "https://www.embarcadero.com/products/rad-studio",
  "MQTT (TMS MQTT)": "https://www.tmssoftware.com/site/tmsmqtt.asp",
  "MSMQ (COM)": "https://learn.microsoft.com/previous-versions/windows/desktop/msmq/ms711472(v=vs.85)",
  "MSMQ": "https://learn.microsoft.com/previous-versions/windows/desktop/msmq/ms711472(v=vs.85)",
  "core.async": "https://github.com/clojure/core.async",
  "clojure.tools.logging": "https://github.com/clojure/tools.logging",
  "Metrics-clojure": "https://metrics-clojure.readthedocs.io/",
  "Reflex Native (experimental)": "https://reflex-frp.org/",
  "Haskell (API backend)": "https://www.haskell.org/",
  "katip/fast-logger": "https://github.com/Soostone/katip",
  "ekg": "https://hackage.haskell.org/package/ekg",
  "Auth.js (NextAuth)": "https://authjs.dev/",
  "NextAuth": "https://authjs.dev/",
  "Auth.js": "https://authjs.dev/",
  "Passport.js": "https://www.passportjs.org/",
  "Lucia": "https://lucia-auth.com/",
  "Clerk": "https://clerk.com/",
  "Firebase Auth": "https://firebase.google.com/products/auth",
  "Supabase Auth": "https://supabase.com/auth",
  "Supabase Storage": "https://supabase.com/storage",
  "Authlib": "https://authlib.org/",
  "Django Allauth": "https://docs.allauth.org/",
  "FastAPI Users": "https://fastapi-users.github.io/fastapi-users/",
  "python-jose/PyJWT": "https://github.com/mpdavis/python-jose",
  "PyJWT": "https://pyjwt.readthedocs.io/",
  "Keycloak (OIDC)": "https://www.keycloak.org/",
  "Keycloak": "https://www.keycloak.org/",
  "Spring Security": "https://spring.io/projects/spring-security",
  "Apache Shiro": "https://shiro.apache.org/",
  "Pac4j": "https://www.pac4j.org/",
  "JWT (jjwt)": "https://github.com/jwtk/jjwt",
  "jjwt": "https://github.com/jwtk/jjwt",
  "ASP.NET Core Identity": "https://learn.microsoft.com/aspnet/core/security/authentication/identity",
  "IdentityServer/Duende": "https://duendesoftware.com/products/identityserver",
  "Duende IdentityServer": "https://duendesoftware.com/products/identityserver",
  "Microsoft Entra ID": "https://www.microsoft.com/security/business/identity-access/microsoft-entra-id",
  "Auth0 .NET SDK": "https://auth0.com/docs/libraries/auth0-dotnet",
  "JWT Bearer Auth": "https://learn.microsoft.com/aspnet/core/security/authentication/jwt-authn",
  "JWT": "https://jwt.io/",
  "Authelia (integrasi)": "https://www.authelia.com/",
  "Authelia": "https://www.authelia.com/",
  "golang-jwt/jwt": "https://github.com/golang-jwt/jwt",
  "jsonwebtoken": "https://github.com/Keats/jsonwebtoken",
  "oauth2-rs": "https://github.com/ramosbugs/oauth2-rs",
  "openidconnect-rs": "https://github.com/ramosbugs/openidconnect-rs",
  "axum-login": "https://github.com/maxcountryman/axum-login",
  "Laravel Sanctum/Passport": "https://laravel.com/docs/sanctum",
  "Laravel Sanctum": "https://laravel.com/docs/sanctum",
  "Laravel Passport": "https://laravel.com/docs/passport",
  "Symfony Security": "https://symfony.com/doc/current/security.html",
  "Auth0 PHP SDK": "https://auth0.com/docs/libraries/auth0-php",
  "Firebase JWT": "https://github.com/firebase/php-jwt",
  "Devise": "https://github.com/heartcombo/devise",
  "OmniAuth": "https://github.com/omniauth/omniauth",
  "Doorkeeper": "https://github.com/doorkeeper-gem/doorkeeper",
  "Rodauth": "https://rodauth.jeremyevans.net/",
  "Sorcery": "https://github.com/Sorcery/sorcery",
  "Elasticsearch JS": "https://www.elastic.co/guide/en/elasticsearch/client/javascript-api/current/index.html",
  "Meilisearch JS": "https://www.meilisearch.com/docs/clients/javascript",
  "Typesense JS": "https://typesense.org/docs/latest/api/",
  "Algolia JS": "https://www.algolia.com/doc/libraries/javascript/v5/",
  "OpenSearch JS": "https://opensearch.org/docs/latest/clients/javascript/index/",
  "Elasticsearch-py": "https://elasticsearch-py.readthedocs.io/",
  "Meilisearch Python": "https://www.meilisearch.com/docs/clients/python",
  "Typesense Python": "https://typesense.org/docs/latest/api/",
  "Whoosh": "https://whoosh.readthedocs.io/",
  "Algolia Python": "https://www.algolia.com/doc/libraries/python/",
  "Elasticsearch Java": "https://www.elastic.co/guide/en/elasticsearch/client/java-api-client/current/index.html",
  "OpenSearch Java": "https://opensearch.org/docs/latest/clients/java/",
  "Apache Lucene": "https://lucene.apache.org/",
  "SolrJ": "https://solr.apache.org/guide/solr/latest/deployment-guide/solrj.html",
  "Typesense Java": "https://typesense.org/docs/latest/api/",
  "Elasticsearch .NET": "https://www.elastic.co/guide/en/elasticsearch/client/net-api/current/index.html",
  "NEST/OpenSearch .NET": "https://opensearch.org/docs/latest/clients/dot-net/",
  "Azure AI Search SDK": "https://learn.microsoft.com/azure/search/",
  "Lucene.NET": "https://lucenenet.apache.org/",
  "Typesense .NET": "https://typesense.org/docs/latest/api/",
  "Elasticsearch Go": "https://github.com/elastic/go-elasticsearch",
  "Bleve": "https://blevesearch.com/",
  "Meilisearch Go": "https://github.com/meilisearch/meilisearch-go",
  "Typesense Go": "https://github.com/typesense/typesense-go",
  "OpenSearch Go": "https://github.com/opensearch-project/opensearch-go",
  "Elasticsearch Rust": "https://github.com/elastic/elasticsearch-rs",
  "Typesense Rust": "https://github.com/typesense/typesense-rust",
  "Sonic": "https://github.com/valeriansaliou/sonic",
  "Xapian": "https://xapian.org/",
  "CLucene": "https://clucene.sourceforge.net/",
  "SQLite FTS5": "https://www.sqlite.org/fts5.html",
  "AWS S3 SDK": "https://aws.amazon.com/s3/",
  "MinIO JS": "https://min.io/docs/minio/linux/developers/javascript/minio-javascript.html",
  "Cloudflare R2 (S3 API)": "https://developers.cloudflare.com/r2/",
  "Google Cloud Storage SDK": "https://cloud.google.com/storage/docs",
  "boto3 (S3)": "https://boto3.amazonaws.com/v1/documentation/api/latest/reference/services/s3.html",
  "MinIO Python": "https://min.io/docs/minio/linux/developers/python/minio-py.html",
  "google-cloud-storage": "https://cloud.google.com/python/docs/reference/storage/latest",
  "Azure Blob Storage SDK": "https://learn.microsoft.com/azure/storage/blobs/",
  "s3fs": "https://s3fs.readthedocs.io/",
  "AWS SDK for Java (S3)": "https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/examples-s3.html",
  "MinIO Java": "https://min.io/docs/minio/linux/developers/java/minio-java.html",
  "Google Cloud Storage": "https://cloud.google.com/storage",
  "Apache jclouds": "https://jclouds.apache.org/",
  "AWSSDK.S3": "https://docs.aws.amazon.com/sdk-for-net/v3/developer-guide/csharp_s3_code_examples.html",
  "Azure.Storage.Blobs": "https://learn.microsoft.com/dotnet/api/overview/azure/storage.blobs-readme",
  "Google.Cloud.Storage.V1": "https://cloud.google.com/dotnet/docs/reference/Google.Cloud.Storage.V1/latest",
  "MinIO .NET": "https://min.io/docs/minio/linux/developers/dotnet/minio-dotnet.html",
  "MinIO Go": "https://min.io/docs/minio/linux/developers/go/minio-go.html",
  "Google Cloud Storage Go": "https://cloud.google.com/storage/docs/reference/libraries#client-libraries-install-go",
  "Azure Blob SDK Go": "https://learn.microsoft.com/azure/storage/blobs/storage-quickstart-blobs-go",
  "aws-sdk-s3": "https://docs.rs/aws-sdk-s3/",
  "rust-s3": "https://crates.io/crates/rust-s3",
  "object_store": "https://docs.rs/object_store/",
  "opendal": "https://opendal.apache.org/",
  "azure_storage_blobs": "https://docs.rs/azure_storage_blobs/",
  "Flysystem": "https://flysystem.thephpleague.com/",
  "MinIO (S3 compatible)": "https://min.io/",
  "Google Cloud Storage PHP": "https://cloud.google.com/php/docs/reference/cloud-storage/latest",
  "Azure Blob SDK PHP": "https://learn.microsoft.com/azure/storage/blobs/storage-quickstart-blobs-php",
  "Terraform CDK (TS)": "https://developer.hashicorp.com/terraform/cdktf",
  "Pulumi (TypeScript)": "https://www.pulumi.com/docs/languages-sdks/javascript/",
  "AWS CDK": "https://aws.amazon.com/cdk/",
  "Serverless Framework": "https://www.serverless.com/",
  "Pulumi (Python)": "https://www.pulumi.com/docs/languages-sdks/python/",
  "AWS CDK (Python)": "https://docs.aws.amazon.com/cdk/v2/guide/work-with-cdk-python.html",
  "Terraform (HCL + wrappers)": "https://www.terraform.io/",
  "Pulumi (Java)": "https://www.pulumi.com/docs/languages-sdks/java/",
  "Terraform (HCL)": "https://www.terraform.io/",
  "Jenkins (pipeline as code)": "https://www.jenkins.io/doc/book/pipeline-as-code/",
  "Pulumi (.NET)": "https://www.pulumi.com/docs/languages-sdks/dotnet/",
  "AWS CDK (.NET)": "https://docs.aws.amazon.com/cdk/v2/guide/work-with-cdk-csharp.html",
  "Bicep (Azure)": "https://learn.microsoft.com/azure/azure-resource-manager/bicep/",
  "Cake/Fake deploy scripts": "https://cakebuild.net/",
  "Pulumi (Go)": "https://www.pulumi.com/docs/languages-sdks/go/",
  "Crossplane (Go ecosystem)": "https://www.crossplane.io/",
  "Kubernetes client-go": "https://github.com/kubernetes/client-go",
  "Packer (Go)": "https://www.packer.io/",
  "Nix (interop)": "https://nixos.org/",
  "Kubernetes (kube-rs)": "https://kube.rs/",
  "Envoy (PHP deploy)": "https://laravel.com/docs/envoy",
  "Chef": "https://www.chef.io/",
  "Puppet": "https://www.puppet.com/",
  "Vagrant (Ruby)": "https://www.vagrantup.com/",
  "Fabric": "https://www.fabfile.org/",
  "Gradle deploy scripts": "https://gradle.org/",
  "Cloudinary SDK": "https://cloudinary.com/documentation",
  "Algolia": "https://www.algolia.com/",
  "AWS SDK v3 (S3)": "https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/s3/",
  "Cloudflare R2": "https://developers.cloudflare.com/r2/",
  "UploadThing": "https://uploadthing.com/",
  "Casbin": "https://casbin.org/",
  "Goth": "https://github.com/markbates/goth",
  "AWS SDK Go v2 (S3)": "https://aws.github.io/aws-sdk-go-v2/docs/",
  "rclone (integration)": "https://rclone.org/",
  "Tantivy": "https://github.com/quickwit-oss/tantivy",
  "Elasticsearch PHP": "https://www.elastic.co/guide/en/elasticsearch/client/php-api/current/index.html",
  "Meilisearch PHP": "https://www.meilisearch.com/docs/clients/php",
  "Typesense PHP": "https://typesense.org/docs/latest/api/",
  "Laravel Scout": "https://laravel.com/docs/scout",
  "Algolia PHP": "https://www.algolia.com/doc/libraries/php/",
  "AWS SDK PHP (S3)": "https://docs.aws.amazon.com/sdk-for-php/",
  "Elasticsearch Ruby": "https://github.com/elastic/elasticsearch-ruby",
  "Searchkick": "https://github.com/ankane/searchkick",
  "Meilisearch Ruby": "https://github.com/meilisearch/meilisearch-ruby",
  "Ransack": "https://github.com/activerecord-hackery/ransack",
  "Algolia Ruby": "https://www.algolia.com/doc/libraries/ruby/",
  "fog-aws": "https://github.com/fog/fog-aws",
  "shrine": "https://shrinerb.com/",
  "ActiveStorage (S3/GCS/Azure)": "https://guides.rubyonrails.org/active_storage_overview.html",
  "Ktor Auth": "https://ktor.io/docs/server-auth.html",
  "AWS SDK Kotlin (S3)": "https://aws.amazon.com/sdk-for-kotlin/",
  "Azure Blob SDK": "https://learn.microsoft.com/azure/storage/blobs/",
  "Ktor client (S3 API)": "https://ktor.io/",
  "Gradle Kotlin DSL": "https://docs.gradle.org/current/userguide/kotlin_dsl.html",
  "TeamCity DSL": "https://www.jetbrains.com/help/teamcity/kotlin-dsl.html",
  "JWT-CPP": "https://github.com/Thalhammer/jwt-cpp",
  "cpprest/OAuth2 (custom)": "https://github.com/microsoft/cpprestsdk",
  "OpenSSL (auth crypto)": "https://www.openssl.org/",
  "Botan": "https://botan.randombit.net/",
  "Lucene++": "https://github.com/luceneplusplus/LucenePlusPlus",
  "Elasticsearch C++ (community)": "https://www.elastic.co/",
  "AWS SDK for C++ (S3)": "https://docs.aws.amazon.com/sdk-for-cpp/",
  "Azure Storage SDK C++": "https://github.com/Azure/azure-sdk-for-cpp",
  "google-cloud-cpp (Storage)": "https://github.com/googleapis/google-cloud-cpp",
  "libcurl (S3 API)": "https://curl.se/libcurl/",
  "Yocto/Buildroot": "https://www.yoctoproject.org/",
  "liboauth2": "https://github.com/OpenIDC/liboauth2",
  "Kerberos/GSSAPI": "https://web.mit.edu/kerberos/",
  "Manticore (C API)": "https://manticoresearch.com/",
  "libs3": "https://github.com/bji/libs3",
  "libcurl (S3 REST)": "https://curl.se/libcurl/",
  "Azure Blob (REST)": "https://learn.microsoft.com/rest/api/storageservices/blob-service-rest-api",
  "Ceph RGW (S3 API)": "https://docs.ceph.com/en/latest/radosgw/",
  "Sign in with Apple": "https://developer.apple.com/sign-in-with-apple/",
  "Auth0.swift": "https://github.com/auth0/Auth0.swift",
  "Keychain Services": "https://developer.apple.com/documentation/security/keychain_services",
  "OAuthSwift": "https://github.com/OAuthSwift/OAuthSwift",
  "Typesense Swift": "https://github.com/typesense/typesense-swift",
  "Algolia Swift": "https://www.algolia.com/doc/libraries/swift/",
  "Core Spotlight": "https://developer.apple.com/documentation/corespotlight",
  "SQLite FTS": "https://www.sqlite.org/fts5.html",
  "AWSS3 (AWS SDK Swift)": "https://github.com/awslabs/aws-sdk-swift",
  "Supabase Storage Swift": "https://github.com/supabase/supabase-swift",
  "Firebase Storage": "https://firebase.google.com/docs/storage",
  "Swift Package plugins": "https://github.com/swiftlang/swift-package-manager",
  "Xcode Cloud scripts": "https://developer.apple.com/xcode-cloud/",
  "flutter_appauth": "https://pub.dev/packages/flutter_appauth",
  "OAuth2 (Dart)": "https://pub.dev/packages/oauth2",
  "Clerk Flutter SDK": "https://clerk.com/docs/references/flutter/overview",
  "Meilisearch Dart": "https://pub.dev/packages/meilisearch",
  "Typesense Dart": "https://pub.dev/packages/typesense",
  "Algolia Dart": "https://pub.dev/packages/algolia",
  "Firestore search (client)": "https://firebase.google.com/docs/firestore/solutions/search",
  "AWS S3 (amplify/aws packages)": "https://docs.amplify.aws/",
  "Codemagic YAML": "https://docs.codemagic.io/yaml-basic-configuration/yaml-getting-started/",
  "Silhouette": "https://www.silhouette.rocks/",
  "JWT Scala": "https://jwt-scala.github.io/jwt-scala/",
  "Elastic4s": "https://github.com/Philippus/elastic4s",
  "Zinc/Index tools": "https://www.scala-sbt.org/",
  "Alpakka S3": "https://doc.akka.io/docs/alpakka/current/s3.html",
  "Guardian": "https://github.com/ueberauth/guardian",
  "Pow": "https://powauth.com/",
  "Ueberauth": "https://github.com/ueberauth/ueberauth",
  "Phx.Gen.Auth": "https://hexdocs.pm/phoenix/mix_phx_gen_auth.html",
  "Elasticsearch Elixir": "https://github.com/elasticsearch-elixir/elasticsearch-elixir",
  "Meilisearch Elixir": "https://github.com/meilisearch/meilisearch-elixir",
  "Typesense Elixir": "https://github.com/jaeyson/ex_typesense",
  "Algolia Elixir": "https://github.com/sikanhe/algolia-elixir",
  "Postgres FTS (Ecto)": "https://hexdocs.pm/ecto/Ecto.Query.API.html",
  "ExAws.S3": "https://github.com/ex-aws/ex_aws_s3",
  "Waffle/Arc": "https://github.com/elixir-waffle/waffle",
  "Mix releases": "https://hexdocs.pm/mix/Mix.Tasks.Release.html",
  "lua-resty-openidc": "https://github.com/zmartzone/lua-resty-openidc",
  "lua-resty-jwt": "https://github.com/SkyLothar/lua-resty-jwt",
  "Kong Auth plugins": "https://docs.konghq.com/hub/",
  "Elasticsearch (lua-resty)": "https://github.com/openresty/lua-resty-http",
  "lua-resty-aws": "https://github.com/Kong/lua-resty-aws",
  "OpenResty S3 upload": "https://github.com/openresty/lua-resty-upload",
  "OpenResty/Nginx config": "https://openresty.org/",
  "Carton/Cpanfile deploy": "https://metacpan.org/pod/Carton",
  "Authen::Simple": "https://metacpan.org/pod/Authen::Simple",
  "Plack::Middleware::Auth": "https://metacpan.org/pod/Plack::Middleware::Auth",
  "Mojolicious::Plugin::Authentication": "https://metacpan.org/pod/Mojolicious::Plugin::Authentication",
  "Net::OAuth": "https://metacpan.org/pod/Net::OAuth",
  "Search::Elasticsearch": "https://metacpan.org/pod/Search::Elasticsearch",
  "Lucy/Apache Lucy": "https://metacpan.org/pod/Lucy",
  "Sphinx::Search": "https://metacpan.org/pod/Sphinx::Search",
  "DBIx::Class FTS": "https://metacpan.org/pod/DBIx::Class",
  "Net::Amazon::S3": "https://metacpan.org/pod/Net::Amazon::S3",
  "Paws (S3)": "https://metacpan.org/pod/Paws",
  "Rex": "https://www.rexify.org/",
  "JWT (Delphi JOSE/JWT)": "https://github.com/paolo-rossi/delphi-jose-jwt",
  "OAuth2 (REST)": "https://oauth.net/2/",
  "mORMot Auth": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "TMS Sphinx (SSO)": "https://www.tmssoftware.com/site/sphinx.asp",
  "Solr (REST API)": "https://solr.apache.org/",
  "Full-text DB (FireDAC/SQL)": "https://docwiki.embarcadero.com/RADStudio/en/FireDAC",
  "mORMot Search": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "Lucene (interop)": "https://lucene.apache.org/",
  "TMS Cloud Storage": "https://www.tmssoftware.com/site/tmsfclcloudpack.asp",
  "Friend (legacy)": "https://github.com/cemerick/friend",
  "Ring OAuth2": "https://github.com/weavejester/ring-oauth2",
  "Cognito/Auth0 (API)": "https://aws.amazon.com/cognito/",
  "Elasticsearch Clojure client": "https://github.com/clojurewerkz/elastisch",
  "Clucy (Lucene)": "https://github.com/weavejester/clucy",
  "Amazonica/Cognitect AWS S3": "https://github.com/mcohen01/amazonica",
  "clj-s3": "https://github.com/weavejester/clj-aws-s3",
  "Servant-Auth": "https://github.com/haskell-servant/servant-auth",
  "Yesod Auth": "https://www.yesodweb.com/book/authentication-and-authorization",
  "Jose/JWT (Haskell)": "https://hackage.haskell.org/package/jose",
  "OAuth2 (Haskell)": "https://hackage.haskell.org/package/hoauth2",
  "Bloodhound (Elasticsearch)": "https://github.com/bitemyapp/bloodhound",
  "Hunt": "https://github.com/hunt-framework/hunt",
  "ElasticSearch (HTTP)": "https://www.elastic.co/",
  "Xapian bindings": "https://xapian.org/docs/bindings/",
  "amazonka-s3": "https://hackage.haskell.org/package/amazonka-s3",
  "aws (S3)": "https://hackage.haskell.org/package/aws",
  "Cachix/CI": "https://www.cachix.org/",
  "FileSystem/SMB": "https://learn.microsoft.com/windows-server/storage/file-server/file-server-smb-overview",
  "DBF index/search": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "DB auth (custom)": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "Windows Auth (IIS)": "https://learn.microsoft.com/iis/configuration/system.webserver/security/authentication/windowsauthentication/",
  "AD/LDAP (ADSI)": "https://learn.microsoft.com/windows/win32/adsi/active-directory-service-interfaces-adsi",
  "Forms auth (custom)": "https://learn.microsoft.com/previous-versions/aspnet/ykzx33wh(v=vs.100)",
  "Session auth": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524798(v=vs.90)",
  "SQL Server Full-Text": "https://learn.microsoft.com/sql/relational-databases/search/full-text-search",
  "Microsoft Indexing Service (legacy)": "https://learn.microsoft.com/previous-versions/windows/desktop/indexsrv/indexsrv-portal",
  "ADO search queries": "https://learn.microsoft.com/sql/ado/guide/data/",
  "FileSystemObject (local)": "https://learn.microsoft.com/office/vba/language/reference/user-interface-help/filesystemobject-object",
  "FTP storage": "https://www.rfc-editor.org/rfc/rfc959",
  "SMB/network share": "https://learn.microsoft.com/windows-server/storage/file-server/file-server-smb-overview",
  "PowerShell DSC (infra)": "https://learn.microsoft.com/powershell/dsc/overview",
  "OpenSSL": "https://www.openssl.org/",
  "Meilisearch Rust": "https://github.com/meilisearch/meilisearch-rust",
  "Flutter deploy scripts": "https://docs.flutter.dev/deployment",
  "S3 (Tapir/http4s integration)": "https://tapir.softwaremill.com/",
  "sbt-native-packager": "https://www.scala-sbt.org/sbt-native-packager/",
  "Azure Blob (API)": "https://learn.microsoft.com/rest/api/storageservices/blob-service-rest-api",
  "OAuth2 (HTTP)": "https://oauth.net/2/",
  "libsodium (crypto)": "https://libsodium.gitbook.io/doc/",
  "TLS/auth primitives": "https://ziglang.org/documentation/master/std/#std.crypto",
  "AWS S3 (HTTP API)": "https://docs.aws.amazon.com/AmazonS3/latest/API/Welcome.html",
  "Local FS/object abstraction": "https://opendal.apache.org/",
  "CI scripts": "https://docs.github.com/actions",
  "OpenResty auth": "https://github.com/zmartzone/lua-resty-openidc",
  "OpenResty search APIs": "https://openresty.org/",
  "Nginx file storage": "https://nginx.org/",
  "LuaRocks deploy scripts": "https://luarocks.org/",
  "AWS S3 (REST/SDK)": "https://docs.aws.amazon.com/AmazonS3/latest/API/Welcome.html",
  "RAD Studio deployment": "https://docwiki.embarcadero.com/RADStudio/en/Deployment",
  "Datomic full-text": "https://docs.datomic.com/query/query-data-reference.html#fulltext",
  "Postgres FTS": "https://www.postgresql.org/docs/current/textsearch.html",
  "OpenSearch .NET": "https://opensearch.org/docs/latest/clients/dot-net/",
  "MSBuild deploy": "https://learn.microsoft.com/visualstudio/msbuild/msbuild",
  "Azure Bicep": "https://learn.microsoft.com/azure/azure-resource-manager/bicep/",
  "OAuth2/OIDC": "https://openid.net/connect/",
  "S3-compatible storage": "https://min.io/",
  "File/DB queue patterns": "https://en.wikipedia.org/wiki/Message_queue",
  "IIS deploy scripts": "https://www.iis.net/downloads/microsoft/web-deploy",
  "AWS SDK Java (S3)": "https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/examples-s3.html",
  "Nerves tooling": "https://nerves-project.org/",
  "Redux": "https://redux.js.org/",
  "Zustand": "https://zustand-demo.pmnd.rs/",
  "MobX": "https://mobx.js.org/",
  "Jotai": "https://jotai.org/",
  "XState": "https://xstate.js.org/",
  "Redux Toolkit": "https://redux-toolkit.js.org/",
  "Pinia": "https://pinia.vuejs.org/",
  "NgRx": "https://ngrx.io/",
  "Riverpod": "https://riverpod.dev/",
  "Bloc/Cubit": "https://bloclibrary.dev/",
  "GetX": "https://pub.dev/packages/get",
  "MobX.dart": "https://pub.dev/packages/mobx",
  "ReSwift": "https://github.com/ReSwift/ReSwift",
  "The Composable Architecture (TCA)": "https://github.com/pointfreeco/swift-composable-architecture",
  "SwiftUI State/Observable": "https://developer.apple.com/documentation/swiftui/state",
  "Combine": "https://developer.apple.com/documentation/combine",
  "Vuex": "https://vuex.vuejs.org/",
  "TanStack Query": "https://tanstack.com/query/latest",
  "Apollo Client": "https://www.apollographql.com/docs/react/",
  "SWR": "https://swr.vercel.app/",
  "Signals/State (Reflex)": "https://reflex.dev/",
  "RxPY": "https://github.com/ReactiveX/RxPY",
  "Django session/state": "https://docs.djangoproject.com/en/stable/topics/http/sessions/",
  "Spring State Machine": "https://spring.io/projects/spring-statemachine",
  "Akka FSM": "https://doc.akka.io/docs/akka/current/typed/fsm.html",
  "RxJava": "https://github.com/ReactiveX/RxJava",
  "JavaFX Properties": "https://openjfx.io/",
  "Fluxor (Blazor)": "https://github.com/mrpmorris/Fluxor",
  "MediatR (CQRS/state flow)": "https://github.com/jbogard/MediatR",
  "ReactiveUI": "https://www.reactiveui.net/",
  "Centrifugo/state sync": "https://centrifugal.dev/",
  "NATS state patterns": "https://nats.io/",
  "Go channels/state machines": "https://go.dev/",
  "RxGo": "https://github.com/ReactiveX/RxGo",
  "Yewdux": "https://github.com/intendednull/yewdux",
  "Leptos signals": "https://leptos.dev/",
  "Dioxus state/hooks": "https://dioxuslabs.com/",
  "XState (interop)": "https://xstate.js.org/",
  "Livewire state": "https://livewire.laravel.com/",
  "Symfony Workflow": "https://symfony.com/doc/current/workflow.html",
  "Inertia shared state": "https://inertiajs.com/shared-data",
  "AASM": "https://github.com/aasm/aasm",
  "Statesman": "https://github.com/gocardless/statesman",
  "Jetpack ViewModel/StateFlow": "https://developer.android.com/topic/libraries/architecture/viewmodel",
  "Redux Kotlin": "https://reduxkotlin.org/",
  "MVI Kotlin": "https://arkivanov.github.io/MVIKotlin/",
  "Orbit MVI": "https://orbit-mvi.org/",
  "RxKotlin": "https://github.com/ReactiveX/RxKotlin",
  "Strapi": "https://strapi.io/",
  "Payload CMS": "https://payloadcms.com/",
  "Directus": "https://directus.io/",
  "Ghost": "https://ghost.org/",
  "Sanity": "https://www.sanity.io/",
  "Contentful": "https://www.contentful.com/",
  "WordPress": "https://wordpress.org/",
  "Drupal": "https://www.drupal.org/",
  "Joomla": "https://www.joomla.org/",
  "Craft CMS": "https://craftcms.com/",
  "Statamic": "https://statamic.com/",
  "Django CMS": "https://www.django-cms.org/",
  "Mezzanine": "https://github.com/stephenmcd/mezzanine",
  "Plone": "https://plone.org/",
  "ButterCMS (API)": "https://buttercms.com/",
  "Adobe Experience Manager (AEM)": "https://business.adobe.com/products/experience-manager/adobe-experience-manager.html",
  "Magnolia": "https://www.magnolia-cms.com/",
  "Bloomreach": "https://www.bloomreach.com/",
  "dotCMS": "https://www.dotcms.com/",
  "Liferay": "https://www.liferay.com/",
  "Piranha CMS": "https://piranhacms.org/",
  "Sitecore": "https://www.sitecore.com/",
  "Hugo (CMS workflow)": "https://gohugo.io/",
  "Ponzu": "https://github.com/ponzu-cms/ponzu",
  "Git-based CMS": "https://decapcms.org/",
  "Zola (static CMS workflow)": "https://www.getzola.org/",
  "Static CMS": "https://www.staticcms.org/",
  "ComfortableMexicanSofa": "https://github.com/comfy/comfortable-mexican-sofa",
  "Refinery CMS": "https://www.refinerycms.com/",
  "Spina CMS": "https://www.spinacms.com/",
  "Radiant CMS": "http://radiantcms.org/",
  "Alchemy CMS": "https://alchemy-cms.com/",
  "KeystoneJS": "https://keystonejs.com/",
  "TinaCMS": "https://tina.io/",
  "Strapi (API)": "https://strapi.io/",
  "Directus (API)": "https://directus.io/",
  "Contentful (API)": "https://www.contentful.com/",
  "Sanity (API)": "https://www.sanity.io/",
  "Ghost (API)": "https://ghost.org/docs/content-api/",
  "WordPress (API)": "https://developer.wordpress.org/rest-api/",
  "Beacon CMS": "https://github.com/BeaconCMS/beacon",
  "NimblePublisher": "https://github.com/dashbitco/nimble_publisher",
  "Movable Type": "https://movabletype.org/",
  "Bricolage": "https://bricolagecms.org/",
  "Cryogen": "https://cryogenweb.org/",
  "Hakyll (CMS workflow)": "https://jaspervdj.be/hakyll/",
  "Sitecore (interop)": "https://www.sitecore.com/",
  "dotCMS (API)": "https://www.dotcms.com/",
  "Celery state patterns": "https://docs.celeryq.dev/",
  "Prism": "https://prismlibrary.com/",
  "Kentico Xperience": "https://www.kentico.com/",
  "Payload (API)": "https://payloadcms.com/",
  "Laravel session/state": "https://laravel.com/docs/session",
  "Rails session/cache": "https://guides.rubyonrails.org/caching_with_rails.html",
  "Stimulus/Turbo state": "https://turbo.hotwired.dev/",
  "WordPress REST API": "https://developer.wordpress.org/rest-api/",
  "Qt Signals/Slots": "https://doc.qt.io/qt-6/signalsandslots.html",
  "Boost.Statechart": "https://www.boost.org/doc/libs/release/libs/statechart/",
  "FSM libraries": "https://en.wikipedia.org/wiki/Finite-state_machine",
  "ImGui state": "https://github.com/ocornut/imgui",
  "Static site CMS (API)": "https://jamstack.org/headless-cms/",
  "Custom CMS backend": "https://en.wikipedia.org/wiki/Content_management_system",
  "State machines (C)": "https://en.wikipedia.org/wiki/Finite-state_machine",
  "libevent state patterns": "https://libevent.org/",
  "GLib signals (GObject)": "https://docs.gtk.org/gobject/concepts.html",
  "FSM (custom)": "https://en.wikipedia.org/wiki/Finite-state_machine",
  "CGI CMS (legacy)": "https://www.rfc-editor.org/rfc/rfc3875",
  "Contentful Swift SDK": "https://github.com/contentful/contentful.swift",
  "Firebase CMS patterns": "https://firebase.google.com/docs",
  "ZIO Ref/STM": "https://zio.dev/reference/concurrency/ref/",
  "Monix/FS2 state": "https://monix.io/",
  "Laminar state": "https://laminar.dev/",
  "Play CMS (custom)": "https://www.playframework.com/",
  "LiveView state": "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  "GenServer state": "https://hexdocs.pm/elixir/GenServer.html",
  "Ecto state patterns": "https://hexdocs.pm/ecto/Ecto.html",
  "App state (custom)": "https://ziglang.org/",
  "Mach ECS/state": "https://machengine.org/",
  "State machines (Zig)": "https://ziglang.org/",
  "Redux (Lua ports)": "https://redux.js.org/",
  "State machines (Lua)": "https://www.lua.org/",
  "LÃ–VE game state": "https://love2d.org/",
  "Defold state": "https://defold.com/",
  "Session/state (Mojolicious)": "https://docs.mojolicious.org/Mojolicious/Controller#session",
  "Catalyst session/state": "https://metacpan.org/pod/Catalyst::Plugin::Session",
  "State::Machine": "https://metacpan.org/pod/State::Machine",
  "FSM::Simple": "https://metacpan.org/pod/FSM::Simple",
  "LiveBindings": "https://docwiki.embarcadero.com/RADStudio/en/LiveBindings_in_RAD_Studio",
  "Flux (Delphi patterns)": "https://docwiki.embarcadero.com/RADStudio/en/LiveBindings_in_RAD_Studio",
  "Redux (web frontend)": "https://redux.js.org/",
  "TMS MVVM": "https://www.tmssoftware.com/",
  "State machines (custom)": "https://en.wikipedia.org/wiki/Finite-state_machine",
  "Headless CMS (REST)": "https://jamstack.org/headless-cms/",
  "DBF content store": "https://www.dbase.com/",
  "FoxInCloud CMS patterns": "https://foxincloud.com/",
  "West Wind Web Connection CMS": "https://webconnection.west-wind.com/",
  "Classic ASP CMS (custom)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "DNN (migration)": "https://www.dnnsoftware.com/",
  "File-based CMS": "https://en.wikipedia.org/wiki/Flat-file_database",
  "STM": "https://hackage.haskell.org/package/stm",
  "Miso state": "https://haskell-miso.org/",
  "Elm Architecture (Haskell)": "https://guide.elm-lang.org/architecture/",
  "Mount/Component": "https://github.com/tolitius/mount",
  "Reagent atom/state": "https://reagent-project.github.io/",
  "Fulcro state": "https://fulcro.fulcrologic.com/",
  "Redux (CLJS)": "https://redux.js.org/",
  "Redis (Redis.pm)": "https://metacpan.org/pod/Redis",
  "Sciter (Go bindings)": "https://sciter.com/",
  "yesod-form": "https://hackage.haskell.org/package/yesod-form",
  "Provider": "https://pub.dev/packages/provider",
  "Static CMS workflow": "https://www.staticcms.org/",
  "Lapis CMS (custom)": "https://leafo.net/lapis/",
  "OpenResty CMS patterns": "https://openresty.org/",
  "Mojolicious CMS (custom)": "https://mojolicious.org/",
  "mORMot CMS (custom)": "https://synopse.info/fossil/wiki/Synopse+OpenSource",
  "re-frame": "https://day8.github.io/re-frame/",
  "Reflex FRP state": "https://reflex-frp.org/",
  "Yesod CMS (custom)": "https://www.yesodweb.com/",
  "Fluxor": "https://github.com/mrpmorris/Fluxor",
  ".NET state containers": "https://learn.microsoft.com/aspnet/core/blazor/state-management",
  "MediatR": "https://github.com/jbogard/MediatR",
  "Apache ECharts": "https://echarts.apache.org/",
  "Chart.js": "https://www.chartjs.org/",
  "D3.js": "https://d3js.org/",
  "PostHog": "https://posthog.com/",
  "Pandas": "https://pandas.pydata.org/",
  "Plotly": "https://plotly.com/",
  "Matplotlib": "https://matplotlib.org/",
  "Power BI (API)": "https://learn.microsoft.com/power-bi/developer/",
  "JFreeChart": "https://www.jfree.org/jfreechart/",
  "Pentaho": "https://pentaho.com/",
  "Elasticsearch Kibana": "https://www.elastic.co/kibana",
  "Microsoft Fabric (API)": "https://learn.microsoft.com/fabric/",
  "ScottPlot": "https://scottplot.net/",
  "LiveCharts2": "https://livecharts.dev/",
  "Prometheus (metrics source)": "https://prometheus.io/",
  "Go-ECharts": "https://github.com/go-echarts/go-echarts",
  "ClickHouse (analytics)": "https://clickhouse.com/",
  "Polars": "https://pola.rs/",
  "Plotters": "https://github.com/plotters-rs/plotters",
  "Apache Arrow": "https://arrow.apache.org/",
  "Laravel Excel": "https://laravel-excel.com/",
  "Chart.js (frontend)": "https://www.chartjs.org/",
  "Google Analytics API": "https://developers.google.com/analytics",
  "Chartkick": "https://chartkick.com/",
  "Blazer": "https://github.com/ankane/blazer",
  "Ahoy": "https://github.com/ankane/ahoy",
  "Looker (API)": "https://cloud.google.com/looker",
  "Kotlin Notebook": "https://kotlinlang.org/docs/kotlin-notebook-overview.html",
  "Lets-Plot Kotlin": "https://lets-plot.org/kotlin/",
  "Recharts": "https://recharts.org/",
  "Visx": "https://airbnb.io/visx/",
  "Observable Plot": "https://observablehq.com/plot/",
  "Matplot++": "https://github.com/alandefreitas/matplotplusplus",
  "Qt Charts": "https://doc.qt.io/qt-6/qtcharts-index.html",
  "ClickHouse (client)": "https://clickhouse.com/docs/interfaces/cpp",
  "GNUplot (interop)": "http://www.gnuplot.info/",
  "RRDtool": "https://oss.oetiker.ch/rrdtool/",
  "ClickHouse (C API)": "https://clickhouse.com/docs/interfaces/c",
  "Swift Charts": "https://developer.apple.com/documentation/charts",
  "Core Plot": "https://github.com/core-plot/core-plot",
  "Tableau (embed)": "https://www.tableau.com/",
  "Firebase Analytics": "https://firebase.google.com/products/analytics",
  "fl_chart": "https://pub.dev/packages/fl_chart",
  "Syncfusion Flutter Charts": "https://pub.dev/packages/syncfusion_flutter_charts",
  "Graphic": "https://pub.dev/packages/graphic",
  "Apache Spark": "https://spark.apache.org/",
  "Vegas (Scala)": "https://github.com/vegas-viz/Vegas",
  "Explorer (Polars)": "https://github.com/elixir-explorer/explorer",
  "Kino": "https://github.com/livebook-dev/kino",
  "DuckDB (C API)": "https://duckdb.org/docs/api/c/overview",
  "Plotters (interop)": "https://github.com/plotters-rs/plotters",
  "CSV/Arrow pipelines": "https://arrow.apache.org/",
  "ClickHouse (HTTP)": "https://clickhouse.com/docs/interfaces/http",
  "Grafana (Lua plugins)": "https://grafana.com/",
  "Kong Vitals": "https://docs.konghq.com/gateway/latest/kong-enterprise/analytics/",
  "RedisTimeSeries (Lua)": "https://redis.io/docs/latest/develop/data-types/timeseries/",
  "GDGraph": "https://metacpan.org/pod/GD::Graph",
  "Chart::Clicker": "https://metacpan.org/pod/Chart::Clicker",
  "Excel reports": "https://metacpan.org/pod/Excel::Writer::XLSX",
  "FastReport": "https://www.fast-report.com/",
  "TeeChart": "https://www.steema.com/",
  "ReportBuilder": "https://www.digital-metaphors.com/",
  "Incanter": "https://github.com/incanter/incanter",
  "Tablecloth": "https://github.com/scicloj/tablecloth",
  "Oz (viz)": "https://github.com/metasoarous/oz",
  "Haskell Charts": "https://github.com/timbod7/haskell-chart",
  "Diagrams": "https://diagrams.github.io/",
  "Microsoft Chart Controls": "https://learn.microsoft.com/previous-versions/visualstudio/visual-studio-2010/dd456632(v=vs.100)",
  "Google Charts": "https://developers.google.com/chart",
  "FoxCharts": "https://github.com/VFPX/FoxCharts",
  "npm audit": "https://docs.npmjs.com/cli/v10/commands/npm-audit",
  "Snyk": "https://snyk.io/",
  "OWASP ZAP": "https://www.zaproxy.org/",
  "Semgrep": "https://semgrep.dev/",
  "Gitleaks": "https://github.com/gitleaks/gitleaks",
  "pip-audit": "https://github.com/pypa/pip-audit",
  "Safety": "https://safetycli.com/",
  "OWASP Dependency-Check": "https://owasp.org/www-project-dependency-check/",
  "SpotBugs Security": "https://spotbugs.github.io/",
  "FindSecBugs": "https://find-sec-bugs.github.io/",
  "Security Code Scan": "https://security-code-scan.github.io/",
  "govulncheck": "https://pkg.go.dev/golang.org/x/vuln/cmd/govulncheck",
  "Trivy": "https://trivy.dev/",
  "Composer Audit": "https://getcomposer.org/doc/03-cli.md#audit",
  "MobSF (Android)": "https://mobsf.github.io/docs/",
  "MobSF": "https://mobsf.github.io/docs/",
  "CodeQL": "https://codeql.github.com/",
  "Flawfinder": "https://dwheeler.com/flawfinder/",
  "SwiftLint (security rules)": "https://realm.github.io/SwiftLint/",
  "dart pub audit": "https://dart.dev/tools/dart-pub",
  "mix audit": "https://github.com/mirego/mix_audit",
  "LuaSec": "https://github.com/lunarmodules/luasec",
  "PAScan (concept)": "https://www.embarcadero.com/products/rad-studio",
  "Manual audit": "https://owasp.org/",
  "nvd-clojure": "https://github.com/rm-hull/nvd-clojure",
  "cabal audit (community)": "https://hackage.haskell.org/package/cabal-audit",
  "Microsoft Defender for DevOps": "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction",
  "Windows hardening": "https://learn.microsoft.com/windows/security/",
  "SQL injection review": "https://owasp.org/www-community/attacks/SQL_Injection",
  "Source control scan": "https://owasp.org/www-community/Source_Code_Analysis_Tools",
  "IIS hardening": "https://learn.microsoft.com/iis/manage/configuring-security/",
  "Semgrep (limited)": "https://semgrep.dev/",
  "Mix audit": "https://github.com/mirego/mix_audit",
  "Psalm Security": "https://psalm.dev/docs/security_analysis/",
  "RIPS/PHPStan security rules": "https://phpstan.org/",
  "Custom dashboards": "https://grafana.com/",
  "OpenResty security rules": "https://openresty.org/",
  "Metabase": "https://www.metabase.com/",
  "TypeDoc": "https://typedoc.org/",
  "Docusaurus": "https://docusaurus.io/",
  "Storybook Docs": "https://storybook.js.org/docs",
  "JSDoc": "https://jsdoc.app/",
  "Swagger UI": "https://swagger.io/tools/swagger-ui/",
  "Sphinx": "https://www.sphinx-doc.org/",
  "MkDocs": "https://www.mkdocs.org/",
  "pdoc": "https://pdoc.dev/",
  "Read the Docs": "https://readthedocs.org/",
  "Javadoc": "https://docs.oracle.com/javase/8/docs/technotes/tools/windows/javadoc.html",
  "SpringDoc OpenAPI": "https://springdoc.org/",
  "AsciiDoc": "https://asciidoc.org/",
  "DocFX": "https://dotnet.github.io/docfx/",
  "Sandcastle": "https://github.com/EWSoftware/SHFB",
  "XML Doc Comments": "https://learn.microsoft.com/dotnet/csharp/language-reference/xmldoc/",
  "pkg.go.dev": "https://pkg.go.dev/",
  "GoDoc": "https://pkg.go.dev/golang.org/x/tools/cmd/godoc",
  "godoc": "https://pkg.go.dev/golang.org/x/tools/cmd/godoc",
  "rustdoc": "https://doc.rust-lang.org/rustdoc/",
  "mdBook": "https://rust-lang.github.io/mdBook/",
  "docs.rs": "https://docs.rs/",
  "phpDocumentor": "https://phpdoc.org/",
  "Sami/Doctum": "https://github.com/code-lts/doctum",
  "YARD": "https://yardoc.org/",
  "RDoc": "https://ruby.github.io/rdoc/",
  "KDoc": "https://kotlinlang.org/docs/kotlin-doc.html",
  "TSDoc": "https://tsdoc.org/",
  "Doxygen": "https://www.doxygen.nl/",
  "Sphinx (Breathe)": "https://breathe.readthedocs.io/",
  "mkdocs-material": "https://squidfunk.github.io/mkdocs-material/",
  "GTK-Doc": "https://gitlab.gnome.org/GNOME/gtk-doc",
  "Man pages": "https://man7.org/linux/man-pages/",
  "DocC": "https://www.swift.org/documentation/docc/",
  "Swift-DocC Plugin": "https://github.com/swiftlang/swift-docc-plugin",
  "Jazzy": "https://github.com/realm/jazzy",
  "dart doc": "https://dart.dev/tools/dart-doc",
  "pub.dev docs": "https://pub.dev/",
  "Scaladoc": "https://docs.scala-lang.org/style/scaladoc.html",
  "mdoc": "https://scalameta.org/mdoc/",
  "ExDoc": "https://github.com/elixir-lang/ex_doc",
  "HexDocs": "https://hexdocs.pm/",
  "Livebook docs": "https://livebook.dev/",
  "zig doc": "https://ziglang.org/documentation/master/",
  "Zig std docs": "https://ziglang.org/documentation/master/std/",
  "LuaDoc": "https://keplerproject.github.io/luadoc/",
  "Wiki docs": "https://www.lua.org/docs.html",
  "POD (perldoc)": "https://perldoc.perl.org/perlpod",
  "Pod::Simple": "https://metacpan.org/pod/Pod::Simple",
  "PasDoc": "https://pasdoc.github.io/",
  "HelpNDoc": "https://www.helpndoc.com/",
  "Codox": "https://github.com/weavejester/codox",
  "cljdoc": "https://cljdoc.org/",
  "Marginalia": "https://github.com/gdeer81/marginalia",
  "Hoogle": "https://hoogle.haskell.org/",
  "Stackage docs": "https://www.stackage.org/",
  "FoxHelp/CHM": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "VFP Help Builder": "https://west-wind.com/wwhelp/",
  "ASPDoc (legacy)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "CHM help": "https://learn.microsoft.com/previous-versions/windows/desktop/htmlhelp/microsoft-html-help-1-4-sdk",
  "Swagger (REST API)": "https://swagger.io/",
  "HTML docs": "https://developer.mozilla.org/docs/Web/HTML",
  "Three.js": "https://threejs.org/",
  "Phaser": "https://phaser.io/",
  "Babylon.js": "https://www.babylonjs.com/",
  "PixiJS": "https://pixijs.com/",
  "PlayCanvas": "https://playcanvas.com/",
  "Pygame": "https://www.pygame.org/",
  "Panda3D": "https://www.panda3d.org/",
  "Arcade": "https://api.arcade.academy/",
  "Godot (GDScript/Python)": "https://godotengine.org/",
  "Ursina": "https://www.ursinaengine.org/",
  "jMonkeyEngine": "https://jmonkeyengine.org/",
  "LWJGL": "https://www.lwjgl.org/",
  "JavaFX Canvas": "https://openjfx.io/",
  "Minecraft Modding (Java)": "https://fabricmc.net/",
  "Unity": "https://unity.com/",
  "Godot (.NET)": "https://godotengine.org/",
  "MonoGame": "https://monogame.net/",
  "Stride": "https://www.stride3d.net/",
  "Raylib-cs": "https://github.com/chrisdill/raylib-cs",
  "Ebiten": "https://ebitengine.org/",
  "Pixel": "https://github.com/faiface/pixel",
  "Raylib-go": "https://github.com/gen2brain/raylib-go",
  "Engo": "https://github.com/EngoEngine/engo",
  "G3N": "https://github.com/g3n/engine",
  "Bevy": "https://bevyengine.org/",
  "Macroquad": "https://macroquad.rs/",
  "Fyrox": "https://fyrox.rs/",
  "ggez": "https://ggez.rs/",
  "Raylib-rs": "https://github.com/raylib-rs/raylib-rs",
  "PHP (web game backend)": "https://www.php.net/",
  "Raylib PHP bindings": "https://github.com/RayLib-CPP-Wrapper/raylib-php",
  "SDL PHP": "https://github.com/Ponup/phpsdl",
  "Phaser (frontend)": "https://phaser.io/",
  "WebSocket game server": "https://developer.mozilla.org/docs/Web/API/WebSockets_API",
  "Gosu": "https://www.libgosu.org/",
  "Ruby2D": "https://www.ruby2d.com/",
  "DragonRuby": "https://dragonruby.org/",
  "SDL Ruby": "https://github.com/ruby-sdl2/ruby-sdl2",
  "LibKTX": "https://libktx.github.io/",
  "KorGE": "https://korge.org/",
  "Android Game Dev": "https://developer.android.com/games",
  "Excalibur.js": "https://excaliburjs.com/",
  "Godot (C++)": "https://godotengine.org/",
  "Raylib": "https://www.raylib.com/",
  "OpenGL": "https://www.opengl.org/",
  "Allegro": "https://liballeg.org/",
  "GLFW": "https://www.glfw.org/",
  "SpriteKit": "https://developer.apple.com/spritekit/",
  "SceneKit": "https://developer.apple.com/scenekit/",
  "Unity (C# interop)": "https://unity.com/",
  "Godot (export)": "https://godotengine.org/",
  "Metal": "https://developer.apple.com/metal/",
  "Flutter Game Toolkit": "https://flutter.dev/games",
  "Bonfire": "https://bonfire-engine.github.io/",
  "Rive": "https://rive.app/",
  "Unity (interop)": "https://unity.com/",
  "Indigo": "https://indigoengine.io/",
  "Scala.js + Phaser": "https://www.scala-js.org/",
  "LibGDX (Scala)": "https://libgdx.com/",
  "sfx (JavaFX)": "https://github.com/scalafx/scalafx",
  "Rayex": "https://github.com/shiryel/rayex",
  "Erlang/OTP game servers": "https://www.erlang.org/",
  "Phoenix Channels (multiplayer)": "https://hexdocs.pm/phoenix/channels.html",
  "LiveView games": "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  "Mach Engine": "https://machengine.org/",
  "raylib-zig": "https://github.com/raylib-zig/raylib-zig",
  "zig-gamedev": "https://github.com/zig-gamedev/zig-gamedev",
  "OpenGL (Zig)": "https://github.com/zig-gamedev/zig-gamedev",
  "Solar2D": "https://solar2d.com/",
  "OpenGL Perl": "https://metacpan.org/pod/OpenGL",
  "Raylib (FFI)": "https://www.raylib.com/",
  "Game backend (Perl)": "https://www.perl.org/",
  "FireMonkey 3D": "https://www.embarcadero.com/products/rad-studio/fm-application-platform",
  "Castle Game Engine": "https://castle-engine.io/",
  "SDL2 (Delphi)": "https://github.com/PascalGameDevelopment/SDL2-for-Pascal",
  "Raylib (Delphi bindings)": "https://github.com/GuvaCode/Ray4Laz",
  "OpenGL (Delphi)": "https://docwiki.embarcadero.com/RADStudio/en/OpenGL",
  "play-cljc": "https://github.com/oakes/play-cljc",
  "Quil": "https://quil.info/",
  "libGDX (Clojure)": "https://libgdx.com/",
  "Arcadia (Unity)": "https://github.com/arcadia-unity/Arcadia",
  "Gloss": "https://hackage.haskell.org/package/gloss",
  "Apecs (ECS)": "https://hackage.haskell.org/package/apecs",
  "FunGEn": "https://hackage.haskell.org/package/FunGEn",
  "SharpDX": "http://sharpdx.org/",
  "WinForms GDI+": "https://learn.microsoft.com/dotnet/desktop/winforms/advanced/graphics-and-drawing-in-windows-forms",
  "GDIPlusX graphics": "https://github.com/VFPX/GDIPlusX",
  "DirectX (COM)": "https://learn.microsoft.com/windows/win32/directx",
  "Win32 graphics": "https://learn.microsoft.com/windows/win32/gdi/windows-gdi",
  "Game backend (DBF)": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "FoxPro charts": "https://github.com/VFPX/FoxCharts",
  "Canvas/WebGL (frontend)": "https://developer.mozilla.org/docs/Web/API/WebGL_API",
  "Game backend (ASP)": "https://learn.microsoft.com/previous-versions/iis/6.0-sdk/ms524929(v=vs.90)",
  "AJAX game APIs": "https://developer.mozilla.org/docs/Web/Guide/AJAX",
  "WebSocket (via IIS/COM)": "https://learn.microsoft.com/iis/get-started/whats-new-in-iis-8/iis-80-websocket-protocol-support",
  "LDoc": "https://github.com/lunarmodules/LDoc",
  "TensorFlow.js": "https://www.tensorflow.org/js",
  "Apache Arrow JS": "https://arrow.apache.org/js/",
  "Danfo.js": "https://danfo.jsdata.org/",
  "DuckDB-Wasm": "https://duckdb.org/docs/api/wasm/overview",
  "NumPy": "https://numpy.org/",
  "PyTorch": "https://pytorch.org/",
  "TensorFlow": "https://www.tensorflow.org/",
  "scikit-learn": "https://scikit-learn.org/",
  "Tribuo": "https://tribuo.org/",
  "Weka": "https://www.cs.waikato.ac.nz/ml/weka/",
  "Smile": "https://haifengl.github.io/",
  "TorchSharp": "https://github.com/dotnet/TorchSharp",
  "Accord.NET": "http://accord-framework.net/",
  "Microsoft.Data.Analysis": "https://learn.microsoft.com/dotnet/machine-learning/",
  "ONNX Runtime .NET": "https://onnxruntime.ai/docs/get-started/with-csharp.html",
  "Gorgonia": "https://gorgonia.org/",
  "GoLearn": "https://github.com/sjwhitworth/golearn",
  "Apache Arrow Go": "https://arrow.apache.org/go/",
  "ONNX Runtime Go": "https://github.com/yalue/onnxruntime_go",
  "Benthos": "https://www.benthos.dev/",
  "Linfa": "https://rust-ml.github.io/linfa/",
  "Arrow Rust": "https://arrow.apache.org/rust/",
  "Rubix ML": "https://rubixml.com/",
  "NumPower": "https://github.com/NumPower/numpower",
  "TensorFlow (bindings)": "https://www.tensorflow.org/",
  "Laravel queues (ETL)": "https://laravel.com/docs/queues",
  "ruby-spark": "https://github.com/ondra-m/ruby-spark",
  "Rumale": "https://github.com/yoshoku/rumale",
  "Torch.rb": "https://github.com/ankane/torch.rb",
  "Polars-ruby": "https://github.com/ankane/polars-ruby",
  "Daru": "https://github.com/SciRuby/daru",
  "KotlinDL": "https://github.com/Kotlin/kotlindl",
  "Smile Kotlin": "https://github.com/haifengl/smile",
  "Apache Spark (Kotlin)": "https://spark.apache.org/",
  "Multik": "https://github.com/Kotlin/multik",
  "Lets-Plot": "https://lets-plot.org/",
  "Transformers.js": "https://huggingface.co/docs/transformers.js",
  "ONNX Runtime Web": "https://onnxruntime.ai/docs/get-started/with-javascript/web.html",
  "PyTorch C++ (LibTorch)": "https://pytorch.org/cppdocs/",
  "TensorFlow C++": "https://www.tensorflow.org/api_docs/cc",
  "XGBoost": "https://xgboost.readthedocs.io/",
  "ONNX Runtime C": "https://onnxruntime.ai/",
  "OpenBLAS": "https://www.openblas.net/",
  "FFTW": "https://www.fftw.org/",
  "libsvm": "https://www.csie.ntu.edu.tw/~cjlin/libsvm/",
  "Create ML": "https://developer.apple.com/machine-learning/create-ml/",
  "TensorFlow Swift (legacy)": "https://github.com/tensorflow/swift",
  "Accelerate": "https://developer.apple.com/documentation/accelerate",
  "TensorFlow Lite Flutter": "https://www.tensorflow.org/lite/guide/flutter",
  "ML Kit": "https://developers.google.com/ml-kit",
  "ONNX Runtime (FFI)": "https://onnxruntime.ai/",
  "Dart ML (community)": "https://pub.dev/",
  "Almond (Scala notebook)": "https://almond.sh/",
  "ggml (interop)": "https://github.com/ggml-org/ggml",
  "OpenBLAS (C interop)": "https://www.openblas.net/",
  "Arrow (C interop)": "https://arrow.apache.org/",
  "LuaJIT + FFI ML": "https://luajit.org/ext_ffi.html",
  "OpenResty data pipelines": "https://openresty.org/",
  "Tarantool data": "https://www.tarantool.io/",
  "SciLua (community)": "https://scilua.org/",
  "PDL (Perl Data Language)": "https://pdl.perl.org/",
  "Text::CSV_XS (ETL)": "https://metacpan.org/pod/Text::CSV_XS",
  "PDL::Stats": "https://metacpan.org/pod/PDL::Stats",
  "TensorFlow bindings (Perl)": "https://metacpan.org/pod/AI::TensorFlow",
  "Python4Delphi (ML interop)": "https://github.com/pyscripter/python4delphi",
  "ONNX Runtime (Delphi)": "https://onnxruntime.ai/",
  "FireDAC ETL": "https://docwiki.embarcadero.com/RADStudio/en/FireDAC",
  "NumPy via Python bridge": "https://numpy.org/",
  "FastReport data": "https://www.fast-report.com/",
  "tech.ml.dataset": "https://github.com/techascent/tech.ml.dataset",
  "Spark (Clojure)": "https://spark.apache.org/",
  "Grenade": "https://github.com/HuwCampbell/grenade",
  "DataHaskell": "https://www.datahaskell.org/",
  "Frames": "https://hackage.haskell.org/package/Frames",
  "hmatrix": "https://hackage.haskell.org/package/hmatrix",
  "Power BI dataflows": "https://learn.microsoft.com/power-bi/transform-model/dataflows/dataflows-introduction-self-service",
  "DBF ETL": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "SQL Server SSIS (interop)": "https://learn.microsoft.com/sql/integration-services/sql-server-integration-services",
  "Python bridge for ML": "https://www.python.org/",
  "CSV/Excel ETL": "https://learn.microsoft.com/sql/integration-services/sql-server-integration-services",
  "VFP data processing": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "SQL ETL (stored procs)": "https://learn.microsoft.com/sql/relational-databases/stored-procedures/stored-procedures-database-engine",
  "CSV import/export": "https://learn.microsoft.com/sql/tools/bcp-utility",
  "Excel data pipelines": "https://learn.microsoft.com/power-query/",
  "Power BI integration": "https://powerbi.microsoft.com/",
  "Python ETL (interop)": "https://www.python.org/",
  "npmjs.com": "https://www.npmjs.com/",
  "GitHub Packages (npm)": "https://github.com/features/packages",
  "Verdaccio": "https://verdaccio.org/",
  "pnpm registry": "https://pnpm.io/",
  "PyPI": "https://pypi.org/",
  "TestPyPI": "https://test.pypi.org/",
  "Conda-Forge": "https://conda-forge.org/",
  "GitHub Packages (pip)": "https://github.com/features/packages",
  "Artifactory PyPI": "https://jfrog.com/artifactory/",
  "Maven Central": "https://central.sonatype.com/",
  "Sonatype Nexus": "https://www.sonatype.com/products/sonatype-nexus-repository",
  "JFrog Artifactory": "https://jfrog.com/artifactory/",
  "GitHub Packages (Maven)": "https://github.com/features/packages",
  "Gradle Plugin Portal": "https://plugins.gradle.org/",
  "NuGet.org": "https://www.nuget.org/",
  "GitHub Packages (NuGet)": "https://github.com/features/packages",
  "BaGet": "https://loic-sharma.github.io/BaGet/",
  "Go Module Proxy": "https://proxy.golang.org/",
  "GitHub Packages (Go)": "https://github.com/features/packages",
  "Athens": "https://gomods.io/",
  "GitHub Packages (Cargo)": "https://github.com/features/packages",
  "Kellnr (self-hosted)": "https://kellnr.io/",
  "Packagist": "https://packagist.org/",
  "GitHub Packages (Composer)": "https://github.com/features/packages",
  "GitHub Packages (RubyGems)": "https://github.com/features/packages",
  "Gemfury": "https://gemfury.com/",
  "Swift Package Index": "https://swiftpackageindex.com/",
  "CocoaPods Trunk": "https://cocoapods.org/",
  "GitHub Packages (Swift)": "https://github.com/features/packages",
  "Swift Package Registry": "https://www.swift.org/documentation/package-manager/",
  "OnePub (private)": "https://onepub.dev/",
  "Cloudsmith": "https://cloudsmith.com/",
  "ConanCenter": "https://conan.io/center",
  "vcpkg registry": "https://vcpkg.io/",
  "NuGet (C++)": "https://learn.microsoft.com/nuget/",
  "System package repos": "https://repology.org/",
  "GitHub Releases": "https://docs.github.com/repositories/releasing-projects-on-github/about-releases",
  "Hex private orgs": "https://hex.pm/docs/private",
  "Self-hosted Hex": "https://github.com/hexpm/hexpm",
  "Zig package index (community)": "https://zigistry.dev/",
  "build.zig.zon deps": "https://ziglang.org/learn/build-system/",
  "JFrog Artifactory (generic)": "https://jfrog.com/artifactory/",
  "Self-hosted packages": "https://jfrog.com/artifactory/",
  "Self-hosted LuaRocks": "https://luarocks.org/",
  "DarkPAN (Pinto)": "https://metacpan.org/pod/Pinto",
  "Delphinus registry": "https://github.com/Memnarch/Delphinus",
  "Private package repos": "https://jfrog.com/artifactory/",
  "Scala Index": "https://index.scala-lang.org/",
  "Self-hosted Hackage": "https://hackage.haskell.org/",
  "Private file share": "https://learn.microsoft.com/windows-server/storage/file-server/file-server-smb-overview",
  "IIS Web Deploy packages": "https://www.iis.net/downloads/microsoft/web-deploy",
  "NuGet (interop)": "https://www.nuget.org/",
  "COM component catalog": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "DL4J": "https://deeplearning4j.konduit.ai/",
  "Burn": "https://burn.dev/",
  "PHP-ML": "https://php-ml.readthedocs.io/",
  "ONNX Runtime": "https://onnxruntime.ai/",
  "GitHub Packages": "https://github.com/features/packages",
  "Breeze": "https://github.com/scalanlp/breeze",
  "Explorer": "https://github.com/elixir-explorer/explorer",
  "Broadway": "https://github.com/dashbitco/broadway",
  "Torch7 (legacy)": "http://torch.ch/",
  "MetaCPAN": "https://metacpan.org/",
  "Libpython-clj": "https://github.com/clj-python/libpython-clj",
  "Nodemailer": "https://nodemailer.com/",
  "Resend": "https://resend.com/",
  "SendGrid SDK": "https://sendgrid.com/",
  "Novu": "https://novu.co/",
  "smtplib/email": "https://docs.python.org/3/library/smtplib.html",
  "Celery + email": "https://docs.celeryq.dev/",
  "Django-anymail": "https://anymail.dev/",
  "Twilio SDK": "https://www.twilio.com/docs/libraries",
  "Firebase Admin": "https://firebase.google.com/docs/admin/setup",
  "JavaMail/Jakarta Mail": "https://jakarta.ee/specifications/mail/",
  "Spring Mail": "https://docs.spring.io/spring-framework/reference/integration/email.html",
  "SendGrid Java": "https://github.com/sendgrid/sendgrid-java",
  "Twilio Java": "https://www.twilio.com/docs/libraries/java",
  "Firebase Admin Java": "https://firebase.google.com/docs/admin/setup",
  "MailKit": "https://github.com/jstedfast/MailKit",
  "FluentEmail": "https://github.com/lukencode/FluentEmail",
  "SendGrid .NET": "https://github.com/sendgrid/sendgrid-csharp",
  "Twilio .NET": "https://www.twilio.com/docs/libraries/csharp-dotnet",
  "Azure Communication Services": "https://azure.microsoft.com/products/communication-services",
  "net/smtp": "https://pkg.go.dev/net/smtp",
  "gomail": "https://github.com/go-gomail/gomail",
  "SendGrid Go": "https://github.com/sendgrid/sendgrid-go",
  "Twilio Go": "https://github.com/twilio/twilio-go",
  "Firebase Admin Go": "https://firebase.google.com/docs/admin/setup",
  "lettre": "https://lettre.rs/",
  "sendgrid-rs": "https://crates.io/crates/sendgrid",
  "twilio-rs": "https://crates.io/crates/twilio",
  "lettre_email": "https://lettre.rs/",
  "FCM (HTTP API)": "https://firebase.google.com/docs/cloud-messaging",
  "Symfony Mailer": "https://symfony.com/doc/current/mailer.html",
  "Laravel Mail/Notifications": "https://laravel.com/docs/mail",
  "PHPMailer": "https://github.com/PHPMailer/PHPMailer",
  "Twilio PHP": "https://www.twilio.com/docs/libraries/php",
  "Firebase Admin PHP": "https://firebase.google.com/docs/admin/setup",
  "Action Mailer": "https://guides.rubyonrails.org/action_mailer_basics.html",
  "SendGrid Ruby": "https://github.com/sendgrid/sendgrid-ruby",
  "Twilio Ruby": "https://www.twilio.com/docs/libraries/ruby",
  "Noticed": "https://github.com/excid3/noticed",
  "Mail gem": "https://github.com/mikel/mail",
  "React Email": "https://react.email/",
  "Ktor email (SMTP)": "https://ktor.io/",
  "libcurl SMTP": "https://curl.se/libcurl/c/smtp-mail.html",
  "vmime": "https://www.vmime.org/",
  "SendGrid (HTTP API)": "https://sendgrid.com/",
  "SMTP via POCO": "https://pocoproject.org/",
  "Twilio (HTTP API)": "https://www.twilio.com/docs/usage/api",
  "libesmtp": "https://libesmtp.github.io/",
  "SMTP sockets": "https://www.rfc-editor.org/rfc/rfc5321",
  "MessageUI (MFMailCompose)": "https://developer.apple.com/documentation/messageui",
  "UserNotifications": "https://developer.apple.com/documentation/usernotifications",
  "Firebase Messaging": "https://firebase.google.com/docs/cloud-messaging",
  "mailer": "https://pub.dev/packages/mailer",
  "firebase_messaging": "https://pub.dev/packages/firebase_messaging",
  "flutter_local_notifications": "https://pub.dev/packages/flutter_local_notifications",
  "Play Mailer": "https://github.com/playframework/play-mailer",
  "courier": "https://github.com/dmitraver/scala-courier",
  "Swoosh": "https://hex.pm/packages/swoosh",
  "Twilio Elixir": "https://github.com/danielberkompas/ex_twilio",
  "Firebase (HTTP API)": "https://firebase.google.com/docs/reference/rest",
  "SMTP (TCP)": "https://www.rfc-editor.org/rfc/rfc5321",
  "Webhook notifications": "https://en.wikipedia.org/wiki/Webhook",
  "lua-resty-mail": "https://github.com/GUI/lua-resty-mail",
  "OpenResty SMTP": "https://openresty.org/",
  "Email::Sender": "https://metacpan.org/pod/Email::Sender",
  "MIME::Lite": "https://metacpan.org/pod/MIME::Lite",
  "Mail::Sendmail": "https://metacpan.org/pod/Mail::Sendmail",
  "Indy SMTP": "https://www.indyproject.org/",
  "Synapse SMTP": "https://github.com/geby/synapse",
  "postal": "https://github.com/drewr/postal",
  "smtp-mail": "https://hackage.haskell.org/package/smtp-mail",
  "HaskellNet": "https://hackage.haskell.org/package/HaskellNet",
  "Mime-mail": "https://hackage.haskell.org/package/mime-mail",
  "System.Net.Mail": "https://learn.microsoft.com/dotnet/api/system.net.mail",
  "CDO Email": "https://learn.microsoft.com/previous-versions/windows/desktop/ms526321(v=vs.85)",
  "Outlook Automation": "https://learn.microsoft.com/office/vba/api/overview/outlook",
  "Blat (SMTP)": "https://www.blat.net/",
  "CDO.Message": "https://learn.microsoft.com/previous-versions/windows/desktop/ms526321(v=vs.85)",
  "Persits ASPEmail": "https://www.aspemail.com/",
  "SMTP via CDOSYS": "https://learn.microsoft.com/previous-versions/windows/desktop/ms526321(v=vs.85)",
  "node-cron": "https://github.com/node-cron/node-cron",
  "Agenda": "https://github.com/agenda/agenda",
  "Bree": "https://github.com/breejs/bree",
  "Temporal JS SDK": "https://docs.temporal.io/dev-guide/typescript",
  "APScheduler": "https://apscheduler.readthedocs.io/",
  "RQ": "https://python-rq.org/",
  "Dramatiq": "https://dramatiq.io/",
  "Huey": "https://huey.readthedocs.io/",
  "Quartz Scheduler": "https://www.quartz-scheduler.org/",
  "Spring Scheduling": "https://docs.spring.io/spring-framework/reference/integration/scheduling.html",
  "Spring Batch": "https://spring.io/projects/spring-batch",
  "Temporal Java SDK": "https://docs.temporal.io/dev-guide/java",
  "JobRunr": "https://www.jobrunr.io/",
  "Hangfire": "https://www.hangfire.io/",
  "Quartz.NET": "https://www.quartz-scheduler.net/",
  "Worker Service": "https://learn.microsoft.com/dotnet/core/extensions/workers",
  "Azure Functions Timer": "https://learn.microsoft.com/azure/azure-functions/functions-bindings-timer",
  "Temporal .NET SDK": "https://docs.temporal.io/dev-guide/dotnet",
  "cron (robfig)": "https://github.com/robfig/cron",
  "Asynq": "https://github.com/hibiken/asynq",
  "Temporal Go SDK": "https://docs.temporal.io/dev-guide/go",
  "Machinery": "https://github.com/RichardKnop/machinery",
  "Go-queue": "https://github.com/zeromicro/go-queue",
  "tokio-cron-scheduler": "https://github.com/mvniekerk/tokio-cron-scheduler",
  "apalis": "https://github.com/geofmureithi/apalis",
  "Background jobs (Redis)": "https://redis.io/",
  "Temporal Rust (community)": "https://github.com/temporalio/sdk-core",
  "cron crate": "https://crates.io/crates/cron",
  "Laravel Scheduler/Queues": "https://laravel.com/docs/scheduling",
  "RoadRunner jobs": "https://roadrunner.dev/docs/queues-overview",
  "Temporal PHP SDK": "https://docs.temporal.io/dev-guide/php",
  "Sidekiq": "https://sidekiq.org/",
  "Solid Queue": "https://github.com/rails/solid_queue",
  "Whenever": "https://github.com/javan/whenever",
  "GoodJob": "https://github.com/bensheldon/good_job",
  "Ktor tasks (cron)": "https://ktor.io/",
  "WorkManager (Android)": "https://developer.android.com/topic/libraries/architecture/workmanager",
  "Trigger.dev": "https://trigger.dev/",
  "Boost.Asio timers": "https://www.boost.org/doc/libs/release/doc/html/boost_asio.html",
  "cron (system)": "https://man7.org/linux/man-pages/man5/crontab.5.html",
  "Taskflow": "https://taskflow.github.io/",
  "Redis queue workers": "https://redis.io/",
  "cron (systemd/cron)": "https://www.freedesktop.org/software/systemd/man/systemd.timer.html",
  "libuv timers": "https://libuv.org/",
  "POSIX timers": "https://man7.org/linux/man-pages/man2/timer_create.2.html",
  "Redis queues (hiredis)": "https://redis.io/",
  "Message queue workers": "https://en.wikipedia.org/wiki/Message_queue",
  "BackgroundTasks": "https://developer.apple.com/documentation/backgroundtasks",
  "DispatchSourceTimer": "https://developer.apple.com/documentation/dispatch/dispatchsourcetimer",
  "OperationQueue": "https://developer.apple.com/documentation/foundation/operationqueue",
  "Swift Cron (community)": "https://github.com/MihaelIsaev/SwifCron",
  "Temporal (HTTP API)": "https://temporal.io/",
  "workmanager": "https://pub.dev/packages/workmanager",
  "cron": "https://hackage.haskell.org/package/cron",
  "Dart isolates + timers": "https://dart.dev/language/concurrency",
  "Firebase Functions (schedule)": "https://firebase.google.com/docs/functions/schedule-functions",
  "Background Fetch": "https://pub.dev/packages/background_fetch",
  "Akka Scheduler": "https://doc.akka.io/docs/akka/current/scheduler.html",
  "ZIO Schedule": "https://zio.dev/reference/schedule/",
  "Cats Effect fibers": "https://typelevel.org/cats-effect/",
  "Quantum": "https://github.com/quantum-elixir/quantum-core",
  "Task/Process scheduling": "https://hexdocs.pm/elixir/Task.html",
  "std.time timers": "https://ziglang.org/documentation/master/std/#std.time",
  "Thread pool workers": "https://ziglang.org/documentation/master/std/#std.Thread.Pool",
  "Event loop timers": "https://ziglang.org/",
  "Lapis jobs": "https://leafo.net/lapis/",
  "Tarantool queue": "https://github.com/tarantool/queue",
  "Mojolicious::Plugin::Cron": "https://metacpan.org/pod/Mojolicious::Plugin::Cron",
  "Schedule::Cron": "https://metacpan.org/pod/Schedule::Cron",
  "Minion": "https://metacpan.org/pod/Minion",
  "TheSchwartz": "https://metacpan.org/pod/TheSchwartz",
  "TTimer/OmniThreadLibrary": "https://www.omnithreadlibrary.com/",
  "System.Threading": "https://docwiki.embarcadero.com/RADStudio/en/Using_the_Parallel_Programming_Library",
  "Cron (Windows Task Scheduler)": "https://learn.microsoft.com/windows/win32/taskschd/task-scheduler-start-page",
  "Background services": "https://learn.microsoft.com/dotnet/core/extensions/workers",
  "chime": "https://github.com/jarohen/chime",
  "Quartzite": "https://github.com/michaelklishin/quartzite",
  "core.async jobs": "https://github.com/clojure/core.async",
  "async timers": "https://hackage.haskell.org/package/async",
  "Hworker": "https://hackage.haskell.org/package/hworker",
  "Windows Task Scheduler": "https://learn.microsoft.com/windows/win32/taskschd/task-scheduler-start-page",
  "DBF job queue": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "COM automation tasks": "https://learn.microsoft.com/windows/win32/com/component-object-model--com--portal",
  "SQL Agent (interop)": "https://learn.microsoft.com/sql/ssms/agent/sql-server-agent",
  "FoxPro timers": "https://learn.microsoft.com/previous-versions/visualstudio/foxpro/",
  "IIS scheduled tasks": "https://learn.microsoft.com/iis/",
  "SQL Server Agent": "https://learn.microsoft.com/sql/ssms/agent/sql-server-agent",
  "VBScript scheduled scripts": "https://learn.microsoft.com/windows-server/administration/windows-commands/schtasks",
  "COM scheduled jobs": "https://learn.microsoft.com/windows/win32/taskschd/task-scheduler-start-page",
  "Temporal TS SDK": "https://docs.temporal.io/dev-guide/typescript",
  "Jakarta Mail": "https://jakarta.ee/specifications/mail/",
  "Akka notifications": "https://akka.io/",
  "Oban": "https://getoban.pro/",
  "GenServer timers": "https://hexdocs.pm/elixir/GenServer.html",
  "libcurl (SMTP)": "https://curl.se/libcurl/c/smtp-mail.html",
  "Redis queue (interop)": "https://redis.io/docs/latest/develop/data-types/lists/",
  "Kong notifications": "https://konghq.com/",
  "OpenResty timers": "https://github.com/openresty/lua-nginx-module#ngx-timerat",
  "Redis queue (REST)": "https://redis.io/",
  "Ring notifications": "https://github.com/ring-clojure/ring",
  "Oban (interop concept)": "https://getoban.pro/",
  "System cron": "https://man7.org/linux/man-pages/man5/crontab.5.html",
  "LaunchDarkly JS": "https://launchdarkly.com/",
  "Unleash": "https://www.getunleash.io/",
  "Flagsmith": "https://www.flagsmith.com/",
  "ConfigCat": "https://configcat.com/",
  "GrowthBook": "https://www.growthbook.io/",
  "OpenFeature": "https://openfeature.dev/",
  "django-waffle": "https://waffle.readthedocs.io/",
  "FF4J": "https://ff4j.org/",
  "Togglz": "https://www.togglz.org/",
  "Microsoft.FeatureManagement": "https://learn.microsoft.com/azure/azure-app-configuration/feature-management-dotnet-reference",
  "Flipt": "https://www.flipt.io/",
  "Laravel Pennant": "https://laravel.com/docs/pennant",
  "Flipper": "https://www.flippercloud.io/",
  "Firebase Remote Config": "https://firebase.google.com/docs/remote-config",
  "Unleash Python": "https://docs.getunleash.io/reference/sdks/python",
  "LaunchDarkly Python": "https://launchdarkly.com/docs/sdk/server-side/python",
  "Flagsmith Python": "https://docs.flagsmith.com/clients/server-side",
  "ConfigCat Python": "https://configcat.com/docs/sdk-reference/python/",
  "Unleash Go": "https://docs.getunleash.io/reference/sdks/go",
  "LaunchDarkly Go": "https://launchdarkly.com/docs/sdk/server-side/go",
  "Flagsmith Go": "https://docs.flagsmith.com/clients/server-side",
  "ConfigCat Go": "https://configcat.com/docs/sdk-reference/go/",
  "Unleash .NET": "https://docs.getunleash.io/reference/sdks/dotnet",
  "LaunchDarkly .NET": "https://launchdarkly.com/docs/sdk/server-side/dotnet",
  "ConfigCat .NET": "https://configcat.com/docs/sdk-reference/dotnet/",
  "Flagsmith .NET": "https://docs.flagsmith.com/clients/server-side",
  "LaunchDarkly Java": "https://launchdarkly.com/docs/sdk/server-side/java",
  "Unleash Java": "https://docs.getunleash.io/reference/sdks/java",
  "Flagsmith Java": "https://docs.flagsmith.com/clients/server-side",
  "LaunchDarkly iOS": "https://launchdarkly.com/docs/sdk/mobile/ios",
  "Unleash iOS": "https://docs.getunleash.io/reference/sdks/ios-proxy",
  "ConfigCat Swift": "https://configcat.com/docs/sdk-reference/swift/",
  "Flagsmith Swift": "https://docs.flagsmith.com/clients/ios/",
  "LaunchDarkly Flutter": "https://launchdarkly.com/docs/sdk/mobile/flutter",
  "Flagsmith Flutter": "https://docs.flagsmith.com/clients/flutter/",
  "ConfigCat Dart": "https://configcat.com/docs/sdk-reference/dart/",
  "Unleash Proxy Client": "https://docs.getunleash.io/reference/sdks/javascript-browser",
  "LaunchDarkly Rust": "https://docs.launchdarkly.com/sdk/server-side/rust",
  "ConfigCat Rust": "https://configcat.com/docs/sdk-reference/rust/",
  "Flagd": "https://flagd.dev/",
  "Unleash PHP": "https://docs.getunleash.io/reference/sdks/php",
  "LaunchDarkly PHP": "https://launchdarkly.com/docs/sdk/server-side/php",
  "Flagsmith PHP": "https://docs.flagsmith.com/clients/server-side",
  "ConfigCat PHP": "https://configcat.com/docs/sdk-reference/php/",
  "Unleash Ruby": "https://docs.getunleash.io/reference/sdks/ruby",
  "LaunchDarkly Ruby": "https://launchdarkly.com/docs/sdk/server-side/ruby",
  "Flagsmith Ruby": "https://docs.flagsmith.com/clients/server-side",
  "ConfigCat Ruby": "https://configcat.com/docs/sdk-reference/ruby/",
  "Unleash Elixir": "https://github.com/afontaine/unleash_ex",
  "ConfigCat Elixir": "https://configcat.com/docs/sdk-reference/elixir/",
  "Flagsmith Elixir": "https://github.com/flagsmith/flagsmith-elixir-client",
  "LaunchDarkly Erlang": "https://github.com/launchdarkly/erlang-server-sdk",
  "FunWithFlags": "https://github.com/tompave/fun_with_flags",
  "Azure App Configuration": "https://learn.microsoft.com/azure/azure-app-configuration/",
  "LaunchDarkly C++": "https://launchdarkly.com/docs/sdk/server-side/c-c--",
  "Yjs": "https://yjs.dev/",
  "Liveblocks": "https://liveblocks.io/",
  "Pusher JS": "https://pusher.com/docs/channels/",
  "Ably": "https://ably.com/",
  "Socket.IO (python-socketio)": "https://python-socketio.readthedocs.io/",
  "Django Channels": "https://channels.readthedocs.io/",
  "Yjs (pycrdt)": "https://github.com/y-crdt/pycrdt",
  "Ably Python": "https://ably.com/docs/sdks/python",
  "Pusher Python": "https://github.com/pusher/pusher-http-python",
  "Spring WebSocket": "https://docs.spring.io/spring-framework/reference/web/websocket.html",
  "Atmosphere": "https://github.com/Atmosphere/atmosphere",
  "Yjs (interop)": "https://yjs.dev/",
  "Ably Java": "https://ably.com/docs/sdks/java",
  "Pusher Java": "https://github.com/pusher/pusher-http-java",
  "SignalR": "https://learn.microsoft.com/aspnet/core/signalr/introduction",
  "Ably .NET": "https://ably.com/docs/sdks/dotnet",
  "Pusher .NET": "https://github.com/pusher/pusher-http-dotnet",
  "Azure Web PubSub": "https://azure.microsoft.com/products/web-pubsub",
  "Centrifugo": "https://centrifugal.dev/",
  "Gorilla WebSocket": "https://github.com/gorilla/websocket",
  "NATS WS": "https://docs.nats.io/running-a-nats-service/configuration/websocket",
  "Ably Go": "https://ably.com/docs/sdks/go",
  "Pusher Go": "https://github.com/pusher/pusher-http-go",
  "yrs (Yjs Rust)": "https://github.com/y-crdt/y-crdt",
  "Actix WebSocket": "https://actix.rs/",
  "Ably Rust (HTTP)": "https://ably.com/docs/api/rest-api",
  "Pusher (HTTP API)": "https://pusher.com/docs/channels/library_auth_reference/rest-api/",
  "Laravel Reverb": "https://laravel.com/docs/reverb",
  "Ratchet": "https://github.com/ratchetphp/Ratchet",
  "Pusher PHP": "https://github.com/pusher/pusher-http-php",
  "Ably PHP": "https://ably.com/docs/sdks/php",
  "Mercure": "https://mercure.rocks/",
  "AnyCable": "https://anycable.io/",
  "Ably Ruby": "https://ably.com/docs/sdks/ruby",
  "Pusher Ruby": "https://github.com/pusher/pusher-http-ruby",
  "Ktor WebSockets": "https://ktor.io/docs/server-websockets.html",
  "Ably Kotlin": "https://ably.com/docs/sdks/android",
  "PartyKit": "https://www.partykit.io/",
  "uWebSockets": "https://github.com/uNetworking/uWebSockets",
  "Boost.Beast WebSocket": "https://www.boost.org/doc/libs/release/libs/beast/",
  "Ably (HTTP API)": "https://ably.com/docs/api/rest-api",
  "WebRTC": "https://webrtc.org/",
  "libwebsockets": "https://libwebsockets.org/",
  "MQTT realtime": "https://mqtt.org/",
  "WebRTC (libwebrtc C)": "https://webrtc.org/",
  "Socket.IO (C client)": "https://github.com/socketio/socket.io-client-cpp",
  "Starscream": "https://github.com/daltoniam/Starscream",
  "URLSessionWebSocketTask": "https://developer.apple.com/documentation/foundation/urlsessionwebsockettask",
  "Ably Swift": "https://ably.com/docs/sdks/swift",
  "Pusher Swift": "https://github.com/pusher/pusher-websocket-swift",
  "Ably Flutter": "https://ably.com/docs/sdks/flutter",
  "Pusher Channels Flutter": "https://github.com/pusher/pusher-channels-flutter",
  "Supabase Realtime": "https://supabase.com/realtime",
  "fs2 + websockets": "https://fs2.io/",
  "Phoenix Presence": "https://hexdocs.pm/phoenix/presence.html",
  "Sente": "https://github.com/taoensso/sente",
  "http-kit WebSocket": "https://github.com/http-kit/http-kit",
  "Pusher Channels": "https://pusher.com/channels",
  "Unleash Rust (community)": "https://www.getunleash.io/",
  "custom feature flags": "https://openfeature.dev/",
  "custom flags": "https://openfeature.dev/",
  "custom config": "https://12factor.net/config",
  "file/env flags": "https://12factor.net/config",
  "env/config flags": "https://12factor.net/config",
  "env/config": "https://12factor.net/config",
  "tokio-tungstenite": "https://github.com/snapview/tokio-tungstenite",
  "Action Cable": "https://guides.rubyonrails.org/action_cable_overview.html",
  "Flagsmith Kotlin": "https://docs.flagsmith.com/clients/",
  "ConfigCat Java": "https://configcat.com/docs/sdk-reference/java/",
  "web_socket_channel": "https://pub.dev/packages/web_socket_channel",
  "Akka HTTP WebSocket": "https://doc.akka.io/docs/akka-http/current/server-side/websocket-support.html",
  "Phoenix Channels": "https://hexdocs.pm/phoenix/channels.html",
  "LiveView": "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  "Ably Elixir": "https://ably.com/docs/sdks/elixir",
  "TCP realtime": "https://en.wikipedia.org/wiki/Real-time_computing",
  "Feature flags (OpenResty)": "https://openresty.org/",
  "Kong config": "https://docs.konghq.com/gateway/latest/reference/configuration/",
  "lua-resty-websocket": "https://github.com/openresty/lua-resty-websocket",
  "OpenResty realtime": "https://openresty.org/",
  "Kong realtime": "https://konghq.com/",
  "Config::FeatureFlags (custom)": "https://metacpan.org/",
  "Mojolicious WebSocket": "https://docs.mojolicious.org/Mojolicious/Guides/Tutorial#WebSockets",
  "AnyEvent::Socket": "https://metacpan.org/pod/AnyEvent::Socket",
  "Realtime (WebSocket)": "https://developer.mozilla.org/docs/Web/API/WebSockets_API",
  "LaunchDarkly (HTTP API)": "https://launchdarkly.com/docs/api",
  "Feature flags (custom)": "https://openfeature.dev/",
  "INI/config flags": "https://en.wikipedia.org/wiki/INI_file",
  "TMS WebSocket": "https://www.tmssoftware.com/",
  "Indy WebSocket": "https://www.indyproject.org/",
  "Realtime messaging (custom)": "https://en.wikipedia.org/wiki/Real-time_messaging",
  "System.Net.WebSockets": "https://learn.microsoft.com/dotnet/api/system.net.websockets",
  "WebSocket (COM/HTTP)": "https://learn.microsoft.com/iis/get-started/whats-new-in-iis-8/iis-80-websocket-protocol-support",
  "SignalR (interop)": "https://learn.microsoft.com/aspnet/core/signalr/introduction",
  "Polling realtime": "https://en.wikipedia.org/wiki/Push_technology",
  "COMET (legacy)": "https://en.wikipedia.org/wiki/Comet_(programming)",
  "HTTP push patterns": "https://developer.mozilla.org/docs/Web/API/Server-sent_events",
  "Polling/AJAX realtime": "https://developer.mozilla.org/docs/Web/Guide/AJAX",
  "SSE (limited)": "https://developer.mozilla.org/docs/Web/API/Server-sent_events",
  "WebSocket via IIS": "https://learn.microsoft.com/iis/get-started/whats-new-in-iis-8/iis-80-websocket-protocol-support",
  "websockets": "https://hackage.haskell.org/package/websockets",
  "WAI WebSocket": "https://hackage.haskell.org/package/wai-websockets",
  "Servant WebSocket": "https://hackage.haskell.org/package/servant-websockets"
};

  function getItemName(item) {
    if (item && typeof item === 'object') return String(item.name || item.title || '');
    return String(item || '');
  }

  function getItemUrl(item, langName, categoryLabel) {
    if (item && typeof item === 'object' && item.url) return String(item.url);
    const name = getItemName(item);
    if (TOOL_URLS[name]) return TOOL_URLS[name];

    const base = name.replace(/\s*\([^)]*\)\s*$/, '').trim(); // "Vite (rolldown-ready)" -> "Vite"
    if (base && TOOL_URLS[base]) return TOOL_URLS[base];

    const plus = name.split(/\s+\+\s+/)[0].trim(); // "Node.js + Corepack" -> "Node.js"
    if (plus && TOOL_URLS[plus]) return TOOL_URLS[plus];
    const plusBase = plus.replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (plusBase && TOOL_URLS[plusBase]) return TOOL_URLS[plusBase];

    // try slash parts: "CGI/FastCGI" -> "CGI" / "FastCGI"
    const slashParts = name.split(/\s*\/\s*/).map(s => s.trim()).filter(Boolean);
    for (const p of slashParts) {
      if (TOOL_URLS[p]) return TOOL_URLS[p];
      const pb = p.replace(/\s*\([^)]*\)\s*$/, '').trim();
      if (pb && TOOL_URLS[pb]) return TOOL_URLS[pb];
    }

    // case-insensitive lookup (exact/base/plus)
    const lower = name.toLowerCase();
    const lowerBase = base.toLowerCase();
    const lowerPlus = plus.toLowerCase();
    for (const k of Object.keys(TOOL_URLS)) {
      const lk = k.toLowerCase();
      if (lk === lower || lk === lowerBase || lk === lowerPlus) return TOOL_URLS[k];
    }

    // Fallback: search (lebih berguna daripada link kosong), tapi bukan "official".
    const q = [name, langName, categoryLabel, 'official website'].filter(Boolean).join(' ');
    return 'https://www.google.com/search?q=' + encodeURIComponent(q);
  }

  function linkAttrs(url) {
    const isSearch = /google\.com\/search\?q=/.test(url);
    return isSearch ? ' class="is-search-link" title="Buka pencarian (URL resmi belum ada di data)"' : ' title="Buka website resmi"';
  }

  function normalize(str) {
    return String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function formatTime(date) {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function formatTimeShort(date) {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }



  // --------------------------------------------------
  // RENDER LISTING
  // --------------------------------------------------
  function getCategoryItems(lang, category) {
    if (category === 'languages') return [];
    return Array.isArray(lang[category]) ? lang[category] : [];
  }
  function getDisplayItems(lang, category) {
    const items = getCategoryItems(lang, category);
    if (!officialOnly || category === 'languages') return items;
    return items.filter((it) => {
      const u = getItemUrl(it, lang.name, (CATEGORY_META[category] || {}).label || category);
      return u && !/google\.com\/search\?q=/.test(u);
    });
  }

  function matchesFilter(lang, category, query) {
    if (!query) return true;
    const q = normalize(query);
    if (normalize(lang.name).includes(q)) return true;
    if (searchScope !== 'names' && normalize(lang.description || '').includes(q)) return true;

    const scopeAll = globalSearch || searchScope === 'all';
    if (scopeAll) {
      const keys = Object.keys(CATEGORY_META).filter(k => k !== 'languages');
      return keys.some((key) => getCategoryItems(lang, key).some(item => normalize(getItemName(item)).includes(q)));
    }

    const items = getCategoryItems(lang, category);
    return items.some(item => normalize(getItemName(item)).includes(q));
  }

  function buildCard(lang, category) {
    const items = getCategoryItems(lang, category);
    const isLangCategory = category === 'languages';
    const title = lang.name;
    const subtitle = isLangCategory
      ? lang.description
      : `${(CATEGORY_META[category] || {}).label || category} populer di ekosistem ${lang.name}.`;

    const listItems = isLangCategory
      ? [
          { label: 'Runtime', value: (lang.runtimes || [])[0] || '-' },
          { label: 'Package manager', value: (lang.packageManagers || [])[0] || '-' },
          { label: 'Build tool', value: (lang.buildTools || [])[0] || '-' },
          { label: 'Web framework', value: (lang.webFrameworks || [])[0] || '-' },
          { label: 'ORM', value: (lang.orms || [])[0] || '-' },
          { label: 'Database', value: (lang.databases || [])[0] || '-' },
          { label: 'Desktop', value: (lang.desktopFrameworks || [])[0] || '-' },
          { label: 'Testing', value: (lang.testing || [])[0] || '-' },
          { label: 'Linter/Formatter', value: (lang.linters || [])[0] || '-' },
          { label: 'CI/CD', value: (lang.cicd || [])[0] || '-' },
          { label: 'AI Agent', value: (lang.aiAgents || [])[0] || '-' },
          { label: 'Hosting/Deploy', value: (lang.hostingDeploy || [])[0] || '-' }
        ]
      : items.map((item, i) => ({ label: String(i + 1).padStart(2, '0'), value: getItemName(item), raw: item }));

    const listHtml = isLangCategory
      ? `<ul class="card-list">
          ${listItems.map((item) => {
            const url = getItemUrl(item.value, lang.name, item.label);
            return `
            <li class="card-list-item">
              <span class="card-list-index" aria-hidden="true">•</span>
              <span class="card-list-name"><span style="color:#727a86">${escapeHtml(item.label)}:</span> <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${linkAttrs(url)}>${escapeHtml(getItemName(item.value))}</a></span>
            </li>`;
          }).join('')}
        </ul>`
      : `<ul class="card-list">
          ${listItems.map((item) => {
            const url = getItemUrl(item.raw || item.value, lang.name, (CATEGORY_META[category] || {}).label || category);
            return `
            <li class="card-list-item">
              <span class="card-list-index">${escapeHtml(item.label)}</span>
              <span class="card-list-name"><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${linkAttrs(url)}>${escapeHtml(item.value)}</a></span>
            </li>`;
          }).join('')}
        </ul>`;

    const metaText = isLangCategory ? 'snapshot ekosistem' : `${items.length} item`;

    return `
      <article class="lang-card" data-lang="${escapeHtml(lang.id)}">
        <div class="card-top">
          <div class="card-top-left">
            <div class="card-icon" style="--lang-color:${escapeHtml(lang.color)};">
              <span class="card-icon-text">${escapeHtml(lang.short)}</span>
            </div>
            <span class="card-rank">#${String(lang.rank).padStart(2, '0')}</span>
          </div>
          <a class="card-top-link" href="${escapeHtml(lang.site)}" target="_blank" rel="noopener noreferrer" aria-label="Situs resmi ${escapeHtml(lang.name)}" title="Situs resmi">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M7 7H17V17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
        <h3 class="card-title">${escapeHtml(title)}</h3>
        <p class="card-subtitle">${escapeHtml(subtitle)}</p>
        ${listHtml}
        <div class="card-footer">
          <span class="card-meta">${escapeHtml(metaText)}</span>
          <span class="card-footer-note">${escapeHtml(lang.short)}</span>
        </div>
      </article>
    `;
  }

  function buildTableRow(lang, category) {
    const isLangCategory = category === 'languages';
    const items = isLangCategory
      ? [
          { k: 'Runtime', v: (lang.runtimes || [])[0] || '-' },
          { k: 'Pkg', v: (lang.packageManagers || [])[0] || '-' },
          { k: 'Build', v: (lang.buildTools || [])[0] || '-' },
          { k: 'Web', v: (lang.webFrameworks || [])[0] || '-' },
          { k: 'ORM', v: (lang.orms || [])[0] || '-' },
          { k: 'DB', v: (lang.databases || [])[0] || '-' },
          { k: 'Desktop', v: (lang.desktopFrameworks || [])[0] || '-' },
          { k: 'Testing', v: (lang.testing || [])[0] || '-' },
          { k: 'Lint', v: (lang.linters || [])[0] || '-' },
          { k: 'CI/CD', v: (lang.cicd || [])[0] || '-' },
          { k: 'AI Agent', v: (lang.aiAgents || [])[0] || '-' },
          { k: 'Hosting', v: (lang.hostingDeploy || [])[0] || '-' }
        ]
      : getCategoryItems(lang, category);

    const toolsHtml = isLangCategory
      ? items.map((item) => { const url = getItemUrl(item.v, lang.name, item.k); return `<a class="table-tool-pill" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${linkAttrs(url)}>${escapeHtml(item.k)}: ${escapeHtml(getItemName(item.v))}</a>`; }).join('')
      : items.map((item) => { const url = getItemUrl(item, lang.name, (CATEGORY_META[category] || {}).label || category); return `<a class="table-tool-pill" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"${linkAttrs(url)}>${escapeHtml(getItemName(item))}</a>`; }).join('');

    return `
      <tr>
        <td class="table-rank">#${String(lang.rank).padStart(2, '0')}</td>
        <td class="table-lang">
          <span class="table-lang-name">${escapeHtml(lang.name)}</span>
          <span class="table-lang-desc">${escapeHtml(lang.description)}</span>
        </td>
        <td class="table-tools">${toolsHtml}</td>
      </tr>
    `;
  }

  function syncViewUI() {
    const isGrid = viewMode === 'grid';
    if (viewGridBtn) {
      viewGridBtn.classList.toggle('active', isGrid);
      viewGridBtn.setAttribute('aria-pressed', String(isGrid));
    }
    if (viewTableBtn) {
      viewTableBtn.classList.toggle('active', !isGrid);
      viewTableBtn.setAttribute('aria-pressed', String(!isGrid));
    }
  }

  function render() {
    const meta = CATEGORY_META[activeCategory] || { label: activeCategory, summaryPrefix: '' };
    let filtered = LANGUAGES.filter(lang => matchesFilter(lang, activeCategory, searchQuery));

    // sort
    if (sortMode === 'name-asc') filtered = filtered.slice().sort((a,b)=>a.name.localeCompare(b.name));
    else if (sortMode === 'name-desc') filtered = filtered.slice().sort((a,b)=>b.name.localeCompare(a.name));
    else if (sortMode === 'count-desc' || sortMode === 'count-asc') {
      filtered = filtered.slice().sort((a,b)=>{
        const ca = activeCategory === 'languages' ? 1 : getCategoryItems(a, activeCategory).length;
        const cb = activeCategory === 'languages' ? 1 : getCategoryItems(b, activeCategory).length;
        return sortMode === 'count-desc' ? (cb-ca) || a.name.localeCompare(b.name) : (ca-cb) || a.name.localeCompare(b.name);
      });
    }

    summaryLabel.textContent = meta.label;
    if (categoryDesc) categoryDesc.textContent = CATEGORY_DETAILS[activeCategory] || '';
    const count = filtered.length;
    const isLangCategory = activeCategory === 'languages';
    const totalItems = filtered.reduce((acc, lang) => {
      if (isLangCategory) return acc + 1;
      return acc + getDisplayItems(lang, activeCategory).length;
    }, 0);
    // hitung cakupan link resmi (bukan fallback search)
    let official = 0;
    let totalLinks = 0;
    filtered.forEach((lang) => {
      const items = isLangCategory
        ? [
            { k: 'Runtime', v: (lang.runtimes || [])[0] || lang.runtime || lang.name },
            { k: 'Package Manager', v: (lang.packageManagers || [])[0] || '-' },
            { k: 'Build Tool', v: (lang.buildTools || [])[0] || '-' },
            { k: 'Web Framework', v: (lang.webFrameworks || [])[0] || '-' },
            { k: 'Desktop Framework', v: (lang.desktopFrameworks || [])[0] || '-' },
            { k: 'Database', v: (lang.databases || [])[0] || '-' },
            { k: 'Template/Dashboard', v: (lang.dashboards || [])[0] || '-' }
          ]
        : getDisplayItems(lang, activeCategory);
      items.forEach((item) => {
        totalLinks += 1;
        const name = isLangCategory ? item.v : (item && item.name) || item;
        const url = getItemUrl(isLangCategory ? item.v : item, lang.name, (CATEGORY_META[activeCategory] || {}).label || activeCategory);
        if (url && !/google\.com\/search\?q=/.test(url)) official += 1;
      });
    });
    const pct = totalLinks ? Math.round((official / totalLinks) * 100) : 100;
    const linkNote = totalLinks ? ` · link resmi ${official}/${totalLinks} (${pct}%)` : '';
    const scopeNote = (globalSearch && searchQuery) ? ' · pencarian global' : '';
    summaryCount.textContent = activeCategory === 'languages'
      ? `${count} bahasa${linkNote}${scopeNote}`
      : `${count} bahasa · ${totalItems} item${linkNote}${scopeNote}`;

    syncViewUI();

    if (filtered.length === 0) {
      cardsGrid.innerHTML = '';
      tableBody.innerHTML = '';
      cardsGrid.hidden = viewMode !== 'grid';
      tableWrap.hidden = viewMode !== 'table';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    if (viewMode === 'table') {
      cardsGrid.hidden = true;
      cardsGrid.innerHTML = '';
      tableWrap.hidden = false;
      tableBody.innerHTML = filtered.map(lang => buildTableRow(lang, activeCategory)).join('');
    } else {
      tableWrap.hidden = true;
      tableBody.innerHTML = '';
      cardsGrid.hidden = false;
      cardsGrid.innerHTML = filtered.map(lang => buildCard(lang, activeCategory)).join('');
    }
  }

  // --------------------------------------------------
  // TABS
  // --------------------------------------------------
  function setActiveCategory(category) {
    activeCategory = category;
    const tabs = Array.from(tabsContainer.querySelectorAll('.tab'));
    tabs.forEach(tab => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });
    cardsGrid.setAttribute('aria-labelledby', 'tab-' + category);
    if (tableWrap) tableWrap.setAttribute('aria-labelledby', 'tab-' + category);
    savePrefs();
    render();
  }

  function initTabs() {
    tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      const category = btn.dataset.category;
      if (category && category !== activeCategory) {
        setActiveCategory(category);
      }
    });

    // Keyboard navigation for tabs
    tabsContainer.addEventListener('keydown', (e) => {
      const tabs = Array.from(tabsContainer.querySelectorAll('.tab'));
      const currentIndex = tabs.findIndex(t => t.dataset.category === activeCategory);
      if (currentIndex === -1) return;

      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        const nextTab = tabs[nextIndex];
        setActiveCategory(nextTab.dataset.category);
        nextTab.focus();
      }
    });
  }

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------
  function initSearch() {
    let timer = null;
    if (searchInput) searchInput.value = searchQuery;
    if (searchScopeSelect) searchScopeSelect.value = searchScope || (globalSearch ? 'all' : 'current');
    if (sortSelect) sortSelect.value = sortMode || 'default';
    if (officialOnlyToggle) officialOnlyToggle.checked = !!officialOnly;
    if (globalSearchToggle) globalSearchToggle.checked = !!globalSearch || searchScope === 'all';

    const syncScope = () => {
      if (globalSearchToggle) globalSearchToggle.checked = !!globalSearch || searchScope === 'all';
      if (searchScopeSelect) searchScopeSelect.value = searchScope;
    };

    if (globalSearchToggle) {
      globalSearchToggle.addEventListener('change', () => {
        globalSearch = !!globalSearchToggle.checked;
        if (globalSearch) searchScope = 'all';
        else if (searchScope === 'all') searchScope = 'current';
        syncScope();
        savePrefs();
        render();
      });
    }
    if (searchScopeSelect) {
      searchScopeSelect.addEventListener('change', () => {
        searchScope = searchScopeSelect.value || 'current';
        globalSearch = searchScope === 'all';
        syncScope();
        savePrefs();
        render();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortMode = sortSelect.value || 'default';
        savePrefs();
        render();
      });
    }
    if (officialOnlyToggle) {
      officialOnlyToggle.addEventListener('change', () => {
        officialOnly = !!officialOnlyToggle.checked;
        savePrefs();
        render();
      });
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        searchQuery = '';
        globalSearch = false;
        searchScope = 'current';
        sortMode = 'default';
        officialOnly = false;
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'default';
        if (officialOnlyToggle) officialOnlyToggle.checked = false;
        syncScope();
        savePrefs();
        render();
        searchInput?.focus();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || document.activeElement?.isContentEditable) return;
        e.preventDefault();
        searchInput?.focus();
      }
    });

    if (searchInput) searchInput.addEventListener('input', (e) => {
      const value = e.target.value;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        searchQuery = value.trim();
        savePrefs();
        render();
      }, 120);
    });
  }

  // --------------------------------------------------
  // TREND FETCHING
  // --------------------------------------------------
  let githubPeriod = 'daily';
  let trendshiftPeriod = 'daily'; // default Trendshift: daily
  let producthuntPeriod = 'daily';
  let activeFeed = 'github';
  const feedCache = {};

  function getGithubUrl(period) {
    const p = ['daily', 'weekly', 'monthly'].includes(period || githubPeriod) ? (period || githubPeriod) : 'daily';
    const map = {
      daily: 'https://github.com/trending?since=daily',
      weekly: 'https://github.com/trending?since=weekly',
      monthly: 'https://github.com/trending?since=monthly'
    };
    return map[p];
  }

  function getGithubApiUrl(period) {
    const p = ['daily', 'weekly', 'monthly'].includes(period || githubPeriod) ? (period || githubPeriod) : 'daily';
    const days = { daily: 2, weekly: 7, monthly: 30 };
    const since = new Date(Date.now() - days[p] * 86400000).toISOString().slice(0, 10);
    return 'https://api.github.com/search/repositories?q=' + encodeURIComponent('created:>' + since) + '&sort=stars&order=desc&per_page=8';
  }

  function getTrendshiftUrl(period) {
    const p = period || trendshiftPeriod || 'daily';
    const map = {
      daily: 'https://trendshift.io/',
      weekly: 'https://trendshift.io/weekly',
      monthly: 'https://trendshift.io/monthly',
      yearly: 'https://trendshift.io/yearly'
    };
    return map[p] || map.daily;
  }
  function getProductHuntUrl(period) {
    const p = period || producthuntPeriod || 'daily';
    if (['daily','weekly','monthly'].includes(p)) return 'https://www.producthunt.com/leaderboard/' + p;
    return 'https://www.producthunt.com/leaderboard/daily';
  }

  const FEEDS = {
    github: {
      key: 'github',
      name: 'GitHub Trending',
      get url() { return getGithubUrl(githubPeriod); },
      get sub() { return 'github.com/trending · ' + githubPeriod; },
      desc: 'Repo open-source yang lagi naik cepat di GitHub (harian/mingguan/bulanan).',
      icon: 'github',
      periods: ['daily', 'weekly', 'monthly'],
      get period() { return githubPeriod; },
      setPeriod(p) { githubPeriod = p; },
      parser: parseGitHubTrending
    },
    githubapi: {
      key: 'githubapi',
      name: 'GitHub API',
      get url() { return getGithubApiUrl(githubPeriod); },
      get sub() { return 'api.github.com/search · ' + githubPeriod; },
      desc: 'Repository baru dengan pertumbuhan star tercepat via GitHub Search API (CORS langsung).',
      icon: 'api',
      nativeCors: true,
      periods: ['daily', 'weekly', 'monthly'],
      get period() { return githubPeriod; },
      setPeriod(p) { githubPeriod = p; },
      parser: parseGitHubApi
    },
    hackernews: {
      key: 'hackernews',
      name: 'Hacker News',
      url: 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=8',
      sub: 'hn.algolia.com · front page',
      desc: 'Cerita & diskusi teratas di Hacker News melalui Algolia API (CORS langsung).',
      icon: 'hn',
      nativeCors: true,
      parser: parseHackerNewsApi
    },
    producthunt: {
      key: 'producthunt',
      name: 'Product Hunt',
      get url() { return getProductHuntUrl(producthuntPeriod); },
      get sub() { return 'producthunt.com/leaderboard · ' + producthuntPeriod; },
      desc: 'Produk baru yang lagi ramai dipilih komunitas Product Hunt.',
      icon: 'ph',
      periods: ['daily', 'weekly', 'monthly'],
      get period() { return producthuntPeriod; },
      setPeriod(p) { producthuntPeriod = p; },
      parser: parseProductHunt
    },
    trendshift: {
      key: 'trendshift',
      name: 'Trendshift',
      get url() { return getTrendshiftUrl(trendshiftPeriod); },
      get sub() { return 'trendshift.io · ' + trendshiftPeriod; },
      desc: 'Repository trending lintas bahasa (daily/weekly/monthly/yearly) dari Trendshift.',
      icon: 'ts',
      periods: ['daily', 'weekly', 'monthly', 'yearly'],
      get period() { return trendshiftPeriod; },
      setPeriod(p) { trendshiftPeriod = p; },
      parser: parseTrendshift
    },
    starhistory: {
      key: 'starhistory',
      name: 'Star History',
      url: 'https://www.star-history.com/',
      sub: 'star-history.com',
      desc: 'Proyek dengan pertumbuhan bintang menarik (weekly ranking Star History).',
      icon: 'star',
      parser: parseStarHistory
    },
    hellogithub: {
      key: 'hellogithub',
      name: 'HelloGitHub',
      url: 'https://hellogithub.com/rss',
      sub: 'hellogithub.com/rss',
      desc: 'Kurasi proyek open-source menarik dari komunitas HelloGitHub (RSS).',
      icon: 'hello',
      parser: parseRssItems
    },
    opentrend: {
      key: 'opentrend',
      name: 'OpenTrend',
      url: 'https://opentrend.org/ranking',
      sub: 'opentrend.org/ranking',
      desc: 'Ranking proyek open-source yang sedang populer (Top 50 OpenTrend).',
      icon: 'open',
      parser: parseOpenTrend
    },
    gitgem: {
      key: 'gitgem',
      name: 'GitGem',
      url: 'https://gitgem.dev/',
      sub: 'gitgem.dev',
      desc: 'Temuan repo/project open-source menarik dari kurasi GitGem.',
      icon: 'gem',
      parser: parseGitGem
    },
    reporanker: {
      key: 'reporanker',
      name: 'RepoRanker',
      url: 'https://reporanker.com/leaderboard',
      sub: 'reporanker.com/leaderboard',
      desc: 'Leaderboard repository berdasarkan sinyal popularitas/tren (RepoRanker).',
      icon: 'rank',
      parser: parseRepoRanker
    },
    libhunt: {
      key: 'libhunt',
      name: 'LibHunt',
      url: 'https://www.libhunt.com/',
      sub: 'libhunt.com',
      desc: 'Perbandingan dan tren library/project populer per ekosistem.',
      icon: 'open',
      parser: parseGenericLinks
    },
    startupbase: {
      key: 'startupbase',
      name: 'StartupBase',
      url: 'https://startupbase.io/',
      sub: 'startupbase.io',
      desc: 'Listing startup/proyek digital yang sedang muncul.',
      icon: 'open',
      parser: parseGenericLinks
    },
    saascity: {
      key: 'saascity',
      name: 'SaaSCity',
      url: 'https://saascity.io/',
      sub: 'saascity.io',
      desc: 'Produk SaaS baru dan menarik yang dipantau komunitas.',
      icon: 'open',
      parser: parseGenericLinks
    },
    betalist: {
      key: 'betalist',
      name: 'BetaList',
      url: 'https://betalist.com/',
      sub: 'betalist.com',
      desc: 'Startup/produk early-stage yang baru launching.',
      icon: 'open',
      parser: parseGenericLinks
    }
  };

  function getFeedUrl(feed) { return typeof feed.url === 'function' ? feed.url() : feed.url; }
  function getFeedSub(feed) { return typeof feed.sub === 'function' ? feed.sub() : (feed.sub || getFeedUrl(feed)); }
  function getFeedPeriod(feed) { return typeof feed.period === 'function' ? feed.period() : feed.period; }

  function setFeedStatus(status, label) {
    const el = document.getElementById('feedStatus');
    if (!el) return;
    el.dataset.status = status;
    el.textContent = label;
  }
  function setFeedUpdated(value) {
    const el = document.getElementById('feedUpdated');
    if (!el) return;
    if (typeof value === 'string') {
      el.textContent = value;
    } else if (value instanceof Date) {
      el.textContent = 'Update ' + formatTimeShort(value);
    } else {
      el.textContent = '';
    }
  }
  function setRefreshLoading(isLoading) {
    if (!refreshBtn) return;
    refreshBtn.classList.toggle('is-loading', !!isLoading);
    refreshBtn.disabled = !!isLoading;
  }
  function renderFeedLoading() {
    const list = document.getElementById('feedList');
    if (!list) return;
    list.innerHTML = `
      <li class="trend-loading"><span class="skeleton-line"></span><span class="skeleton-line short"></span></li>
      <li class="trend-loading"><span class="skeleton-line"></span><span class="skeleton-line short"></span></li>
      <li class="trend-loading"><span class="skeleton-line"></span><span class="skeleton-line short"></span></li>
      <li class="trend-loading"><span class="skeleton-line"></span><span class="skeleton-line short"></span></li>
    `;
  }
  function renderFeedError(message) {
    const feed = FEEDS[activeFeed];
    const list = document.getElementById('feedList');
    if (!list || !feed) return;
    const url = getFeedUrl(feed);
    list.innerHTML = `
      <li class="trend-empty">
        <span class="trend-empty-title">Gagal memuat feed live</span>
        <span>${escapeHtml(message)} </span>
        <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Buka ${escapeHtml(feed.name)} langsung</a>.
      </li>
    `;
  }
  function renderFeedItems(items) {
    const list = document.getElementById('feedList');
    if (!list) return;
    if (!items || items.length === 0) {
      renderFeedError('Tidak ada item yang bisa dibaca saat ini.');
      return;
    }
    list.innerHTML = items.slice(0, 8).map((item, index) => `
      <li class="trend-item">
        <span class="trend-rank">${String(index + 1).padStart(2, '0')}</span>
        <div class="trend-item-body">
          <a class="trend-item-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
          ${item.meta ? `<span class="trend-item-meta">${escapeHtml(item.meta)}</span>` : ''}
        </div>
      </li>
    `).join('');
  }

  function iconForFeed(icon) {
    const icons = {
      github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
      ph: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1.2 10.5H10.5v3H9V8.5h4.2a2 2 0 1 1 0 4zm0-1.5a.5.5 0 0 0 0-1H10.5V11h2.7z"/></svg>',
      ts: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 16L9 10L13 14L20 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 6H20V12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.9 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
      hello: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 8h10M7 12h6M7 16h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" stroke-width="1.5"/></svg>',
      open: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      gem: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l6 5-6 13L6 8l6-5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M6 8h12" stroke="currentColor" stroke-width="1.5"/></svg>',
      rank: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 19V9M12 19V5M19 19v-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      api: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      hn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 5h16M6 5l2.5 10L12 10l3.5 5L18 5M12 15v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };
    return icons[icon] || icons.open;
  }
  function iconClassForFeed(key) {
    const map = {
      github: 'trend-source-icon-gh',
      producthunt: 'trend-source-icon-ph',
      trendshift: 'trend-source-icon-ts',
      githubapi: 'trend-source-icon-api',
      hackernews: 'trend-source-icon-hn'
    };
    return map[key] || 'trend-source-icon-generic';
  }

  function syncFeedUI() {
    const feed = FEEDS[activeFeed];
    if (!feed) return;
    const title = document.getElementById('feedTitle');
    const sub = document.getElementById('feedSub');
    const desc = document.getElementById('feedDesc');
    const link = document.getElementById('feedLink');
    const icon = document.getElementById('feedIcon');
    if (title) title.textContent = feed.name;
    if (sub) sub.textContent = getFeedSub(feed);
    if (desc) desc.textContent = feed.desc || '';
    if (link) link.setAttribute('href', getFeedUrl(feed));
    if (icon) {
      icon.className = 'trend-source-icon ' + iconClassForFeed(activeFeed);
      icon.innerHTML = iconForFeed(feed.icon);
    }

    document.querySelectorAll('#feedTabs .feed-tab').forEach((btn) => {
      const on = btn.dataset.feed === activeFeed;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-selected', String(on));
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });

    const periodWrap = document.getElementById('feedPeriodTabs');
    if (periodWrap) {
      const periods = feed.periods || [];
      if (periods.length === 0) {
        periodWrap.hidden = true;
        periodWrap.innerHTML = '';
      } else {
        periodWrap.hidden = false;
        const current = getFeedPeriod(feed);
        periodWrap.innerHTML = periods.map((p) => `
          <button class="period-tab ${p === current ? 'active' : ''}" type="button" data-period="${escapeHtml(p)}" aria-pressed="${String(p === current)}">${escapeHtml(p.charAt(0).toUpperCase() + p.slice(1))}</button>
        `).join('');
      }
    }
  }

  const PROXY_BUILDERS = [
    (u) => ({ url: 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u), via: 'proxy' }),
    (u) => ({ url: 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u), via: 'proxy' }),
    (u) => ({ url: 'https://corsproxy.io/?url=' + encodeURIComponent(u), via: 'proxy' }),
    (u) => ({ url: 'https://r.jina.ai/http://' + u.replace(/^https?:\/\//, ''), via: 'jina' })
  ];

  function combineSignals(signals, timeoutMs) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    const onAbort = () => controller.abort();
    signals.forEach((sig) => {
      if (sig.aborted) controller.abort();
      else sig.addEventListener('abort', onAbort, { once: true });
    });
    return {
      signal: controller.signal,
      cleanup() {
        window.clearTimeout(timer);
        signals.forEach((sig) => sig.removeEventListener('abort', onAbort));
      }
    };
  }

  async function fetchWithTimeout(url, options, timeoutMs, parentSignal) {
    const combined = combineSignals(parentSignal ? [parentSignal] : [], timeoutMs);
    try {
      return await fetch(url, { ...options, signal: combined.signal });
    } finally {
      combined.cleanup();
    }
  }

  async function fetchTextOnce(url, options, timeoutMs, parentSignal) {
    const res = await fetchWithTimeout(url, options, timeoutMs, parentSignal);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    if (!text || text.length < 100) throw new Error('Empty response');
    return text;
  }

  function attemptText(url, via, timeoutMs, parentSignal) {
    return fetchTextOnce(url, {
      method: 'GET',
      mode: 'cors',
      headers: { 'Accept': 'application/json, text/html, application/xhtml+xml, */*;q=0.8' }
    }, timeoutMs, parentSignal).then((text) => ({ text, via }));
  }

  function fetchFeedText(targetUrl, parentSignal, nativeCors) {
    // Sumber CORS-native cukup diambil langsung; sisanya jalankan direct + proxy
    // secara paralel. Selesai segera setelah ada hasil pertama, batalkan sisanya.
    const controller = new AbortController();
    const onParentAbort = () => controller.abort();
    if (parentSignal) {
      if (parentSignal.aborted) controller.abort();
      else parentSignal.addEventListener('abort', onParentAbort, { once: true });
    }
    const signals = parentSignal ? [parentSignal, controller.signal] : [controller.signal];
    const attempts = nativeCors
      ? [attemptText(targetUrl, 'direct', 8000, signals)]
      : [
          attemptText(targetUrl, 'direct', 6000, signals),
          ...PROXY_BUILDERS.map((build) => {
            const item = build(targetUrl);
            return attemptText(item.url, item.via, 6500, signals);
          })
        ];

    return new Promise((resolve, reject) => {
      const results = [];
      let finished = 0;
      let done = false;
      let graceTimer = null;
      const hardTimer = window.setTimeout(finish, 6500);

      function finish() {
        if (done) return;
        done = true;
        window.clearTimeout(hardTimer);
        if (graceTimer) window.clearTimeout(graceTimer);
        controller.abort();
        if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
        const responses = results.filter(Boolean);
        if (responses.length) resolve(responses);
        else reject(new Error('Tidak bisa mengambil data (CORS/jaringan dibatasi).'));
      }

      attempts.forEach((promise, idx) => {
        promise.then((res) => {
          results[idx] = res;
          if (!done && !graceTimer) graceTimer = window.setTimeout(finish, 350);
        }).catch(() => {}).finally(() => {
          finished += 1;
          if (finished === attempts.length) finish();
        });
      });

      if (parentSignal && parentSignal.aborted) finish();
    });
  }

  function parseGitHubApi(text) {
    const items = [];
    try {
      const data = JSON.parse(String(text || ''));
      (data.items || []).slice(0, 8).forEach((repo) => {
        const title = cleanText(repo.full_name || '').replace(/\s*\/\s*/g, ' / ');
        const url = cleanText(repo.html_url || '');
        if (!title || !/^https?:\/\//i.test(url)) return;
        const parts = [];
        if (repo.language) parts.push(repo.language);
        if (typeof repo.stargazers_count === 'number') parts.push('★ ' + repo.stargazers_count.toLocaleString('id-ID'));
        if (repo.description) parts.push(String(repo.description).slice(0, 90));
        items.push({ title, url, meta: parts.join(' · ') || 'Repository populer di GitHub' });
      });
    } catch (_) {}
    return items;
  }

  function parseHackerNewsApi(text) {
    const items = [];
    try {
      const data = JSON.parse(String(text || ''));
      (data.hits || []).slice(0, 8).forEach((hit) => {
        const title = cleanText(hit.title || hit.story_title || '');
        const url = cleanText(hit.url || hit.story_url || '') || (hit.objectID ? 'https://news.ycombinator.com/item?id=' + encodeURIComponent(hit.objectID) : '');
        if (!title || !/^https?:\/\//i.test(url)) return;
        const parts = [];
        if (typeof hit.points === 'number') parts.push('▲ ' + hit.points + ' poin');
        if (typeof hit.num_comments === 'number') parts.push(hit.num_comments + ' komentar');
        if (hit.created_at) {
          try { parts.push(new Date(hit.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })); } catch (_) {}
        }
        items.push({ title, url, meta: parts.join(' · ') || 'Hacker News front page' });
      });
    } catch (_) {}
    return items;
  }

  function parseGitHubTrending(html) {
    const items = [];
    try {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const rows = doc.querySelectorAll('article.Box-row, .Box-row, [data-hpc] article, main article');
      const seen = new Set();
      rows.forEach((row) => {
        if (items.length >= 10) return;
        const linkEl = row.querySelector('h2 a[href], h1 a[href], a[href^="/"][class*="Link"]');
        if (!linkEl) return;
        const href = (linkEl.getAttribute('href') || '').trim();
        if (!/^\/?[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\/?$|[?#])/.test(href) && !/^https?:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/.test(href)) return;
        const title = cleanText(linkEl.textContent).replace(/\s*\/\s*/g, ' / ').trim();
        if (!title || !title.includes('/')) return;
        const repoKey = title.replace(/\s+/g, '').toLowerCase();
        if (seen.has(repoKey)) return;
        seen.add(repoKey);

        const descEl = row.querySelector('p.col-9, p[class*="color-fg-muted"], p');
        const desc = descEl ? cleanText(descEl.textContent) : '';
        const langEl = row.querySelector('[itemprop="programmingLanguage"]');
        const lang = langEl ? cleanText(langEl.textContent) : '';
        const starsEl = row.querySelector('a[href$="/stargazers"], a[href*="/stargazers"]');
        const forksEl = row.querySelector('a[href$="/forks"], a[href*="/forks"]');
        const stars = starsEl ? cleanText(starsEl.textContent) : '';
        const forks = forksEl ? cleanText(forksEl.textContent) : '';
        let periodStars = '';
        const spans = Array.from(row.querySelectorAll('span, div'));
        for (const sp of spans) {
          const t = cleanText(sp.textContent);
          if (/\d[\d,\.]*\s+stars?\s+(today|this week|this month)/i.test(t)) { periodStars = t; break; }
        }

        const metaParts = [];
        if (lang) metaParts.push(lang);
        if (stars) metaParts.push('★ ' + stars);
        if (forks) metaParts.push('fork ' + forks);
        if (periodStars) metaParts.push(periodStars);
        if (desc) metaParts.push(desc.length > 100 ? desc.slice(0, 97) + '...' : desc);

        const url = href.startsWith('http') ? href : 'https://github.com' + (href.startsWith('/') ? href : '/' + href);
        items.push({ title, url: url.replace(/[#?].*$/, ''), meta: metaParts.join(' · ') || 'Repository trending di GitHub' });
      });
    } catch (_) {}

    // Fallback: parse markdown/plain text (e.g. from jina/proxy text responses)
    if (items.length === 0) {
      const lines = String(html || '').split(/\n/).map(l => l.trim()).filter(Boolean);
      const seen = new Set();
      for (let i = 0; i < lines.length && items.length < 10; i++) {
        const m = lines[i].match(/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\s*\/\s*([A-Za-z0-9_.-]+)/);
        if (!m) continue;
        const owner = m[1];
        const repo = m[2].replace(/\.git$/i, '');
        if (['trending','topics','collections','sponsors','features','apps','login','settings','orgs','explore'].includes(owner.toLowerCase())) continue;
        const full = owner + '/' + repo;
        const key = full.toLowerCase();
        if (seen.has(key)) continue;
        // Skip if this looks like a longer path fragment in markdown link noise
        const line = lines[i];
        const after = line.replace(/.*github\.com\//, '').replace(full, '');
        if (after && /^\/[A-Za-z0-9_.-]/.test(after)) continue;
        seen.add(key);
        let desc = '';
        let metaLine = '';
        for (let j = i + 1; j < Math.min(i + 6, lines.length); j++) {
          const lj = lines[j];
          if (/^[A-Za-z0-9_.-]+\s*\/\s*[A-Za-z0-9_.-]+$/.test(lj)) break;
          if (/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/.test(lj) && cleanText(lj).length < 120) break;
          if (!desc && lj.length > 20 && !/^(Star|Fork|Built by|Sponsor|\d[\d,]*$)/i.test(lj) && !/stars?\s+(today|this week|this month)/i.test(lj)) desc = lj;
          if (!metaLine && /stars?\s+(today|this week|this month)|\d[\d,]*\s+stars?/i.test(lj)) metaLine = cleanText(lj);
        }
        const metaParts = [];
        if (metaLine) metaParts.push(metaLine);
        if (desc) metaParts.push(desc.length > 100 ? desc.slice(0, 97) + '...' : desc);
        items.push({
          title: owner + ' / ' + repo,
          url: 'https://github.com/' + full,
          meta: metaParts.join(' · ') || 'Repository trending di GitHub'
        });
      }
    }
    return items;
  }

  function parseProductHunt(html) {
    const items = [];
    const seen = new Set();
    const seenUrl = new Set();
    const push = (title, url, meta) => {
      title = cleanText(title).replace(/^\d+\.\s*/, '').trim();
      url = absolutizeUrl(url, 'https://www.producthunt.com');
      if (!title || !url) return;
      if (!/producthunt\.com\/posts\//.test(url)) return;
      if (title.length < 2 || title.length > 100) return;
      if (/^(comments?|visit|upvote|vote|follow|login|sign up|\d+)$/i.test(title)) return;
      const key = title.toLowerCase();
      const ukey = url.toLowerCase().replace(/[#?].*$/, '');
      if (seen.has(key) || seenUrl.has(ukey)) return;
      seen.add(key); seenUrl.add(ukey);
      items.push({ title, url: ukey, meta: cleanText(meta).slice(0, 100) || 'Produk di Product Hunt' });
    };

    // HTML
    try {
      const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
      const candidates = Array.from(doc.querySelectorAll('a[href*="/posts/"]'));
      candidates.forEach((a) => {
        if (items.length >= 10) return;
        const href = a.getAttribute('href') || '';
        if (!href.includes('/posts/')) return;
        const title = cleanText(a.textContent);
        if (!title) return;
        let meta = '';
        const container = a.closest('section, article, li, div');
        if (container) {
          const p = Array.from(container.querySelectorAll('p, [class*="tagline"], [class*="description"]'))
            .map(el => cleanText(el.textContent))
            .find(t => t && t.length > 10 && t.toLowerCase() !== title.toLowerCase());
          if (p) meta = p.length > 90 ? p.slice(0, 87) + '...' : p;
        }
        push(title, href, meta);
      });
    } catch (_) {}

    // Markdown/plain fallback
    if (items.length === 0) {
      const lines = String(html || '').split(/\n/).map(l => l.replace(/^[#\-\*\s]+/, '').trim()).filter(Boolean);
      for (const line of lines) {
        if (items.length >= 10) break;
        const m = line.match(/\[([^\]]{2,100})\]\((https?:\/\/www\.producthunt\.com\/posts\/[^)\s]+)\)/i)
          || line.match(/\[([^\]]{2,100})\]\((\/posts\/[^)\s]+)\)/i);
        if (m) push(m[1], m[2], 'Produk di Product Hunt');
      }
    }

    return items.slice(0, 10);
  }

  function parseTrendshift(html) {
    const items = [];
    try {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const links = doc.querySelectorAll('a[href*="/repositories/"]');
      const seen = new Set();
      links.forEach((a) => {
        if (items.length >= 10) return;
        const href = a.getAttribute('href') || '';
        const match = href.match(/\/repositories\/(\d+)/);
        if (!match) return;
        const id = match[1];
        if (seen.has(id)) return;
        let title = '';
        let meta = '';
        const container = a.closest('li, article, div, section') || a;
        const heading = container.querySelector('h2, h3, h4');
        if (heading) title = (heading.textContent || '').replace(/\s+/g, ' ').trim();
        if (!title) title = (a.textContent || '').replace(/\s+/g, ' ').trim();
        title = title.replace(/^\d+\s*/, '').trim();
        if (!title || title.length < 2 || title.length > 100) return;
        if (/^(view|details|repository)$/i.test(title)) return;
        seen.add(id);
        const desc = container.querySelector('p');
        if (desc) {
          const t = (desc.textContent || '').replace(/\s+/g, ' ').trim();
          if (t && t.toLowerCase() !== title.toLowerCase()) meta = t.length > 90 ? t.slice(0, 87) + '...' : t;
        }
        items.push({ title, url: href.startsWith('http') ? href : 'https://trendshift.io' + href, meta: meta || 'Repository trending di Trendshift' });
      });
    } catch (_) {}

    if (items.length === 0) {
      const lines = html.split(/\n/).map(l => l.replace(/^[#\-\*\s]+/, '').trim()).filter(Boolean);
      const seen = new Set();
      for (let i = 0; i < lines.length && items.length < 8; i++) {
        const linkMatch = lines[i].match(/\[([^\]]{2,80})\]\((https?:\/\/trendshift\.io\/repositories\/[^)]+)\)/);
        if (linkMatch) {
          const key = linkMatch[2];
          if (seen.has(key)) continue;
          seen.add(key);
          items.push({ title: linkMatch[1].trim(), url: linkMatch[2], meta: 'Repository trending di Trendshift' });
        }
      }
    }
    return items;
  }



  function parseStarHistory(html) {
    const items = [];
    const seen = new Set();
    const text = String(html || '');
    const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean);

    const push = (fullName, delta, metaExtra) => {
      const m = String(fullName || '').match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
      if (!m) return;
      const key = (m[1] + '/' + m[2]).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const metaParts = [];
      if (delta) metaParts.push(cleanText(delta) + ' stars');
      if (metaExtra) metaParts.push(cleanText(metaExtra));
      items.push({
        title: m[1] + ' / ' + m[2],
        url: 'https://github.com/' + m[1] + '/' + m[2],
        meta: metaParts.join(' · ') || 'Star History trending'
      });
    };

    // Markdown pattern: "stablyai/orca +14,167" or link text containing owner/repo
    for (const line of lines) {
      if (items.length >= 10) break;
      // [..](/owner/repo)owner/repo +14,167
      let m = line.match(/\]\(\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\s+([+\-]?[0-9,\.kKmM]+)/);
      if (m) { push(m[2], m[3], 'Star History'); continue; }
      // plain "owner/repo +14,167"
      m = line.match(/^([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\s+([+\-]?[0-9,\.kKmM]+)$/);
      if (m) { push(m[1], m[2], 'Star History'); continue; }
      // looser: line contains owner/repo and +delta
      m = line.match(/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\s+\+([0-9,\.kKmM]+)/);
      if (m && !/https?:/i.test(line)) { push(m[1], '+' + m[2], 'Star History'); continue; }
    }

    // HTML fallback
    if (items.length === 0) {
      try {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const links = Array.from(doc.querySelectorAll('a[href^="/"]'));
        links.forEach((a) => {
          if (items.length >= 10) return;
          const href = (a.getAttribute('href') || '').trim();
          const m = href.match(/^\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/?$/);
          if (!m) return;
          if (['blog', 'assets', 'cdn-cgi', 'starmap', 'compare', 'top-committers'].includes(m[1])) return;
          const txt = cleanText(a.textContent);
          const deltaM = txt.match(/([+\-][0-9,\.kKmM]+)/);
          push(m[1] + '/' + m[2], deltaM ? deltaM[1] : '', 'Star History');
        });
      } catch (_) {}
    }

    return items.slice(0, 10);
  }

  function parseGitGem(html) {
    const items = [];
    const seen = new Set();
    const text = String(html || '');
    const lines = text.split(/\n/).map(l => l.trim());

    const push = (title, url, meta) => {
      title = cleanText(title).replace(/^#+\s*/, '').trim();
      url = absolutizeUrl(url, 'https://gitgem.dev');
      if (!title || !url) return;
      if (title.length < 3 || title.length > 140) return;
      const key = (url + '|' + title.toLowerCase()).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ title, url, meta: cleanText(meta).slice(0, 110) || 'GitGem pick' });
    };

    // Markdown: post title is "## [Title](/p/...)" followed by desc and a GitHub link
    for (let i = 0; i < lines.length && items.length < 10; i++) {
      const line = lines[i];
      const m = line.match(/^##+\s*\[([^\]]{3,140})\]\((\/p\/[^)]+)\)/);
      if (!m) continue;
      const title = m[1].trim();
      const postUrl = absolutizeUrl(m[2], 'https://gitgem.dev');
      let gh = '';
      let desc = '';
      for (let j = i + 1; j < Math.min(i + 25, lines.length); j++) {
        const lj = lines[j];
        if (/^##+\s*\[/.test(lj)) break;
        if (!gh) {
          const gm = lj.match(/https?:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/);
          if (gm) gh = gm[0];
        }
        if (!desc && lj && !lj.startsWith('[') && !lj.startsWith('!') && !lj.startsWith('**🔗') && !/^https?:/.test(lj) && !/^Subscribe/i.test(lj) && !/^GIT GEM/i.test(lj) && !/^\d+\s*views?/i.test(lj) && lj.length > 35) {
          desc = lj;
        }
      }
      push(title, gh || postUrl, desc);
    }

    // HTML fallback
    if (items.length === 0) {
      try {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const anchors = Array.from(doc.querySelectorAll('a[href*="/p/"]'));
        anchors.forEach((a) => {
          if (items.length >= 10) return;
          const href = a.getAttribute('href') || '';
          if (!/\/p\//.test(href)) return;
          const title = cleanText(a.textContent);
          if (!title || title.length < 10) return;
          const container = a.closest('article, div, li, section') || a.parentElement;
          let gh = '';
          let desc = '';
          if (container) {
            const ghA = container.querySelector('a[href*="github.com/"]');
            if (ghA) gh = ghA.getAttribute('href') || '';
            const p = Array.from(container.querySelectorAll('p')).find(p => cleanText(p.textContent).length > 35);
            if (p) desc = cleanText(p.textContent);
          }
          push(title, gh || href, desc);
        });
      } catch (_) {}
    }

    return items.slice(0, 10);
  }

  function parseRepoRanker(html) {
    const items = [];
    const seen = new Set();
    const push = (title, url, meta) => {
      title = cleanText(title).replace(/^\d+\.?\s*/, '').trim();
      url = absolutizeUrl(url, 'https://reporanker.com');
      if (!title || !url) return;
      const m = url.match(/reporanker\.com\/repos\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/);
      if (!m) return;
      const key = m[1].toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ title: title.includes('/') ? title : m[1], url: 'https://reporanker.com/repos/' + m[1], meta: cleanText(meta).slice(0, 110) || 'RepoRanker leaderboard' });
    };

    const lines = String(html || '').split(/\n/).map(l => l.trim());

    // Markdown structure (jina): numbered item, [](/repos/owner/repo), then owner/repoPurchased..., desc, tags, stats
    for (let i = 0; i < lines.length && items.length < 10; i++) {
      const line = lines[i];
      const repoHref = line.match(/\((\/repos\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+))\)/);
      if (!repoHref) continue;
      const href = repoHref[1];
      const fullName = repoHref[2];
      if (seen.has(fullName.toLowerCase())) continue;

      let desc = '';
      let lang = '';
      let stars = '';
      let delta = '';
      let foundLabel = false;
      for (let j = i + 1; j < Math.min(i + 14, lines.length); j++) {
        const lj = lines[j];
        if (!lj) continue;
        if (j > i + 1 && /\((\/repos\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\)/.test(lj) && !lj.startsWith('[![')) break;
        if (lj.startsWith('[![')) continue;
        if (lj.toLowerCase().startsWith(fullName.toLowerCase()) && (lj.includes('Purchased') || lj.includes('Credits') || lj.includes('Credit conversion') || lj.includes('Grant') || lj.length < fullName.length + 30)) { foundLabel = true; continue; }
        if (/^(Purchased|Credits|Credit conversion|Grant)/i.test(lj)) { foundLabel = true; continue; }
        if (/^\d+\.?$/.test(lj)) continue;
        const stat = lj.match(/^([A-Za-z+#.0-9 -]{1,30})\u2605([0-9.,kM]+)\s*([\u25B2\u25BC+\-].*)?$/i);
        if (stat) { lang = cleanText(stat[1]); stars = cleanText(stat[2]); delta = cleanText(stat[3] || ''); continue; }
        if (/^\u2605/.test(lj)) { if (!stars) stars = cleanText(lj.replace(/^\u2605\s*/, '')); continue; }
        if (!desc && /^[a-z0-9][a-z0-9.+#-]*(\s?[a-z0-9.+#-]+){0,6}$/i.test(lj) && lj.length < 60 && !lj.includes(' ')) continue;
        if (!desc && lj.length > 20 && !/reporanker\.com/i.test(lj) && !/^https?:/i.test(lj) && !/^\[/.test(lj)) {
          desc = lj;
        }
      }

      if (!foundLabel && !desc && !stars) continue;
      const metaParts = [];
      if (lang) metaParts.push(lang);
      if (stars) metaParts.push('★ ' + stars);
      if (delta) metaParts.push(delta);
      if (desc) metaParts.push(desc.length > 80 ? desc.slice(0, 77) + '...' : desc);
      push(fullName, href, metaParts.join(' · '));
    }

    // HTML fallback
    if (items.length === 0) {
      try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const links = Array.from(doc.querySelectorAll('a[href*="/repos/"]'));
        links.forEach((a) => {
          if (items.length >= 10) return;
          const href = a.getAttribute('href') || '';
          const m = href.match(/\/repos\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/);
          if (!m) return;
          const fullName = m[1];
          const container = a.closest('li, article, div, tr') || a.parentElement;
          const text = container ? cleanText(container.textContent) : '';
          let desc = '';
          if (container) {
            const p = Array.from(container.querySelectorAll('p,div,span')).find(el => {
              const t = cleanText(el.textContent);
              return t.length > 30 && !t.includes(fullName) && !/^(Purchased|Credits|Credit conversion)/i.test(t);
            });
            if (p) desc = cleanText(p.textContent);
          }
          const stat = text.match(/([A-Za-z+#. ]{2,20})\u2605([0-9.,kM]+)/);
          const metaParts = [];
          if (stat) { metaParts.push(cleanText(stat[1])); metaParts.push('★ ' + stat[2]); }
          if (desc) metaParts.push(desc.length > 80 ? desc.slice(0, 77) + '...' : desc);
          push(fullName, href, metaParts.join(' · '));
        });
      } catch (_) {}
    }

    return items.slice(0, 10);
  }
  function parseOpenTrend(html) {
    const items = [];
    const seen = new Set();
    const push = (title, url, meta) => {
      title = cleanText(title).replace(/^\d+\s+/, '').trim();
      url = absolutizeUrl(url, 'https://opentrend.org');
      if (!title || !url) return;
      if (!/opentrend\.org\/project\//.test(url)) return;
      if (title.length < 2 || title.length > 120) return;
      const key = url.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ title, url, meta: cleanText(meta).slice(0, 100) || 'OpenTrend ranking' });
    };

    // Markdown table rows (e.g. from jina/r.jina.ai)
    const lines = String(html || '').split(/\n/);
    for (const line of lines) {
      if (items.length >= 10) break;
      if (!line.includes('/project/')) continue;
      const m = line.match(/\|\s*\d+\s*\|.*?\[([^\]]{2,80})\]\((https?:\/\/opentrend\.org\/project\/[^)]+|\/project\/[^)]+)\)([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|/i);
      if (m) {
        const title = m[1];
        const url = m[2];
        const desc = (m[3] || '').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\[[^\]]*\]\([^)]+\)/g, '').trim();
        const category = cleanText(m[4] || '');
        const stars = cleanText(m[5] || '');
        const downloads = cleanText(m[6] || '');
        const metaParts = [];
        if (category) metaParts.push(category);
        if (stars && stars !== '-') metaParts.push('★ ' + stars);
        if (downloads && downloads !== '-') metaParts.push('↓ ' + downloads);
        if (desc) metaParts.push(desc.length > 70 ? desc.slice(0, 67) + '...' : desc);
        push(title, url, metaParts.join(' · '));
        continue;
      }
      const m2 = line.match(/\[([^\]]{2,80})\]\((\/project\/[A-Za-z0-9_.-]+)\)/);
      if (m2 && !/details/i.test(m2[1])) {
        push(m2[1], m2[2], '');
      }
    }

    // HTML fallback
    if (items.length === 0) {
      try {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const rows = doc.querySelectorAll('tr, li, article, [class*="project"]');
        rows.forEach((row) => {
          if (items.length >= 10) return;
          const a = row.querySelector('a[href*="/project/"]');
          if (!a) return;
          const href = a.getAttribute('href') || '';
          const title = cleanText(a.textContent);
          if (!title || /details|view/i.test(title)) return;
          const cells = Array.from(row.querySelectorAll('td'));
          let meta = '';
          if (cells.length >= 4) {
            const category = cleanText(cells[2]?.textContent || '');
            const stars = cleanText(cells[3]?.textContent || '');
            const downloads = cleanText(cells[4]?.textContent || '');
            meta = [category, stars && stars !== '-' ? '★ ' + stars : '', downloads && downloads !== '-' ? '↓ ' + downloads : ''].filter(Boolean).join(' · ');
          }
          push(title, href, meta);
        });
      } catch (_) {}
    }

    return items.slice(0, 10);
  }

  function parseGenericLinks(html, baseUrlArg) {
    const items = [];
    const baseUrl = baseUrlArg || getFeedUrl(FEEDS[activeFeed]) || '';
    let baseHost = '';
    try { baseHost = new URL(baseUrl).hostname.replace(/^www\./, ''); } catch (_) {}

    const pushItem = (title, url, meta, score) => {
      title = cleanText(title).replace(/^(#\d+\s*)/, '').trim();
      url = absolutizeUrl(url, baseUrl);
      if (!title || !url) return false;
      if (title.length < 3 || title.length > 120) return false;
      if (isBadLinkTitle(title)) return false;
      if (/^(comments?|upvote|vote|share|visit|read more)$/i.test(title)) return false;
      const key = (title.toLowerCase() + '|' + url.toLowerCase());
      if (pushItem._seen.has(key)) return false;
      pushItem._seen.add(key);
      items.push({ title, url, meta: cleanText(meta).slice(0, 100) || getFeedSub(FEEDS[activeFeed]), _score: score || 0 });
      return true;
    };
    pushItem._seen = new Set();

    try {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      // 1) heuristic: card/list containers with heading + link
      const cardSelectors = [
        'article', 'li', '[class*="repo"]', '[class*="project"]', '[class*="product"]',
        '[class*="item"]', '[class*="card"]', '[class*="post"]', '[class*="entry"]',
        '[class*="ranking"]', '[class*="leaderboard"]', '[class*="row"]'
      ];
      const cards = [];
      cardSelectors.forEach(sel => doc.querySelectorAll(sel).forEach(el => cards.push(el)));
      const seenCard = new Set();
      for (const card of cards) {
        if (items.length >= 12) break;
        if (seenCard.has(card)) continue;
        seenCard.add(card);
        const a = card.querySelector('h1 a[href], h2 a[href], h3 a[href], h4 a[href], a[href*="/repo"], a[href*="/project"], a[href*="/product"], a[href*="/post"], a[href*="/p/"], a[href*="/r/"], a[href*="/repositories/"], a[href*="/github.com/"], a[href]');
        if (!a) continue;
        const href = (a.getAttribute('href') || '').trim();
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) continue;
        const title = cleanText(a.textContent) || cleanText(card.querySelector('h1,h2,h3,h4')?.textContent);
        if (!title) continue;
        const url = absolutizeUrl(href, baseUrl);
        let host = '';
        try { host = new URL(url).hostname.replace(/^www\./,''); } catch (_) {}
        const sameHost = !!(host && baseHost && host === baseHost);
        const useful = /github\.com\//.test(url) || sameHost || /\/(projects?|repositories|posts?|p|r|repo|product|startup|launch|leaderboard)\//.test(url);
        if (!useful) continue;
        let meta = '';
        const p = card.querySelector('p, [class*="desc"], [class*="summary"], [class*="tagline"], [class*="about"]');
        if (p) {
          const t = cleanText(p.textContent);
          if (t && t.toLowerCase() !== title.toLowerCase() && t.length > 10) meta = t;
        }
        pushItem(title, url, meta, sameHost || /github\.com\//.test(url) ? 2 : 1);
      }

      // 2) generic anchors fallback (more permissive than before)
      if (items.length < 5) {
        const anchors = Array.from(doc.querySelectorAll('a[href]'));
        for (const a of anchors) {
          if (items.length >= 12) break;
          const href = (a.getAttribute('href') || '').trim();
          if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) continue;
          const title = cleanText(a.textContent);
          if (!title || title.length < 4 || title.length > 100) continue;
          if (isBadLinkTitle(title)) continue;
          const url = absolutizeUrl(href, baseUrl);
          let host = '';
          try { host = new URL(url).hostname.replace(/^www\./,''); } catch (_) {}
          const sameHost = !!(host && baseHost && host === baseHost);
          const useful = /github\.com\//.test(url) || /gitlab\.com\//.test(url) || sameHost || /\/(projects?|repositories|posts?|p|r|repo|product|startup|launch|leaderboard|articles?)\//.test(url);
          if (!useful) continue;
          // avoid nav/footer links
          if (a.closest('nav, footer, header')) continue;
          let meta = '';
          const container = a.closest('article, li, div, section');
          const p = container ? container.querySelector('p, [class*="desc"], [class*="tagline"]') : null;
          if (p) {
            const t = cleanText(p.textContent);
            if (t && t.toLowerCase() !== title.toLowerCase() && t.length > 10) meta = t;
          }
          pushItem(title, url, meta, sameHost ? 2 : 1);
        }
      }
    } catch (_) {}

    // 3) markdown/text link fallback
    if (items.length === 0) {
      const lines = String(html || '').split(/\n/).map(l => l.replace(/^[#\-\*\d.\s]+/, '').trim()).filter(Boolean);
      for (const line of lines) {
        if (items.length >= 10) break;
        const m = line.match(/\[([^\]]{3,120})\]\((https?:\/\/[^)]+)\)/);
        if (!m) continue;
        pushItem(m[1], m[2], '', 1);
      }
    }

    // 4) embedded JSON fallback
    if (items.length === 0) {
      const embedded = extractItemsFromEmbeddedJson(html, baseUrl);
      embedded.forEach(it => pushItem(it.title, it.url, it.meta, 2));
    }

    // sort by score (stable enough for small list) and cap
    items.sort((a, b) => (b._score || 0) - (a._score || 0));
    return items.slice(0, 10).map(({ _score, ...rest }) => rest);
  }

  const loadTokens = {};


  function cleanText(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  function absolutizeUrl(href, baseUrl) {
    try { return new URL(href, baseUrl).toString(); } catch (_) { return ''; }
  }

  function isBadLinkTitle(title) {
    return /^(home|about|login|sign in|sign up|privacy|terms|contact|docs|blog|pricing|features|changelog|careers|jobs|sponsor|advertise|subscribe|newsletter|search|open source|github|twitter|x|discord|rss)$/i.test(title);
  }

  function extractItemsFromEmbeddedJson(text, baseUrl) {
    const items = [];
    const seen = new Set();
    const push = (title, url, meta) => {
      title = cleanText(title);
      url = absolutizeUrl(url, baseUrl);
      if (!title || !url) return;
      if (title.length < 3 || title.length > 140) return;
      if (isBadLinkTitle(title)) return;
      const key = (title.toLowerCase() + '|' + url.toLowerCase());
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ title, url, meta: cleanText(meta).slice(0, 100) });
    };

    // JSON-LD / script blocks
    const scriptRe = /<script[^>]*type=["']application\/(?:ld\+json|json)["'][^>]*>([\s\S]*?)<\/script>/gi;
    let sm;
    while ((sm = scriptRe.exec(String(text || ''))) !== null && items.length < 20) {
      const raw = sm[1].trim();
      if (!raw) continue;
      try {
        const obj = JSON.parse(raw);
        const stack = [obj];
        while (stack.length && items.length < 20) {
          const cur = stack.pop();
          if (!cur) continue;
          if (Array.isArray(cur)) { for (const v of cur) stack.push(v); continue; }
          if (typeof cur === 'object') {
            const name = cur.name || cur.title || cur.headline || cur.full_name || cur.repo || cur.slug;
            const url = cur.url || cur.html_url || cur.link || cur.homepage;
            const desc = cur.description || cur.tagline || cur.about || cur.summary || '';
            if (name && url && typeof name === 'string' && typeof url === 'string') push(name, url, desc);
            for (const v of Object.values(cur)) {
              if (v && (typeof v === 'object')) stack.push(v);
            }
          }
        }
      } catch (_) {}
    }

    // __NEXT_DATA__ / generic JSON blobs containing title+url/full_name
    const nextRe = /<script[^>]*id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i;
    const nm = String(text || '').match(nextRe);
    if (nm && items.length < 8) {
      try {
        const obj = JSON.parse(nm[1]);
        const stack = [obj];
        while (stack.length && items.length < 20) {
          const cur = stack.pop();
          if (!cur) continue;
          if (Array.isArray(cur)) { for (const v of cur) stack.push(v); continue; }
          if (typeof cur === 'object') {
            const name = cur.name || cur.title || cur.full_name || cur.repoName;
            const url = cur.url || cur.html_url || cur.website || cur.link;
            const desc = cur.description || cur.tagline || cur.excerpt || cur.summary || '';
            if (name && url && typeof name === 'string' && typeof url === 'string') push(name, url, desc);
            for (const v of Object.values(cur)) { if (v && typeof v === 'object') stack.push(v); }
          }
        }
      } catch (_) {}
    }

    // Last resort: raw "full_name":"owner/repo" patterns
    if (items.length === 0) {
      const repoRe = /"full_name"\s*:\s*"([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)"[\s\S]{0,200}?"description"\s*:\s*"([^"]{0,180})"/g;
      let rm;
      while ((rm = repoRe.exec(String(text || ''))) !== null && items.length < 10) {
        push(rm[1].replace('/', ' / '), 'https://github.com/' + rm[1], rm[2]);
      }
    }

    return items.slice(0, 10);
  }

  function parseRssItems(text) {
    const items = [];
    try {
      const doc = new DOMParser().parseFromString(String(text||''), 'text/xml');
      const entries = Array.from(doc.querySelectorAll('item, entry')).slice(0, 10);
      for (const e of entries) {
        const title = cleanText(e.querySelector('title')?.textContent || '');
        let url = cleanText(e.querySelector('link')?.textContent || e.querySelector('link')?.getAttribute('href') || '');
        const desc = cleanText(e.querySelector('description')?.textContent || e.querySelector('summary')?.textContent || e.querySelector('content')?.textContent || '');
        if (!title || !url) continue;
        items.push({ title, url, meta: desc.slice(0, 100) });
      }
    } catch (_) {}
    return items;
  }

  function parseMarkdownLinks(text) {
    const items = [];
    const seen = new Set();
    const lines = String(text || '').split(/\r?\n/);
    for (const line of lines) {
      if (items.length >= 10) break;
      const m = line.match(/\[([^\]]{2,120})\]\((https?:\/\/[^\s)]+)\)/);
      if (m) {
        const title = cleanText(m[1]);
        const url = m[2];
        if (!title || !/^https?:/.test(url)) continue;
        const key = title.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        items.push({ title, url, meta: '' });
        continue;
      }
      const u = line.match(/https?:\/\/[^\s)]+/);
      if (u && items.length < 10) {
        const url = u[0];
        const key = url.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        const tail = url.replace(/^https?:\/\//,'').split('/').slice(0,3).join('/');
        items.push({ title: tail, url, meta: '' });
      }
    }
    return items;
  }

  function safeParseFeed(feed, text) {
    const baseUrl = getFeedUrl(feed);
    const tryList = [];
    const run = (fn, label) => {
      try {
        const out = fn() || [];
        const arr = Array.isArray(out) ? out.filter(Boolean) : [];
        if (arr.length) tryList.push({ label, arr });
      } catch (_) {}
    };

    run(() => (feed.parser || ((h)=>parseGenericLinks(h, baseUrl)))(text), 'parser');
    if (feed.nativeCors) return tryList.length ? tryList[0].arr.slice(0, 10) : [];
    // If specific parser failed, try generic HTML heuristics
    if (feed.parser && feed.parser !== parseGenericLinks) run(() => parseGenericLinks(text, baseUrl), 'generic');
    // Embedded JSON (Next.js/Nuxt/JSON-LD/raw repo blobs)
    run(() => extractItemsFromEmbeddedJson(text, baseUrl), 'embedded-json');
    // RSS/Atom fallback
    run(() => parseRssItems(text), 'rss');
    // Markdown/plain link fallback
    run(() => parseMarkdownLinks(text), 'markdown');

    if (!tryList.length) return [];
    // Utamakan parser spesifik sumber bila hasilnya cukup; jika tidak, pilih hasil terlengkap.
    const primary = tryList.find((x) => x.label === 'parser');
    if (primary && primary.arr.length >= 3) return primary.arr.slice(0, 10);
    tryList.sort((a, b) => (b.arr.length - a.arr.length));
    return tryList[0].arr.slice(0, 10);
  }
  const FEED_CACHE_TTL = 10 * 60 * 1000;
  const feedControllers = {};

  function snapshotUpdatedText(period) {
    const base = 'Snapshot kurasi' + (FALLBACK_SNAPSHOT_DATE ? ' · ' + FALLBACK_SNAPSHOT_DATE : '');
    return period ? base + ' · ' + period : base;
  }

  function readSessionCache(cacheKey) {
    try {
      const raw = sessionStorage.getItem('mainstream.dev.feed.' + cacheKey);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      if (!cached || !Array.isArray(cached.items) || Date.now() - cached.savedAt > FEED_CACHE_TTL) return null;
      return cached;
    } catch (_) {
      return null;
    }
  }

  function writeSessionCache(cacheKey, payload) {
    try {
      sessionStorage.setItem('mainstream.dev.feed.' + cacheKey, JSON.stringify({
        ...payload,
        updatedAt: payload.updatedAt ? payload.updatedAt.getTime() : null,
        savedAt: Date.now()
      }));
    } catch (_) {}
  }

  function normalizeFeedItems(items) {
    const seen = new Set();
    return (items || []).filter((it) => {
      const title = cleanText(it && it.title);
      const url = String((it && it.url) || '').trim();
      if (!title || !url || !/^https?:\/\//i.test(url)) return false;
      const key = title.toLowerCase() + '|' + url.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).map((it) => ({
      title: cleanText(it.title),
      url: String(it.url).trim(),
      meta: cleanText(it.meta || '')
    }));
  }

  async function loadFeed(feedKey, options) {
    const feed = FEEDS[feedKey];
    if (!feed) return;
    const force = options && options.force;
    const cacheKey = feedKey + '::' + getFeedUrl(feed);
    const token = (loadTokens[feedKey] = (loadTokens[feedKey] || 0) + 1);

    // Batalkan request sebelumnya untuk feed yang sama agar switch/refresh tidak race.
    if (feedControllers[feedKey]) feedControllers[feedKey].abort();
    const controller = new AbortController();
    feedControllers[feedKey] = controller;

    if (!force && feedCache[cacheKey] && activeFeed === feedKey) {
      const cached = feedCache[cacheKey];
      renderFeedItems(cached.items);
      setFeedStatus(cached.status, cached.label);
      setFeedUpdated(cached.status === 'ok' ? cached.updatedAt : snapshotUpdatedText(getFeedPeriod(feed)));
      return;
    }
    if (!force && activeFeed === feedKey) {
      const cached = readSessionCache(cacheKey);
      if (cached && cached.status === 'ok') {
        const payload = {
          items: normalizeFeedItems(cached.items),
          status: 'ok',
          label: cached.label || 'Live',
          updatedAt: cached.updatedAt ? new Date(cached.updatedAt) : null
        };
        if (payload.items.length) {
          feedCache[cacheKey] = payload;
          renderFeedItems(payload.items);
          setFeedStatus(payload.status, payload.label);
          setFeedUpdated(payload.updatedAt);
          return;
        }
      }
    }

    if (activeFeed === feedKey) {
      setFeedStatus('loading', 'Memuat');
      renderFeedLoading();
      setFeedUpdated(null);
    }

    // Tampilkan snapshot lebih dulu bila live belum selesai dalam 1,2 detik.
    const previewItems = normalizeFeedItems(FALLBACK_TRENDS[feedKey] || []);
    const previewTimer = previewItems.length ? window.setTimeout(() => {
      if (token !== loadTokens[feedKey] || activeFeed !== feedKey) return;
      renderFeedItems(previewItems);
      setFeedStatus('loading', 'Memuat · snapshot');
      setFeedUpdated(snapshotUpdatedText(getFeedPeriod(feed)));
    }, 1200) : null;

    try {
      const targetUrl = getFeedUrl(feed);
      const responses = await fetchFeedText(targetUrl, controller.signal, !!feed.nativeCors);
      if (previewTimer) window.clearTimeout(previewTimer);
      if (token !== loadTokens[feedKey]) return;

      let items = [];
      let via = 'direct';
      for (const res of responses) {
        const parsed = normalizeFeedItems(safeParseFeed(feed, res.text));
        if (parsed.length >= 2) {
          items = parsed;
          via = res.via;
          break;
        }
        if (parsed.length && !items.length) {
          items = parsed;
          via = res.via;
        }
      }

      let status = 'ok';
      let label = via === 'direct' ? 'Live' : 'Live (proxy)';
      if (!items.length) {
        items = normalizeFeedItems(FALLBACK_TRENDS[feedKey] || []);
        status = items.length ? 'fallback' : 'error';
        label = items.length ? 'Snapshot' : 'Gagal';
      }
      const payload = { items, status, label, updatedAt: status === 'ok' ? new Date() : null };
      feedCache[cacheKey] = payload;
      if (status === 'ok') writeSessionCache(cacheKey, payload);

      if (activeFeed === feedKey) {
        if (items.length) renderFeedItems(items); else renderFeedError('Sumber tidak bisa dibaca saat ini.');
        setFeedStatus(status, label);
        setFeedUpdated(status === 'ok' ? payload.updatedAt : snapshotUpdatedText(getFeedPeriod(feed)));
      }
    } catch (err) {
      if (previewTimer) window.clearTimeout(previewTimer);
      if (token !== loadTokens[feedKey]) return;
      const items = normalizeFeedItems(FALLBACK_TRENDS[feedKey] || []);
      const payload = { items, status: items.length ? 'fallback' : 'error', label: items.length ? 'Snapshot' : 'Gagal', updatedAt: null };
      feedCache[cacheKey] = payload;
      if (activeFeed === feedKey) {
        if (items.length) renderFeedItems(items); else renderFeedError('Gagal memuat sumber ini.');
        setFeedStatus(payload.status, payload.label);
        setFeedUpdated(items.length ? snapshotUpdatedText(getFeedPeriod(feed)) : null);
      }
    }
  }

  function syncAndLoadActiveFeed(force) {
    syncFeedUI();
    return loadFeed(activeFeed, { force: !!force });
  }

  function initFeedTabs() {
    const tabs = document.getElementById('feedTabs');
    if (tabs) {
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.feed-tab');
        if (!btn) return;
        const key = btn.dataset.feed;
        if (!key || !FEEDS[key] || key === activeFeed) return;
        activeFeed = key;
        savePrefs();
        syncAndLoadActiveFeed(false);
      });

      tabs.addEventListener('keydown', (e) => {
        const buttons = Array.from(tabs.querySelectorAll('.feed-tab'));
        const idx = buttons.findIndex((b) => b.dataset.feed === activeFeed);
        if (idx === -1) return;
        let next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % buttons.length;
        if (e.key === 'ArrowLeft') next = (idx - 1 + buttons.length) % buttons.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = buttons.length - 1;
        if (next === null) return;
        e.preventDefault();
        const btn = buttons[next];
        activeFeed = btn.dataset.feed;
        savePrefs();
        syncAndLoadActiveFeed(false);
        btn.focus();
      });
    }

    const periodWrap = document.getElementById('feedPeriodTabs');
    if (periodWrap) {
      periodWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.period-tab');
        if (!btn) return;
        const period = btn.dataset.period;
        const feed = FEEDS[activeFeed];
        if (!feed || !feed.setPeriod || !period) return;
        if (getFeedPeriod(feed) === period) return;
        feed.setPeriod(period);
        savePrefs();
        syncAndLoadActiveFeed(true);
      });
    }
  }

  function initTrends() {
    refreshBtn.addEventListener('click', async () => {
      setRefreshLoading(true);
      try {
        await syncAndLoadActiveFeed(true);
      } finally {
        setRefreshLoading(false);
      }
    });
    initFeedTabs();
    syncAndLoadActiveFeed(false);
  }
  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function applyTheme(mode) {
    themeMode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', themeMode);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(themeMode === 'light'));
      btn.title = themeMode === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang';
    }
  }
  function initTheme() {
    const saved = themeMode;
    applyTheme(saved);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        applyTheme(themeMode === 'light' ? 'dark' : 'light');
        savePrefs();
      });
    }
  }

  function initHeaderShortcuts() {
    const langBtn = document.getElementById('headerStatLang');
    const catBtn = document.getElementById('headerStatCat');
    const srcBtn = document.getElementById('headerStatSrc');
    const chips = [langBtn, catBtn, srcBtn].filter(Boolean);
    const setActiveChip = (btn) => chips.forEach(c => c.classList.toggle('active', c === btn));
    const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); };
    if (langBtn) langBtn.addEventListener('click', () => {
      setActiveChip(langBtn);
      activeCategory = 'languages';
      savePrefs();
      render();
      document.querySelectorAll('#categoryTabs .tab').forEach(t => {
        const on = t.dataset.category === 'languages';
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      scrollTo('listing-heading');
    });
    if (catBtn) catBtn.addEventListener('click', () => { setActiveChip(catBtn); scrollTo('listing-heading'); searchInput?.focus(); });
    if (srcBtn) srcBtn.addEventListener('click', () => { setActiveChip(srcBtn); scrollTo('trends-heading'); });
  }

  function syncStats() {
    const langEl = document.getElementById('statLanguages');
    const catEl = document.getElementById('statCategories');
    const srcEl = document.getElementById('statSources');
    const langCount = Array.isArray(LANGUAGES) ? LANGUAGES.length : 0;
    const catCount = CATEGORY_META ? Object.keys(CATEGORY_META).length : 0;
    const srcCount = (typeof FEEDS !== 'undefined' && FEEDS) ? Object.keys(FEEDS).length : 0;
    if (langEl) langEl.textContent = String(langCount);
    if (catEl) catEl.textContent = String(catCount);
    if (srcEl && srcCount) srcEl.textContent = String(srcCount);
    const feedTabsCount = document.getElementById('feedTabsCount');
    if (feedTabsCount && srcCount) feedTabsCount.textContent = srcCount + ' sumber';

    const chips = Array.from(document.querySelectorAll('.header-chip'));
    if (chips[0]) chips[0].textContent = `${langCount} Bahasa`;
    if (chips[1]) chips[1].textContent = `${catCount} Kategori`;
    const hLang=document.getElementById('headerStatLang');
    const hCat=document.getElementById('headerStatCat');
    const hSrc=document.getElementById('headerStatSrc');
    if(hLang) hLang.textContent = `${langCount} Bahasa`;
    if(hCat) hCat.textContent = `${catCount} Kategori`;
    if(hSrc && srcCount) hSrc.textContent = `${srcCount} Sumber tren`;
  }

  function initViewControls() {
    if (viewGridBtn) {
      viewGridBtn.addEventListener('click', () => {
        if (viewMode === 'grid') return;
        viewMode = 'grid';
        savePrefs();
        render();
      });
    }
    if (viewTableBtn) {
      viewTableBtn.addEventListener('click', () => {
        if (viewMode === 'table') return;
        viewMode = 'table';
        savePrefs();
        render();
      });
    }
  }

  function getExportData() {
    const meta = CATEGORY_META[activeCategory] || { label: activeCategory };
    const filtered = LANGUAGES.filter(lang => matchesFilter(lang, activeCategory, searchQuery));
    return {
      generatedAt: new Date().toISOString(),
      category: activeCategory,
      label: meta.label,
      filter: searchQuery || null,
      total: filtered.length,
      items: filtered.map((lang) => {
        const base = { rank: lang.rank, language: lang.name, website: lang.site };
        if (activeCategory === 'languages') {
          base.snapshot = {
            runtime: (lang.runtimes || [])[0] || null,
            packageManager: (lang.packageManagers || [])[0] || null,
            buildTool: (lang.buildTools || [])[0] || null,
            webFramework: (lang.webFrameworks || [])[0] || null,
            orm: (lang.orms || [])[0] || null,
            database: (lang.databases || [])[0] || null,
            desktopFramework: (lang.desktopFrameworks || [])[0] || null,
            testing: (lang.testing || [])[0] || null,
            linterFormatter: (lang.linters || [])[0] || null,
            cicd: (lang.cicd || [])[0] || null,
            aiAgent: (lang.aiAgents || [])[0] || null,
            hostingDeploy: (lang.hostingDeploy || [])[0] || null,
            dashboard: (lang.dashboards || [])[0] || null
          };
        } else {
          base.list = getCategoryItems(lang, activeCategory);
        }
        return base;
      })
    };
  }

  function initExport() {
    if (!exportBtn) return;
    exportBtn.addEventListener('click', async () => {
      const data = getExportData();
      const json = JSON.stringify(data, null, 2);
      const filename = `mainstream-dev-${activeCategory}.json`;

      try {
        await navigator.clipboard.writeText(json);
        const original = exportBtn.innerHTML;
        exportBtn.innerHTML = '<span>Tersalin + Diunduh</span>';
        window.setTimeout(() => { exportBtn.innerHTML = original; }, 1400);
      } catch (_) {}

      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  function init() {
    loadPrefs();
    initTheme();
    initHeaderShortcuts();
    syncStats();
    initTabs();
    initSearch();
    initViewControls();
    initExport();
    // Apply active category from prefs to tab UI
    setActiveCategory(activeCategory);
    initTrends();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();





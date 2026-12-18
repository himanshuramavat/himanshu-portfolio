export const CASE_STUDIES = [
  {
    slug: "typo3-ai-foundation",
    workSlug: "ai-foundation-mcp",
    title: "TYPO3 AI Foundation (ns_t3af)",
    seoTitle: "TYPO3 AI Foundation (ns_t3af) Case Study – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/nitsan-technologies/ns_t3af",
    programmingLanguage: ["PHP", "TYPO3"],
    metaDescription:
      "Architecture of ns_t3af, the open-source TYPO3 AI Foundation centralizing AI providers, prompts, permissions, cost logs, and a 100+ tool MCP server.",
    category: "TYPO3 & AI Architecture",
    tags: ["TYPO3", "PHP", "Symfony AI", "MCP", "Open Source"],
    role: "Creator & Lead Developer at NITSAN",
    summary:
      "An open-source foundation extension for TYPO3 that centralizes AI provider integrations, prompt configuration, backend permissions, cost monitoring, request logs, and an integrated MCP server.",
    overview: [
      "Modern CMS AI products often duplicate API client setup, prompt management, logging, and permission checks across separate extensions. AI Foundation (ns_t3af) was designed as a unified base layer for T3Planet's TYPO3 AI ecosystem.",
      "Built in PHP on TYPO3 and Symfony AI bridges, it provides one consistent infrastructure layer published on GitHub, Packagist, and the TYPO3 Extension Repository."
    ],
    problemStatement:
      "Building multiple standalone AI extensions in TYPO3 leads to fragmented API credentials, inconsistent backend permission enforcement, duplicated streaming implementations, and no centralized visibility into token usage or costs.",
    technicalChallenge:
      "Supporting multiple LLM vendors (OpenAI, Claude, Gemini, Mistral, Ollama) behind a clean abstraction while respecting TYPO3 backend user permissions, workspace contexts, and streaming UI requirements.",
    architecture: [
      "Centralized provider registry connecting external LLM APIs via Symfony AI provider bridges.",
      "Shared prompt, permission, cost tracking, and audit logging services consumed by downstream extensions.",
      "Integrated Model Context Protocol (MCP) server exposing 100+ TYPO3 tools scoped to backend user permissions.",
      "Distributed via Composer (Packagist: nitsan/ns-t3af) and the TYPO3 Extension Repository (ns_t3af)."
    ],
    contribution: [
      "Designed and built the open-source ns_t3af architecture from the ground up at NITSAN.",
      "Implemented provider abstraction, backend permissions, prompt/cost logging, and the built-in MCP server.",
      "Maintained package releases across GitHub, Packagist, and TYPO3 TER."
    ],
    outcomes: [
      "Adopted as the shared core powering the T3Planet AI extension suite for TYPO3.",
      "Published openly on GitHub, Packagist (nitsan/ns-t3af), and TYPO3 TER (ns_t3af).",
      "Exposes 100+ permission-aware MCP tools for AI agents inside TYPO3."
    ],
    links: {
      github: "https://github.com/nitsan-technologies/ns_t3af",
      packagist: "https://packagist.org/packages/nitsan/ns-t3af",
      ter: "https://extensions.typo3.org/extension/ns_t3af"
    },
    relatedSlugs: ["typo3-mcp-server", "t3ai-typo3-extension", "symfony-ai-integration"]
  },
  {
    slug: "typo3-mcp-server",
    workSlug: "ai-foundation-mcp",
    title: "TYPO3 MCP Server (100+ Tools)",
    seoTitle: "TYPO3 MCP Server Tool Architecture – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/nitsan-technologies/ns_t3af",
    programmingLanguage: ["PHP", "TYPO3"],
    metaDescription:
      "How Himanshu Ramavat built an integrated Model Context Protocol (MCP) server for TYPO3 offering 100+ tools within backend user permissions.",
    category: "AI Agents & MCP",
    tags: ["MCP", "TYPO3", "PHP", "Claude", "Backend Permissions"],
    role: "Creator & Backend Architect at NITSAN",
    summary:
      "A Model Context Protocol (MCP) server integrated inside TYPO3 AI Foundation enabling AI agents such as Claude to inspect and operate within TYPO3 safely under backend permissions.",
    overview: [
      "AI coding and content agents become significantly more useful when they can interact directly with CMS structures rather than relying on manual copy-paste.",
      "As part of AI Foundation (ns_t3af), I built an integrated MCP server exposing more than 100 structured tools for TYPO3."
    ],
    problemStatement:
      "Giving external AI agents direct access to a CMS backend introduces severe authorization and data-integrity risks if operations bypass TYPO3's native backend access controls.",
    technicalChallenge:
      "Designing a wide tool surface (100+ discrete CMS actions) with predictable schemas while enforcing the authenticated TYPO3 backend user's exact permissions on every tool invocation.",
    architecture: [
      "Embedded directly inside the ns_t3af TYPO3 foundation layer to reuse provider, logging, and permission services.",
      "Structured MCP tool definitions mapped cleanly to TYPO3 backend operations and CMS data structures.",
      "Per-request authorization checks bound to TYPO3 backend user permissions so agents only perform permitted actions."
    ],
    contribution: [
      "Architected the TYPO3 MCP server inside ns_t3af.",
      "Built and organized 100+ permission-scoped tools usable by MCP clients such as Claude.",
      "Integrated request logging and safety guardrails within TYPO3 backend permissions."
    ],
    outcomes: [
      "Delivers 100+ TYPO3 tools through a unified MCP interface inside ns_t3af.",
      "Enables AI assistants like Claude to work inside TYPO3 within configured backend permissions."
    ],
    links: {
      github: "https://github.com/nitsan-technologies/ns_t3af",
      packagist: "https://packagist.org/packages/nitsan/ns-t3af",
      ter: "https://extensions.typo3.org/extension/ns_t3af"
    },
    relatedSlugs: ["typo3-ai-foundation", "symfony-ai-integration", "t3ai-typo3-extension"]
  },
  {
    slug: "t3ai-typo3-extension",
    workSlug: "t3planet-ai-t3ai",
    title: "T3Planet AI Product Line (T3AI)",
    seoTitle: "T3AI TYPO3 Extension Case Study – Himanshu Ramavat",
    metaDescription:
      "Case study on T3AI and T3Planet's TYPO3 AI extension suite built by Himanshu Ramavat for writing, SEO, image generation, localization, and chatbots.",
    category: "TYPO3 AI Product Engineering",
    tags: ["TYPO3", "PHP", "OpenAI", "Claude", "Gemini", "SSE"],
    role: "Main Developer at NITSAN / T3Planet",
    summary:
      "Lead backend and integration development across T3Planet's commercial TYPO3 AI extensions, centered on T3AI for writing, SEO metadata, image generation, and page translation.",
    overview: [
      "T3AI is T3Planet's flagship AI assistant extension for TYPO3 editors and agencies, alongside companion AI tools covering chatbots, site search, accessibility, localization, and extension scaffolding.",
      "Built on top of AI Foundation (ns_t3af), the suite brings real-time AI workflows directly into the TYPO3 backend."
    ],
    problemStatement:
      "TYPO3 content teams and agencies manage multi-language pages, SEO metadata, and media assets manually, often switching between external AI tools and the CMS backend.",
    technicalChallenge:
      "Delivering responsive real-time generation (via SSE streaming), multi-provider model selection, and clean TYPO3 backend UX across writing, translation, SEO, and media workflows.",
    architecture: [
      "Built atop AI Foundation (ns_t3af) for centralized API keys, prompts, permissions, and cost logs.",
      "Real-time Server-Sent Events (SSE) streaming for fluid text generation in TYPO3 backend modules.",
      "Multi-provider AI support spanning OpenAI, Claude, and Gemini workflows."
    ],
    contribution: [
      "Served as main developer of the T3Planet AI extensions for TYPO3, leading implementation on T3AI.",
      "Built backend features for AI writing, SEO generation, image generation, page translation, chatbot, search, accessibility, and localization."
    ],
    outcomes: [
      "Production TYPO3 AI extension suite published on T3Planet and the TYPO3 Extension Repository (ns_t3ai).",
      "Public commit history available on GitHub for ns_t3ai."
    ],
    links: {
      github: "https://github.com/nitsan-technologies/ns_t3ai/commits?author=HimanshuRamavat07",
      live: "https://t3planet.de/en/t3ai-typo3-extension",
      ter: "https://extensions.typo3.org/extension/ns_t3ai"
    },
    relatedSlugs: ["typo3-ai-foundation", "symfony-ai-integration", "typo3-mcp-server"]
  },
  {
    slug: "symfony-ai-integration",
    workSlug: "ai-foundation-mcp",
    title: "Symfony AI Provider Integration & Streaming",
    seoTitle: "Symfony AI Provider Bridges in TYPO3 – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/nitsan-technologies/ns_t3af",
    programmingLanguage: ["PHP", "Symfony"],
    metaDescription:
      "How Himanshu Ramavat integrated OpenAI, Claude, Gemini, Mistral, and Ollama into TYPO3 using Symfony AI provider bridges and SSE streaming.",
    category: "Backend AI Infrastructure",
    tags: ["Symfony AI", "PHP", "OpenAI", "Claude", "Gemini", "SSE Streaming"],
    role: "Backend Engineer at NITSAN",
    summary:
      "Unified multi-provider LLM integration connecting OpenAI, Claude, Gemini, Mistral, and Ollama to TYPO3 via Symfony AI provider bridges with Server-Sent Events (SSE) streaming.",
    overview: [
      "Because TYPO3 sits on Symfony components, Symfony AI provider bridges provide a natural architectural fit for normalizing requests across multiple LLM APIs.",
      "I implemented this bridge layer to connect OpenAI, Claude, and Gemini (alongside Mistral and Ollama support) with streaming responses back to TYPO3 backend interfaces."
    ],
    problemStatement:
      "Hardcoding application logic to a single LLM vendor SDK creates lock-in, inconsistent error handling, and fragile upgrades whenever model providers change APIs.",
    technicalChallenge:
      "Maintaining uniform request/response handling and low-latency token streaming (SSE) across heterogeneous AI providers inside a PHP / TYPO3 request lifecycle.",
    architecture: [
      "Symfony AI provider bridge abstraction decoupling TYPO3 feature modules from individual vendor SDKs.",
      "SSE streaming pipeline pushing incremental model output smoothly to TYPO3 backend interfaces.",
      "Centralized logging, cost accounting, and permission enforcement via AI Foundation (ns_t3af)."
    ],
    contribution: [
      "Connected OpenAI, Claude, and Gemini APIs using Symfony AI provider bridges.",
      "Implemented streaming responses (SSE) and centralized logging/cost tracking across providers."
    ],
    outcomes: [
      "Powers multi-provider AI capabilities inside AI Foundation (ns_t3af) and the T3Planet AI product line.",
      "Allows TYPO3 teams to switch between OpenAI, Claude, Gemini, Mistral, and Ollama models without rewriting backend workflows."
    ],
    links: {
      github: "https://github.com/nitsan-technologies/ns_t3af",
      packagist: "https://packagist.org/packages/nitsan/ns-t3af"
    },
    relatedSlugs: ["typo3-ai-foundation", "t3ai-typo3-extension", "typo3-mcp-server"]
  },
  {
    slug: "t3-datatable",
    workSlug: "t3-datatable",
    title: "T3 DataTable (t3_datatable)",
    seoTitle: "T3 DataTable TYPO3 Backend Grid Extension – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/himanshuramavat/t3_datatable",
    programmingLanguage: ["PHP", "JavaScript", "TYPO3"],
    metaDescription:
      "T3 DataTable is an open-source TYPO3 extension by Himanshu Ramavat providing reusable server-side AJAX data grids with search, sorting, and pagination.",
    category: "Open-Source TYPO3 Extension",
    tags: ["TYPO3", "PHP", "JavaScript", "AJAX", "Fluid"],
    role: "Author & Maintainer",
    summary:
      "A reusable server-side data grid extension for TYPO3 backend modules with search, sorting, pagination, and clean AJAX endpoints—published on Packagist, TER, and official TYPO3 docs.",
    overview: [
      "Custom TYPO3 backend modules repeatedly need fast, searchable, paginated tables for logs, records, and administrative data.",
      "T3 DataTable packages server-side pagination, sorting, search, and AJAX endpoints into a reusable TYPO3 extension with official TYPO3 documentation."
    ],
    problemStatement:
      "Rendering large backend record sets in Fluid templates without server-side pagination and sorting slows down backend modules and forces repetitive boilerplate in every extension.",
    technicalChallenge:
      "Providing clean TYPO3 backend AJAX endpoints and reusable configuration so multiple TYPO3 extensions can adopt consistent server-side tables cleanly.",
    architecture: [
      "Server-side PHP query handling in TYPO3 for search filtering, sorting, and pagination.",
      "Structured AJAX endpoints paired with a lightweight JavaScript frontend layer.",
      "Documented via Sphinx/TYPO3 documentation and published as Composer package hrr/t3-datatable."
    ],
    contribution: [
      "Created the extension, PHP backend grid handlers, AJAX endpoints, and JavaScript integration.",
      "Authored official TYPO3 documentation and published releases to GitHub, Packagist, and TYPO3 TER."
    ],
    outcomes: [
      "Published on GitHub, Packagist (hrr/t3-datatable), TYPO3 TER (t3_datatable), and docs.typo3.org."
    ],
    links: {
      github: "https://github.com/himanshuramavat/t3_datatable",
      live: "https://docs.typo3.org/p/hrr/t3-datatable/main/en-us/",
      packagist: "https://packagist.org/packages/hrr/t3-datatable",
      ter: "https://extensions.typo3.org/extension/t3_datatable"
    },
    relatedSlugs: ["typo3-ai-foundation", "typo3-migrations-upgrades", "php-ci-docker-image"]
  },
  {
    slug: "php-ci-docker-image",
    workSlug: "php-ci",
    title: "php-ci Reusable Docker Image",
    seoTitle: "php-ci Docker Image for PHP CI/CD – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/himanshuramavat/php-ci",
    programmingLanguage: ["Dockerfile", "PHP"],
    metaDescription:
      "A reusable PHP Docker image with Composer and CI tooling built by Himanshu Ramavat for consistent GitHub Actions and GitLab CI pipelines.",
    category: "DevOps & CI Tooling",
    tags: ["Docker", "PHP", "Composer", "GitHub Actions", "GitLab CI"],
    role: "Creator & Maintainer",
    summary:
      "A dedicated Docker image pre-configured with PHP, Composer, and CI utilities to standardize build, lint, and test pipelines across GitHub Actions and GitLab CI.",
    overview: [
      "Setting up PHP extensions, Composer, and CI dependencies from scratch in every workflow run adds maintenance drift and slower pipeline setup across repositories.",
      "php-ci packages a standardized PHP CI environment published to Docker Hub alongside dedicated documentation."
    ],
    problemStatement:
      "Maintaining identical PHP versions, extensions, and Composer tooling separately across GitHub Actions and GitLab CI pipelines causes duplicated configuration and inconsistent build environments.",
    technicalChallenge:
      "Keeping the container image reproducible, well-documented, and portable across both GitHub Actions and GitLab CI runners.",
    architecture: [
      "Dockerized PHP + Composer runtime preloaded with standard CI tooling.",
      "Published as himanshuramavat/php-ci on Docker Hub with usage documentation hosted on GitHub Pages."
    ],
    contribution: [
      "Built the Dockerfile, automated image distribution to Docker Hub, and wrote pipeline documentation."
    ],
    outcomes: [
      "Published openly on GitHub, Docker Hub (himanshuramavat/php-ci), and GitHub Pages documentation."
    ],
    links: {
      github: "https://github.com/himanshuramavat/php-ci",
      live: "https://himanshuramavat.github.io/php-ci-docs/",
      docker: "https://hub.docker.com/r/himanshuramavat/php-ci"
    },
    relatedSlugs: ["t3-datatable", "typo3-migrations-upgrades", "typo3-ai-foundation"]
  },
  {
    slug: "typo3-migrations-upgrades",
    workSlug: "typo3-core",
    title: "20+ TYPO3 Upgrades & Core Contributions",
    seoTitle: "TYPO3 Upgrades & Core Contributions – Himanshu Ramavat",
    metaDescription:
      "Experience across 20+ small-to-enterprise TYPO3 upgrade and migration deliveries plus upstream TYPO3 Core open-source contributions.",
    category: "TYPO3 Upgrades & Open Source",
    tags: ["TYPO3", "PHP", "Fluid", "TypoScript", "Migrations"],
    role: "TYPO3 Developer & Core Contributor",
    summary:
      "Delivered 20+ TYPO3 version upgrade and migration projects ranging from small websites to large-scale platforms, alongside upstream contributions to TYPO3 Core.",
    overview: [
      "Long-lived TYPO3 installations accumulate custom extensions, TypoScript configurations, Fluid templates, and deprecated core APIs that must be modernized safely across major TYPO3 releases.",
      "Across 4+ years at NITSAN, I have delivered over 20 upgrade and migration projects while contributing fixes upstream to TYPO3 Core."
    ],
    problemStatement:
      "Major TYPO3 upgrades break legacy PHP signatures, TCA definitions, TypoScript syntax, and custom extension APIs—requiring disciplined auditing and migration so production sites stay stable.",
    technicalChallenge:
      "Upgrading custom extensions, Fluid templates, and backend integrations safely across platforms ranging from compact business sites to complex multi-extension installations.",
    architecture: [
      "Systematic audit of custom PHP extensions, TCA configurations, Fluid templates, and TypoScript.",
      "Incremental refactoring to current TYPO3 Core APIs, Symfony DI patterns, and supported PHP runtimes.",
      "Upstream collaboration and patch submission to TYPO3 Core."
    ],
    contribution: [
      "Executed 20+ TYPO3 upgrade and migration projects from small websites to large-scale platforms.",
      "Submitted accepted commits upstream to TYPO3 Core."
    ],
    outcomes: [
      "20+ TYPO3 upgrade and migration deliveries completed.",
      "Recognized upstream contributor in the TYPO3 Core repository."
    ],
    links: {
      github: "https://github.com/TYPO3/typo3/commits?author=HimanshuRamavat07",
      live: "https://typo3.org"
    },
    relatedSlugs: ["t3-datatable", "typo3-ai-foundation", "php-ci-docker-image"]
  },
  {
    slug: "ai-daily-intelligence",
    workSlug: "ai-daily",
    title: "AI Daily Intelligence",
    seoTitle: "AI Daily Intelligence Case Study – Himanshu Ramavat",
    schemaType: "SoftwareSourceCode",
    codeRepository: "https://github.com/HimanshuRamavat07/HimanshuRamavat07",
    programmingLanguage: ["Python", "JavaScript", "HTML", "CSS"],
    metaDescription:
      "How Himanshu Ramavat built AI Daily Intelligence, an automated AI briefing journal assembled with Python, GitHub Actions, GitHub Pages, and RSS.",
    category: "AI Automation & Static Publishing",
    tags: ["Python", "GitHub Actions", "GitHub Pages", "Cursor AI", "Vanilla JS", "RSS 2.0"],
    role: "Creator & Maintainer",
    summary:
      "An automated daily AI briefing site covering frontier AI releases, agents, developer tools, research papers, infrastructure, and security disclosures—assembled with Python and published to GitHub Pages with an archive, ⌘K search, and RSS 2.0 feed.",
    overview: [
      "AI Daily Intelligence (aidaily.is-a.bot) is a personal automated technical journal that publishes daily AI-drafted briefings across standardized topic sections including AI, Software & Development, Startups, and Technology.",
      "Rather than maintaining a database-backed CMS, the entire publishing pipeline runs through Python build scripts, GitHub Actions, and static deployment on GitHub Pages—supporting fast page loads, a searchable archive, dark/light theme toggling, and RSS 2.0 syndication."
    ],
    problemStatement:
      "Keeping up with daily AI model releases, research papers, tooling updates, and policy or security disclosures across scattered sources takes significant manual curation and reading time.",
    technicalChallenge:
      "Turning AI-drafted daily summaries into a consistent, searchable static publication with automated metadata injection, table-of-contents generation, search indexing, and human review before publishing.",
    architecture: [
      "Topic Discovery: An AI agent scans public releases, research papers, and developer announcements daily.",
      "AI Drafting: Briefings are drafted across standardized topic sections covering the prior 24 hours.",
      "Python Assembly: Scripts inject page metadata, table of contents, search index records (search-data.js), RSS 2.0 feed entries, and styling.",
      "Merge & Deploy: Human-reviewed briefings publish statically to GitHub Pages via GitHub Actions once merged.",
      "Frontend UX: Zero-framework Vanilla JS powers the ⌘K search overlay, year/month/topic archive filtering, and color theme toggle."
    ],
    contribution: [
      "Built the automated briefing pipeline, Python assembly scripts, and GitHub Pages publishing workflow.",
      "Implemented the static editorial UI, archive filters (year, month, topic), ⌘K search overlay, RSS 2.0 feed, and light/dark theme switching.",
      "Configured custom .is-a.bot domain deployment and owner-reviewed merge publishing cadence."
    ],
    outcomes: [
      "Published 99 daily briefings in the searchable static archive (as of December 18, 2026).",
      "Live at aidaily.is-a.bot with RSS 2.0 syndication and full source hosted on GitHub.",
      "Transparently notes that AI drafts the text without automated fact-checking; briefings go live after owner merge."
    ],
    links: {
      github: "https://github.com/HimanshuRamavat07/HimanshuRamavat07",
      live: "https://aidaily.is-a.bot/"
    },
    relatedSlugs: ["php-ci-docker-image", "typo3-ai-foundation", "typo3-mcp-server"]
  }
];

export const CASE_STUDIES_BY_SLUG = Object.fromEntries(
  CASE_STUDIES.map((study) => [study.slug, study])
);

export const PRIMARY_CASE_STUDY_BY_WORK_SLUG = {
  "ai-foundation-mcp": "/projects/typo3-ai-foundation",
  "t3planet-ai-t3ai": "/projects/t3ai-typo3-extension",
  "t3-datatable": "/projects/t3-datatable",
  "php-ci": "/projects/php-ci-docker-image",
  "typo3-core": "/projects/typo3-migrations-upgrades",
  "ai-daily": "/projects/ai-daily-intelligence",
};

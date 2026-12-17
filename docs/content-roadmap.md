# Technical Content Roadmap — Himanshu Ramavat

Proposed engineering articles grounded strictly in production work and open-source repositories. Publish only after drafting full technical walkthroughs with real code snippets and verified steps (no generic auto-generated posts).

1. **Building an MCP Server for TYPO3**
   - Source experience: `ns_t3af` built-in MCP server (100+ tools).
   - Focus: Exposing TYPO3 CMS tools to MCP clients like Claude while enforcing backend user permissions and request logging.
   - Internal link targets: `/projects/typo3-mcp-server`, `/projects/typo3-ai-foundation`, `/about#skills`.

2. **Integrating OpenAI with TYPO3**
   - Source experience: `T3AI` (`ns_t3ai`) & `AI Foundation` (`ns_t3af`).
   - Focus: Backend writing assistance, SEO generation, image generation, page translation, and SSE streaming in TYPO3 backend modules.
   - Internal link targets: `/projects/t3ai-typo3-extension`, `/projects/typo3-ai-foundation`.

3. **Symfony AI Provider Integration in PHP Applications**
   - Source experience: Multi-provider bridges connecting OpenAI, Claude, Gemini, Mistral, and Ollama with SSE streaming.
   - Focus: Abstracting provider SDK differences behind Symfony AI bridges cleanly inside TYPO3 / Symfony services.
   - Internal link targets: `/projects/symfony-ai-integration`, `/about#skills`.

4. **TYPO3 v13 to v14 Migration Experience**
   - Source experience: 20+ real-world TYPO3 upgrades and migrations plus TYPO3 Core contributions.
   - Focus: Auditing custom extensions, TCA, Fluid templates, and TypoScript deprecations across small-to-enterprise sites.
   - Internal link targets: `/projects/typo3-migrations-upgrades`, `/experience`.

5. **Building Reusable PHP Docker CI Images (`php-ci`)**
   - Source experience: `himanshuramavat/php-ci` on GitHub & Docker Hub.
   - Focus: Packaging PHP, Composer, and CI utilities into one image shared across GitHub Actions and GitLab CI.
   - Internal link targets: `/projects/php-ci-docker-image`, `/projects`.

6. **Managing Multiple AI Providers, Prompts, Costs & Permissions in TYPO3**
   - Source experience: Centralized architecture of `ns_t3af`.
   - Focus: Separating provider configuration, prompt management, token/cost logging, and backend permissions from feature extensions.
   - Internal link targets: `/projects/typo3-ai-foundation`, `/projects/t3ai-typo3-extension`.

7. **Building Custom TYPO3 Backend Modules with Server-Side Data Grids**
   - Source experience: `t3_datatable` (`hrr/t3-datatable` on Packagist, TER, and `docs.typo3.org`).
   - Focus: Implementing AJAX pagination, search, and sorting cleanly in TYPO3 backend modules.
   - Internal link targets: `/projects/t3-datatable`, `/projects`.

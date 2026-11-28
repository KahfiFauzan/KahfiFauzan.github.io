# Portfolio review — 28 November 2026 (Asia/Jakarta)

Scope: public GitHub Pages portfolio at https://kahfifauzan.github.io/ and the 8 featured case studies.

## Date conventions

- **Project period** means when the work was described as taking place (or the year of the documented academic/personal project).
- **Repository created** is the GitHub API created_at timestamp and is **not necessarily the date coding began**.
- **Last code update** is the GitHub API pushed_at timestamp; uploading/re-uploading a project can make this look recent even if the work is older.
- Exact starting months are intentionally not shown if there is no evidence for them.

### Evidence used

| Project | Displayed project period | Evidence / limitation |
| --- | --- | --- |
| SIAKANG | 2026 thesis | 2026 graduation cycle in the portfolio; exact original development month unavailable |
| Fallout & Pelurusan | Started Jun 2025 (Jun–Aug internship) | Internship dates in portfolio/CV; user confirms original repository was deleted and current repo re-uploaded 27 Nov 2026 |
| Village Letter Monitoring | 2025–2026 | Existing portfolio capstone dated Dec 2025–Jan 2026; repo created 17 Nov 2025 |
| ListNote | 2026 | GitHub repo created 27 Nov 2026; actual start month not documented |
| MoneyFlow | 2026 | GitHub repo created 27 Nov 2026; actual start month not documented |
| TicketMaster / Project IAE | 2025 | GitHub repo created 14 Jun 2025 |
| Rexxaz Assistant v13 | 2026 | 2026 implementation described in current portfolio; exact first start not verified |
| DALANG | 2025–2026 | GitHub repo created 8 Apr 2025, continued work in Nov 2026 |

All API dates displayed in the live feed use Asia/Jakarta (WIB); ISO GitHub timestamps are converted in JavaScript.

## Static page checks

- 8 curated projects have period labels visible in their cards and case studies.
- KP Telkom explicitly distinguishes its June 2025 development start from the November 2026 recreation of its GitHub repository.
- Removed the Skills/Capabilities section and its navigation link from the public web page, as requested; individual project tags remain.
- No section titled Getting Started existed in the public portfolio page inspected.
- Asset references in HTML and JavaScript were compared to the repository tree; all 44 referenced local assets existed as of this review.
- The existing navy-blue theme, career section, certificate gallery, interactive demos, CV link, and contact links remain intact.
- Added SEO meta description; previous page did not provide one.
- The public GitHub feed automatically fetches created_at and pushed_at and marks them with separate captions.
- No GitHub token is used in the browser. Rate-limited API requests fall back to cached or curated items.
- DALANG's QR is explicitly a payment simulation; no live checkout is advertised.
- A full real-browser/visual test was not performed in this review. Verify mobile layout and live GitHub API in a browser after GitHub Pages deploys.

## Future maintenance

Update curated project period descriptions only after checking actual source information. GitHub metadata is updated automatically; the written case studies are intentionally not rewritten by an API. A new public repository appears in the live feed after API refresh but is not automatically promoted into the eight featured case studies.

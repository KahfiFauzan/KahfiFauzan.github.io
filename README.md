# Kahfi Fauzan Habibi — Portfolio

**IT Business Analyst · Certified Enterprise Architect (BNSP) · Software Developer**

Information Systems graduate, Telkom University (2026) · GPA 3.61/4.00.

[![Live portfolio](https://img.shields.io/badge/Live%20Portfolio-123D82?style=for-the-badge&logo=githubpages&logoColor=white)](https://kahfifauzan.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/KahfiFauzan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/kahfifauzanh)

## About

A personal portfolio connecting business analysis, enterprise architecture, software development and application integration. The website includes nine curated project case studies (including DALANG), interactive browser previews, certifications, experience, education, and a live public GitHub activity feed.

**[Explore the live portfolio →](https://kahfifauzan.github.io/)**

## Selected projects

| Project | Period of work | Focus | Source |
| --- | --- | --- | --- |
| SIAKANG | 2026 (thesis) | Enterprise architecture, TOGAF ADM 10, flood preparedness | [Case study](https://kahfifauzan.github.io/#work) |
| Fallout & Pelurusan | Started Jun 2025 (internship) | Laravel reporting, Telegram Bot API | [Repository](https://github.com/KahfiFauzan/KP-Telkom2025) |
| Village Letter Monitoring | 2025–2026 (capstone) | Business processes, administrative dashboard | [Repository](https://github.com/KahfiFauzan/monitoringsurat) |
| ListNote | 2026 (development) | Flutter, Firebase, notes and task management | [Repository](https://github.com/KahfiFauzan/ListNote) |
| MoneyFlow | 2026 (development) | Flutter, Firebase, personal finance analytics | [Repository](https://github.com/KahfiFauzan/MoneyFlow) |
| TicketMaster — Project IAE | 2025 (academic project) | Python, Flask, GraphQL, microservices | [Repository](https://github.com/KahfiFauzan/Project-IAE) |
| Rexxaz Assistant v13 | 2026 (AI project) | JavaScript, Cloudflare Workers/KV, multi-provider AI and API integration | [Case study](https://kahfifauzan.github.io/#work) |
| Infranexia KML Incident Assistant | Jul–Aug 2025 (internship prototype) | Node.js Telegram bot, telecom asset locations, cable-distance estimates, KML and CSV RAB | [Source](https://github.com/KahfiFauzan/BotKML) |
| DALANG — Daur Ulang Marketplace | 2025–2026 (team project) | Laravel, MySQL, recycled-product catalog and customer ordering, simulated QR checkout | [Repository](https://github.com/KahfiFauzan/DALANG_TIM_343_SI4610) |

**KP Telkom repository history:** Fallout & Pelurusan development started in **June 2025**, during the June–August 2025 Infranexia internship. The earlier GitHub repository was deleted and the current `KP-Telkom2025` repository was re-uploaded on **27 November 2026**. The GitHub-created date reflects this later repository, not the start of the work.

The public web portfolio omits its separate Skills/Capabilities section; technical skills are still visible on relevant project case studies.

## Portfolio stack

HTML5, CSS3, vanilla JavaScript and GitHub Pages. No backend is required to open the portfolio.

The **Latest code & repositories** section fetches public repositories from the GitHub REST API without an API key. It shows **repository creation date** and **last pushed code date** separately, formatted in Asia/Jakarta time (WIB). GitHub creation may be much later than real-world work, so the curated project timeline above is independent. The feed refreshes when visitors open the page, with a 20-minute browser cache and automatic rechecks while the tab stays open. On API errors or rate limits it shows previously cached results or selected fallback links. No private repositories are fetched. Curated project descriptions/screenshots are deliberately maintained manually; commits to the public repositories update the activity feed, but do not rewrite their case studies. GitHub Pages publishes this static portfolio automatically from `main`.

Interactive previews use fictional data and simulated responses, not live production services, native Flutter builds or real AI/API requests. The DALANG feature overview is not a deployed checkout, and its QR demonstration is not a real payment. Source repositories and Figma links are provided where available. Rexxaz Worker code, credentials and owner IDs are not included.

## Local development

```bash
git clone https://github.com/KahfiFauzan/KahfiFauzan.github.io.git
cd KahfiFauzan.github.io
python -m http.server 8000
```

Open http://localhost:8000. The site is deployed from the root of the main branch via GitHub Pages; keep the existing asset paths unchanged.

## Contact

- Portfolio: https://kahfifauzan.github.io/
- GitHub: https://github.com/KahfiFauzan
- LinkedIn: https://linkedin.com/in/kahfifauzanh

Original career photographs, research diagrams and credential documents are included for portfolio purposes. Review permission and personal information before redistributing those assets.



## Infranexia KML Incident Assistant — limitations

This is a source-grounded **internship prototype**, not production mapping or automated incident detection. The interactive portfolio viewer draws synthetic ODC/ODP labels and cable waypoints, demonstrates the impact of adding route points on estimated Haversine distances, and exports fictional KML placemarks. The original code uses Geoapify's OSM-bright static-map style; it does **not** automatically find the nearest real ODP/ODC or compute true cable lengths. The repository URL remains BotKML for link compatibility.

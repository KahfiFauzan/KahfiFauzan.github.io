/*
 * Project development periods versus GitHub upload dates.
 * Periods below come from existing case studies, documented internships,
 * academic milestones and available repository history. Unknown start
 * months intentionally remain unspecified instead of being invented.
 * Loaded after DALANG so all eight curated project objects exist.
 */
(function () {
    'use strict';

    const periods = [
        {
            label: '2026 · Undergraduate thesis',
            detail: 'Undergraduate thesis associated with the 2026 graduation cycle. The exact month when research began is not established by the portfolio.'
        },
        {
            label: 'Started Jun 2025 · Internship',
            detail: 'Work on the KP Telkom Fallout & Pelurusan reporting system began in June 2025 during the Infranexia internship (June–August 2025). The earlier GitHub repository was deleted, and the current repository was re-uploaded on 27 November 2026. This GitHub creation date is not the project start date.'
        },
        {
            label: '2025–2026 · Capstone',
            detail: 'The existing project overview describes a December 2025–January 2026 capstone. The public repository was already created on 17 November 2025.'
        },
        {
            label: '2026 · Mobile app development',
            detail: 'ListNote development is documented in 2026. Its public GitHub repository was created on 27 November 2026; the precise first day of development is not independently documented.'
        },
        {
            label: '2026 · Mobile app development',
            detail: 'MoneyFlow is a 2026 Flutter project. Its public GitHub repository was created on 27 November 2026. This upload date should not be presented as the original project start.'
        },
        {
            label: '2025 · Academic integration',
            detail: 'Academic integration project. Its public GitHub repository dates to 14 June 2025, with Python microservices and a GraphQL gateway.'
        },
        {
            label: '2026 · AI automation',
            detail: 'Rexxaz Assistant v13 is documented as a 2026 personal automation project. The original start month and any earlier versions are not independently established here.'
        },
        {
            label: '2025–2026 · Team web project',
            detail: 'DALANG has a GitHub repository dating to 8 April 2025 and continued Laravel work through November 2026. Repository creation and subsequent code updates are different milestones.'
        }
    ];

    if (!Array.isArray(window.projects) && typeof projects === 'undefined') return;
    const curated = typeof projects !== 'undefined' ? projects : window.projects;
    if (!Array.isArray(curated)) return;

    curated.forEach(function (project, index) {
        const period = periods[index];
        if (!period) return;
        project.projectPeriod = period.label;
        project.projectPeriodDetail = period.detail;
    });

    document.querySelectorAll('#projectCards .project').forEach(function (card, index) {
        const project = curated[index];
        if (!project || !project.projectPeriod) return;

        const title = card.querySelector('.project-body h3');
        if (!title) return;

        const date = document.createElement('div');
        date.className = 'project-period';
        const clock = document.createElement('span');
        clock.className = 'project-period-dot';
        clock.setAttribute('aria-hidden', 'true');
        clock.textContent = '◷';

        const label = document.createElement('span');
        label.textContent = project.projectPeriod;
        date.append(clock, label);
        title.insertAdjacentElement('afterend', date);
    });

    const previousRenderCase = renderCase;
    renderCase = function () {
        previousRenderCase();
        const project = curated[current];
        if (!project || !project.projectPeriod) return;

        const caseTitle = content.querySelector('.case h2');
        if (!caseTitle) return;

        const period = document.createElement('div');
        period.className = 'case-project-period';
        const lead = document.createElement('strong');
        lead.textContent = 'Project period: ';
        const value = document.createElement('span');
        value.textContent = project.projectPeriod;
        period.append(lead, value);
        caseTitle.insertAdjacentElement('afterend', period);

        if (project.projectPeriodDetail) {
            const explanation = document.createElement('p');
            explanation.className = 'case-period-context';
            explanation.textContent = project.projectPeriodDetail;
            period.insertAdjacentElement('afterend', explanation);
        }
    };

    const projectTotal = document.getElementById('featuredProjectTotal');
    if (projectTotal) projectTotal.textContent = String(curated.length).padStart(2, '0');
})();

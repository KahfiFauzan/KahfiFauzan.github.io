/* Automatic GitHub public repository metadata (no API token required).
 * "Repo created" is NOT a project's development start. "Last code update"
 * is the GitHub push time. Dates are presented in Asia/Jakarta (WIB).
 */
(function () {
    'use strict';

    const user = 'KahfiFauzan';
    const list = document.getElementById('githubRepoCards');
    const status = document.getElementById('githubSyncStatus');
    if (!list || !status) return;

    const cacheKey = 'kahfi-portfolio-github-dates-v2';
    const cacheDuration = 20 * 60 * 1000;
    let inFlight = false;

    function readCache() {
        try {
            return JSON.parse(localStorage.getItem(cacheKey) || 'null');
        } catch (error) {
            return null;
        }
    }

    function saveCache(value) {
        try {
            localStorage.setItem(cacheKey, JSON.stringify(value));
        } catch (error) {
            // Local storage can be unavailable, e.g. private browsing.
        }
    }

    function formatDate(value) {
        if (!value) return 'Not available';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return 'Not available';
        return new Intl.DateTimeFormat('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            timeZone: 'Asia/Jakarta'
        }).format(date);
    }

    function makeDateRow(label, value) {
        const row = document.createElement('span');
        row.className = 'github-date-row';

        const caption = document.createElement('span');
        caption.textContent = label;

        const time = document.createElement('time');
        time.textContent = formatDate(value);
        if (value && !Number.isNaN(new Date(value).getTime())) {
            time.dateTime = value;
        }

        row.append(caption, time);
        return row;
    }

    function renderRepos(repos) {
        const fragment = document.createDocumentFragment();

        repos.forEach(function (repo) {
            if (!repo || !repo.name) return;

            const card = document.createElement('a');
            card.className = 'github-repo';
            card.href = 'https://github.com/' + user + '/' + encodeURIComponent(repo.name);
            card.target = '_blank';
            card.rel = 'noopener noreferrer';

            const heading = document.createElement('span');
            heading.className = 'github-repo-top';
            const title = document.createElement('strong');
            title.textContent = repo.name;
            const arrow = document.createElement('span');
            arrow.textContent = '↗';
            arrow.setAttribute('aria-hidden', 'true');
            heading.append(title, arrow);

            const description = document.createElement('p');
            description.textContent = repo.description || 'Explore the public source repository and development history.';

            const dates = document.createElement('div');
            dates.className = 'github-repo-dates';
            dates.append(
                makeDateRow('Repository created', repo.created_at),
                makeDateRow('Last code update', repo.pushed_at)
            );

            const language = document.createElement('span');
            language.className = 'github-repo-language';
            language.textContent = repo.language || 'Public repository';

            card.append(heading, description, dates, language);
            fragment.appendChild(card);
        });

        if (fragment.childNodes.length > 0) list.replaceChildren(fragment);
    }

    async function refreshRepos() {
        if (inFlight || document.visibilityState === 'hidden') return;

        const now = Date.now();
        const cached = readCache();
        if (
            cached && Array.isArray(cached.repos) && cached.repos.length &&
            Number.isFinite(cached.savedAt) && now - cached.savedAt < cacheDuration
        ) {
            renderRepos(cached.repos);
            status.textContent = 'Public GitHub metadata · WIB · checked every 20 minutes';
            return;
        }

        inFlight = true;
        const controller = new AbortController();
        const timeoutId = setTimeout(function () { controller.abort(); }, 9000);

        try {
            const response = await fetch(
                'https://api.github.com/users/' + user + '/repos?per_page=100&sort=pushed&direction=desc',
                { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal }
            );
            if (!response.ok) throw new Error('GitHub API returned ' + response.status);

            const data = await response.json();
            if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response');

            const latest = data
                .filter(function (repo) {
                    return repo && !repo.fork && !repo.archived && !repo.disabled &&
                        repo.name !== 'KahfiFauzan.github.io' && repo.name !== 'KahfiFauzan';
                })
                .sort(function (a, b) {
                    return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
                })
                .slice(0, 6)
                .map(function (repo) {
                    return {
                        name: repo.name,
                        description: repo.description || '',
                        language: repo.language || '',
                        created_at: repo.created_at,
                        pushed_at: repo.pushed_at
                    };
                });

            if (!latest.length) throw new Error('No public repositories returned');

            renderRepos(latest);
            saveCache({ savedAt: now, repos: latest });
            status.textContent = 'Live public GitHub data · dates in WIB · updates every 20 minutes';
        } catch (error) {
            if (cached && Array.isArray(cached.repos) && cached.repos.length) {
                renderRepos(cached.repos);
                status.textContent = 'Showing saved GitHub dates · live sync temporarily unavailable';
            } else {
                status.textContent = 'Showing selected repos · GitHub live sync temporarily unavailable';
            }
        } finally {
            clearTimeout(timeoutId);
            inFlight = false;
        }
    }

    refreshRepos();
    setInterval(refreshRepos, cacheDuration);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') refreshRepos();
    });
})();

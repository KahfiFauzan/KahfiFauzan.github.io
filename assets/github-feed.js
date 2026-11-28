/* Public GitHub repository activity: no API token, no GitHub account login.
 * The public GitHub REST endpoint has anonymous API rate limits.
 * Curated case studies are maintained separately; this feed updates automatically.
 */
(function () {
    'use strict';

    const user = 'KahfiFauzan';
    const list = document.getElementById('githubRepoCards');
    const status = document.getElementById('githubSyncStatus');
    if (!list || !status) return;

    const cacheKey = 'kahfi-portfolio-public-repos-v1';
    const cacheDuration = 20 * 60 * 1000;
    let inFlight = false;

    function storageRead() {
        try {
            return JSON.parse(localStorage.getItem(cacheKey) || 'null');
        } catch (error) {
            return null;
        }
    }

    function storageWrite(value) {
        try {
            localStorage.setItem(cacheKey, JSON.stringify(value));
        } catch (error) {
            // Browsers can disable storage; the portfolio still works.
        }
    }

    function formatUpdated(dateString) {
        const date = new Date(dateString);
        if (Number.isNaN(date.getTime())) return 'Recently updated';
        return 'Updated ' + new Intl.DateTimeFormat('en', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        }).format(date);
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

            const top = document.createElement('span');
            top.className = 'github-repo-top';

            const title = document.createElement('strong');
            title.textContent = repo.name;
            const arrow = document.createElement('span');
            arrow.textContent = '↗';
            arrow.setAttribute('aria-hidden', 'true');
            top.append(title, arrow);

            const desc = document.createElement('p');
            desc.textContent = repo.description || 'Public source code and project updates on GitHub.';

            const meta = document.createElement('span');
            meta.className = 'github-repo-meta';
            meta.textContent = (repo.language || 'Repository') + ' · ' + formatUpdated(repo.pushed_at);
            card.append(top, desc, meta);
            fragment.appendChild(card);
        });

        if (fragment.childNodes.length) {
            list.replaceChildren(fragment);
        }
    }

    async function refreshRepos() {
        if (inFlight || document.visibilityState === 'hidden') return;
        const now = Date.now();
        const cached = storageRead();

        if (cached && Array.isArray(cached.repos) && cached.repos.length && now - cached.savedAt < cacheDuration) {
            renderRepos(cached.repos);
            status.textContent = 'Public GitHub activity · auto-refreshes every 20 minutes';
            return;
        }

        inFlight = true;
        const controller = new AbortController();
        const timeout = setTimeout(function () { controller.abort(); }, 9000);

        try {
            const response = await fetch('https://api.github.com/users/' + user + '/repos?per_page=100&sort=pushed&direction=desc', {
                headers: { 'Accept': 'application/vnd.github+json' },
                signal: controller.signal
            });
            if (!response.ok) throw new Error('GitHub API HTTP ' + response.status);

            const data = await response.json();
            if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');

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
                        pushed_at: repo.pushed_at
                    };
                });

            if (!latest.length) throw new Error('No public repositories found');

            renderRepos(latest);
            storageWrite({ savedAt: now, repos: latest });
            status.textContent = 'Synced with public GitHub repositories · refreshes automatically';
        } catch (error) {
            if (cached && Array.isArray(cached.repos) && cached.repos.length) {
                renderRepos(cached.repos);
                status.textContent = 'Showing saved GitHub activity · live updates temporarily unavailable';
            } else {
                status.textContent = 'Showing selected repositories · GitHub live updates temporarily unavailable';
            }
        } finally {
            clearTimeout(timeout);
            inFlight = false;
        }
    }

    refreshRepos();
    setInterval(refreshRepos, cacheDuration);
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') refreshRepos();
    });
})();

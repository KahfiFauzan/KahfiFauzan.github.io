/* DALANG: curated Laravel case study with real repository visual assets.
 * No user credentials, backend API calls, or payment requests are made here.
 * Loaded AFTER rexxaz.js so the seven existing project indexes stay intact.
 */
const dalangRepoUrl = 'https://github.com/KahfiFauzan/DALANG_TIM_343_SI4610';
const dalangImageRoot = 'https://raw.githubusercontent.com/KahfiFauzan/DALANG_TIM_343_SI4610/main/public/image/';
const dalangProject = {
    type: 'Full-stack web app / Group project',
    title: 'DALANG — Daur Ulang Marketplace',
    desc: 'Laravel marketplace supporting recycled-product catalogs, customer accounts, waste exchange requests, cart and ordering workflows, and a simulated QR checkout experience.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Gmail SMTP', 'QR Demo'],
    filter: 'web',
    repo: 'DALANG_TIM_343_SI4610',
    gallery: [
        ['DALANG presentation artwork', dalangImageRoot + 'Tampilan.png'],
        ['Bank Sampah Induk campaign asset', dalangImageRoot + 'bsmp.png'],
        ['Recycled-product campaign visual', dalangImageRoot + 'sendok.png'],
        ['DALANG project logo', dalangImageRoot + 'logodalang.png']
    ],
    source: 'Visual assets from the DALANG source repository; these are not screenshots of a verified live deployment',
    problem: 'A waste-bank initiative needs a structured way to introduce recycled products, manage customer orders, and communicate collection or exchange requests.',
    contribution: 'Collaborated on and refined Laravel workflows for authentication and password reset, customer catalog and order pages, administrative catalog management, shipping information, and payment integration options.',
    result: 'Laravel application with user/admin routes, MySQL models, catalogs, cart and favorites, orders, exchange requests, Gmail password-reset email, and checkout support. The QR flow confirms a simulated demo_paid state and does not represent a real payment. Public production deployment has not been verified.'
};

projects.push(dalangProject);
const dalangProjectIndex = projects.length - 1;

/* Reuse the original portfolio viewer and show an accurate feature walkthrough
 * in place of a fake live payment/application demo. */
const dalangPreviousRenderDemo = renderDemo;
renderDemo = function () {
    if (projects[current] !== dalangProject) {
        return dalangPreviousRenderDemo();
    }

    content.innerHTML =
        '<div class="dalang-overview">' +
        '<div class="dalang-overview-top"><div><div class="eyebrow" style="color:#c4f4d9;margin:0 0 9px">Laravel project · Recycled economy</div>' +
        '<h3>DALANG / Daur Ulang</h3>' +
        '<p>A source-based walkthrough of a marketplace built for recycled products and waste-bank awareness.</p>' +
        '</div><div class="dalang-mark">PROJECT OVERVIEW</div></div>' +
        '<h4>How the application is structured</h4>' +
        '<div class="dalang-flow">' +
        '<div class="dalang-step"><span class="step-num">01 · CUSTOMERS</span><h5>Explore & order</h5><p>Explore a product catalog, save favorites, manage a cart, complete a shipping address and place an order.</p></div>' +
        '<div class="dalang-step"><span class="step-num">02 · MANAGEMENT</span><h5>Manage operations</h5><p>Admin routes support product and article management, FAQ content, exchange requests and shipping status.</p></div>' +
        '<div class="dalang-step"><span class="step-num">03 · PAYMENT</span><h5>Checkout options</h5><p>Midtrans gateway integration is supported in code. QR Demo uses signed links and confirms only simulated transactions.</p></div>' +
        '</div>' +
        '<h4>Technical stack</h4>' +
        '<div class="dalang-tech"><span class="tag">Laravel</span><span class="tag">PHP</span><span class="tag">MySQL</span><span class="tag">Blade / Tailwind</span><span class="tag">Gmail SMTP</span><span class="tag">Midtrans sandbox</span><span class="tag">Signed QR demo</span></div>' +
        '<p class="dalang-disclaimer">This is a portfolio feature overview, not a live DALANG application. All payments referenced here are simulated unless a separately verified payment gateway is configured.</p>' +
        '<div class="actions"><a class="btn primary" href="' + dalangRepoUrl + '" target="_blank" rel="noopener noreferrer">Explore GitHub source ↗</a><button class="btn" onclick="setMode(\'gallery\')">View original project visuals ↗</button></div>' +
        '</div>';
};

const dalangPreviousRenderGallery = renderGallery;
renderGallery = function () {
    dalangPreviousRenderGallery();
    if (projects[current] === dalangProject) {
        const notice = content.querySelector('.callout');
        if (notice) {
            notice.textContent = 'Visual assets are loaded from the public DALANG repository. These images illustrate the project and are not proof that an online checkout or payment gateway is deployed.';
        }
    }
};

const dalangPreviousRenderMode = renderMode;
renderMode = function () {
    dalangPreviousRenderMode();
    if (projects[current] === dalangProject) {
        const controls = tabs.querySelectorAll('button');
        if (controls[0]) controls[0].textContent = 'Project visuals';
        if (controls[1]) controls[1].textContent = 'Feature overview';
    }
};

const dalangPreviousRenderCase = renderCase;
renderCase = function () {
    dalangPreviousRenderCase();
    if (projects[current] === dalangProject) {
        const caseButtons = content.querySelectorAll('.case .actions button');
        if (caseButtons[0]) caseButtons[0].textContent = 'View project visuals';
        if (caseButtons[1]) caseButtons[1].textContent = 'Feature overview';
    }
};

init();
decorateProjects();
const dalangCard = document.querySelectorAll('#projectCards .project')[dalangProjectIndex];
if (dalangCard) {
    dalangCard.id = 'dalang-project';
    dalangCard.classList.add('dalang-featured');
    const previewLabel = dalangCard.querySelector('.preview-label span:first-child');
    if (previewLabel) previewLabel.textContent = 'Original DALANG repo assets';
    const actionButtons = dalangCard.querySelectorAll('.actions button');
    if (actionButtons[0]) actionButtons[0].textContent = 'Project visuals ↗';
    if (actionButtons[1]) actionButtons[1].textContent = 'Feature overview ▶';
}
const projectTotal = document.getElementById('featuredProjectTotal');
if (projectTotal) projectTotal.textContent = String(projects.length).padStart(2, '0');

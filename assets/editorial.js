/* Complete English / Indonesian portfolio UI. Original demos remain at explorer.html. */
(() => {
'use strict';
const ui={
en:{
heroTitleLine1:"Building systems,",
heroTitleLine2:"not just screens.",
heroSide:"Products, process, and useful software.",
heroEyebrow:"SOFTWARE DEVELOPMENT • SYSTEM ANALYSIS",
heroAvailability:"BASED IN INDONESIA · OPEN TO OPPORTUNITIES",
navCredentials:"Credentials",
certKicker:"01 / CREDENTIALS",
certMainTitle:"Proof of practice.",
certMainIntro:"Professional certification and hands-on experience, documented through original credentials.",
certProfessional:"BNSP CERTIFICATION",
certBNSPDesc:"National competency certification in Enterprise Architecture, issued 27 November 2025.",
certInternship:"INTERNSHIP CERTIFICATE",
certInternshipTitle:"Software Development Internship",
certInternshipDesc:"Infranexia internship, June–August 2025. Certificate issued September 2025.",
certView:"Enlarge certificate",
certDownload:"Download original image",
closeDemo:"Close demo",
openFullDemo:"Open full demo",
demoLoading:"An interactive browser preview using sample data.",
internDetail1:"Developed and debugged Laravel/Livewire reporting screens for Fallout and Pelurusan operations.",
internDetail2:"Integrated Telegram Bot API for guided field reporting and operational notifications.",
internDetail3:"Prototyped Bot KML in Node.js for asset mapping and KML/CSV exports.",
certHint:"Click a certificate to inspect it here—no separate page.",
workPrompt:"Selected projects · live browser demos",
experienceSubheading:"What I worked on",
projectPreview:"Explore project",
heroRole:"Information Systems Graduate · Software Developer",
navWork:'Projects',navAbout:'About',navExperience:'Experience',navContact:'Contact',heroKicker:'INFORMATION SYSTEMS / SOFTWARE DEVELOPMENT',heroLead:'I design systems, connect ideas, and turn requirements into working software.',heroSub:'Information Systems graduate from Telkom University. Interested in business analysis, enterprise architecture, and application development.',explore:'Explore selected work',download:'Download CV',location:'BASED IN INDONESIA',gpa:'Academic GPA',graduate:'Telkom University Graduate',certified:'Enterprise Architecture Certified',featured:'Featured projects',workKicker:'03 / SELECTED WORK',workTitle:'Work worth sharing.',workIntro:'Selected academic projects, personal experiments, and internship work. Each case study explains its context, my contribution, and what is actually built.',all:'All projects',mobile:'Mobile',web:'Web',integration:'Integration',architecture:'Architecture',dateNote:'Project periods describe development work, not necessarily the date a repository was published on GitHub.',aboutKicker:'04 / ABOUT ME',aboutTitle:'Between process and product.',aboutLead:'I like understanding why a system needs to exist before deciding how to build it.',aboutText:'My Information Systems background bridges requirements analysis, enterprise architecture, APIs, and application development. I build software to learn and solve practical problems.',seeGithub:'See my GitHub',experienceKicker:'02 / EXPERIENCE',experienceTitle:'The journey so far.',experienceIntro:'Professional, organizational, and academic experience, documented with original photographs.',internTitle:'Software Developer Intern',internDesc:'Developed Laravel modules and integrated Telegram Bot API into telecom operational reporting workflows.',orgTitle:'Aspiration Commission Member',orgDesc:'Collected student aspirations, prepared reports and recommendations, and coordinated communication.',degreeTitle:'Bachelor of Information Systems',degreeDesc:'GPA 3.61/4.00. Researched TOGAF-based enterprise architecture for flood preparedness in village information systems.',credentialLabel:'CERTIFICATION',credentialTitle:'Certified Enterprise Architect — BNSP',credentialDesc:'National professional competency certification, issued November 2025.',viewCert:'View certificates ↗',researchLabel:'RESEARCH',researchTitle:'Enterprise Architecture for Flood Preparedness',researchDesc:'JUTIF / Accepted for publication. Expected in 2027; not yet published.',contactKicker:'05 / CONTACT',contactTitle:'Have something in mind?',contactText:'Open to software projects, internship opportunities, and technology collaborations.',elsewhere:'FIND ME ELSEWHERE',footer:'DESIGNED WITH PURPOSE, BUILT WITH CODE.',top:'BACK TO TOP ↑',caseLabel:'PROJECT NOTES / CASE STUDY',progress:'In Progress',active:'Under development',finished:'Project',showing:'showing',of:'of',context:'Context',contribution:'My contribution',outcome:'Current outcome',tools:'Technologies',source:'View source',demo:'Open interactive preview',soon:'Development is ongoing. This is not a claim that the full system is live.',noPreview:'No public live deployment is verified.',readMore:'View case study',moreWork:'View projects',close:'Close'
},
id:{
heroTitleLine1:"Membangun sistem,",
heroTitleLine2:"bukan cuma tampilan.",
heroSide:"Produk, proses, dan perangkat lunak yang berguna.",
heroEyebrow:"SOFTWARE DEVELOPMENT • ANALISIS SISTEM",
heroAvailability:"BERDOMISILI DI INDONESIA · TERBUKA UNTUK PELUANG",
navCredentials:"Sertifikasi",
certKicker:"01 / SERTIFIKASI",
certMainTitle:"Bukti kompetensi.",
certMainIntro:"Sertifikasi profesional dan pengalaman praktik, ditampilkan bersama dokumen aslinya.",
certProfessional:"SERTIFIKASI BNSP",
certBNSPDesc:"Sertifikasi kompetensi nasional di bidang Enterprise Architecture, terbit 27 November 2025.",
certInternship:"SERTIFIKAT MAGANG",
certInternshipTitle:"Magang Software Development",
certInternshipDesc:"Magang di Infranexia, Juni–Agustus 2025. Sertifikat terbit September 2025.",
certView:"Perbesar sertifikat",
certDownload:"Unduh gambar asli",
closeDemo:"Tutup demo",
openFullDemo:"Buka demo satu halaman",
demoLoading:"Preview interaktif dengan data contoh.",
internDetail1:"Mengembangkan dan memperbaiki tampilan pelaporan Fallout dan Pelurusan menggunakan Laravel/Livewire.",
internDetail2:"Mengintegrasikan Telegram Bot API untuk pelaporan terpandu dan notifikasi operasional.",
internDetail3:"Membuat prototipe Bot KML berbasis Node.js untuk pemetaan aset dan ekspor KML/CSV.",
certHint:"Klik sertifikat untuk melihat ukurannya lebih besar tanpa pindah halaman.",
workPrompt:"Pilihan proyek · demo browser interaktif",
experienceSubheading:"Pekerjaan yang saya lakukan",
projectPreview:"Jelajahi proyek",
heroRole:"Lulusan Sistem Informasi · Software Developer",
navWork:'Proyek',navAbout:'Tentang',navExperience:'Pengalaman',navContact:'Kontak',heroKicker:'SISTEM INFORMASI / PENGEMBANGAN PERANGKAT LUNAK',heroLead:'Saya merancang sistem, menghubungkan ide, dan mengubah kebutuhan menjadi aplikasi yang bisa digunakan.',heroSub:'Lulusan Sistem Informasi Telkom University. Memiliki minat pada analisis bisnis, arsitektur enterprise, dan pengembangan aplikasi.',explore:'Jelajahi proyek',download:'Unduh CV',location:'BERDOMISILI DI INDONESIA',gpa:'IPK Akademik',graduate:'Lulusan Telkom University',certified:'Sertifikasi Enterprise Architecture',featured:'Proyek Pilihan',workKicker:'03 / KARYA PILIHAN',workTitle:'Proyek yang saya kerjakan.',workIntro:'Kumpulan proyek akademik, eksperimen pribadi, dan pengalaman magang. Setiap studi kasus menjelaskan latar belakang, kontribusi saya, serta hasil yang benar-benar dikerjakan.',all:'Semua proyek',mobile:'Mobile',web:'Website',integration:'Integrasi',architecture:'Arsitektur',dateNote:'Periode proyek menunjukkan masa pengembangan, bukan selalu tanggal repository pertama kali diunggah ke GitHub.',aboutKicker:'04 / TENTANG SAYA',aboutTitle:'Antara proses dan produk.',aboutLead:'Saya senang memahami alasan sebuah sistem dibutuhkan sebelum menentukan cara membangunnya.',aboutText:'Latar belakang Sistem Informasi membantu saya menghubungkan analisis kebutuhan, arsitektur enterprise, API, dan pengembangan aplikasi. Saya membuat proyek untuk belajar dan memecahkan masalah nyata.',seeGithub:'Lihat GitHub saya',experienceKicker:'02 / PENGALAMAN',experienceTitle:'Perjalanan sejauh ini.',experienceIntro:'Pengalaman profesional, organisasi, dan akademik yang didokumentasikan melalui foto asli.',internTitle:'Magang Software Developer',internDesc:'Mengembangkan modul Laravel dan mengintegrasikan Telegram Bot API ke alur pelaporan operasional telekomunikasi.',orgTitle:'Anggota Komisi Aspirasi',orgDesc:'Mengumpulkan aspirasi mahasiswa, menyusun laporan dan rekomendasi, serta membantu koordinasi komunikasi.',degreeTitle:'Sarjana Sistem Informasi',degreeDesc:'Lulus dengan IPK 3,61/4,00. Meneliti arsitektur enterprise berbasis TOGAF untuk kesiapsiagaan banjir pada sistem informasi desa.',credentialLabel:'SERTIFIKASI',credentialTitle:'Certified Enterprise Architect — BNSP',credentialDesc:'Sertifikasi kompetensi profesi nasional, diterbitkan November 2025.',viewCert:'Lihat sertifikat ↗',researchLabel:'PENELITIAN',researchTitle:'Arsitektur Enterprise untuk Kesiapsiagaan Banjir',researchDesc:'JUTIF / Diterima untuk publikasi. Diperkirakan terbit 2027; belum diterbitkan.',contactKicker:'05 / KONTAK',contactTitle:'Punya ide untuk didiskusikan?',contactText:'Terbuka untuk proyek pengembangan aplikasi, kesempatan magang, dan kolaborasi teknologi.',elsewhere:'TEMUKAN SAYA DI',footer:'DIRANCANG DENGAN TUJUAN, DIBANGUN DENGAN KODE.',top:'KEMBALI KE ATAS ↑',caseLabel:'CATATAN PROYEK / STUDI KASUS',progress:'Dalam Pengembangan',active:'Masih dikembangkan',finished:'Proyek',showing:'menampilkan',of:'dari',context:'Latar belakang',contribution:'Kontribusi saya',outcome:'Hasil saat ini',tools:'Teknologi',source:'Lihat kode',demo:'Buka preview interaktif',soon:'Pengembangan masih berlangsung. Sistem lengkap belum dinyatakan siap digunakan.',noPreview:'Belum ada deployment publik yang terverifikasi.',readMore:'Lihat studi kasus',moreWork:'Lihat proyek',close:'Tutup'
}};
const projects=[
{id:'lembarasmart',category:'mobile',year:'2026 / CURRENT PROJECT',image:'assets/lembarasmart-logo.svg?v=5',kind:'logo',tags:['Web App','Flutter','Library Management','Barcode / QR'],status:'progress',repo:null,preview:null,
en:{title:'LembaraSmart',subtitle:'A library borrowing system for web and mobile.',desc:'A connected library management project for book discovery, member records, borrowing, and returns. Planned barcode/QR workflows and real-time synchronization are part of the product direction.',context:'Library services need a clear catalog, accurate book availability, and an easy way to track who borrowed an item and when it is due.',contribution:'Designing the web and Flutter experiences, defining book and member workflows, and planning borrowing, returns, barcode scanning, and shared data integration.',outcome:'Currently in development. The catalog, lending flow, return flow, barcode functionality, and real-time integration must not be interpreted as production-ready.'},
id:{title:'LembaraSmart',subtitle:'Sistem peminjaman buku untuk website dan aplikasi mobile.',desc:'Proyek pengelolaan perpustakaan yang menghubungkan katalog buku, data anggota, peminjaman, dan pengembalian. Alur barcode/QR serta sinkronisasi real-time termasuk dalam rencana pengembangan.',context:'Perpustakaan membutuhkan katalog yang jelas, informasi ketersediaan buku yang akurat, serta pencatatan siapa yang meminjam dan kapan buku harus dikembalikan.',contribution:'Merancang pengalaman website dan Flutter, menyusun alur data buku dan anggota, serta merencanakan proses peminjaman, pengembalian, pemindaian barcode, dan integrasi data.',outcome:'Masih dalam pengembangan. Fitur katalog, peminjaman, pengembalian, barcode, dan integrasi real-time belum dinyatakan siap untuk produksi.'}},
{id:'siakang',category:'architecture',year:'2026 / THESIS',image:'assets/media/preview-02.jpg',tags:['TOGAF ADM 10','BPMN','Enterprise Architecture'],preview:0,
en:{title:'SIAKANG',subtitle:'2026 undergraduate thesis on flood preparedness in Bojongsoang Village.',desc:'A Telkom University undergraduate thesis proposing an enterprise architecture blueprint for Bojongsoang Village flood preparedness using TOGAF ADM 10. Includes an interactive browser-only simulation.',context:'Village flood preparedness depends on aligned business processes, shared data, early warnings, and coordination between stakeholders.',contribution:'Developed target business processes, conceptual data design, application architecture, and technology architecture diagrams.',outcome:'A thesis blueprint and proposed functional modules. This is an architecture design, not a deployed application.'},
id:{title:'SIAKANG',subtitle:'Skripsi 2026 tentang kesiapsiagaan banjir di Desa Bojongsoang.',desc:'Skripsi Telkom University yang menyusun blueprint arsitektur enterprise untuk kesiapsiagaan banjir di Desa Bojongsoang menggunakan TOGAF ADM 10. Dilengkapi simulasi interaktif berbasis browser.',context:'Kesiapsiagaan banjir desa membutuhkan proses bisnis, data, peringatan dini, dan koordinasi pihak terkait yang terintegrasi.',contribution:'Menyusun proses bisnis target, desain data konseptual, arsitektur aplikasi, dan diagram arsitektur teknologi.',outcome:'Blueprint skripsi dan usulan modul fungsional. Proyek ini merupakan rancangan arsitektur, bukan aplikasi yang sudah di-deploy.'}},
{id:'telkom',category:'web',year:'JUN — AUG 2025 / INTERNSHIP',image:'assets/media/preview-12.png',tags:['Laravel','Livewire','MySQL','Telegram Bot'],repo:'KP-Telkom2025',preview:1,
en:{title:'Fallout & Pelurusan',subtitle:'Telecom reporting and Telegram bot integration.',desc:'Reporting dashboards for incident and rectification workflows, connected conceptually with Telegram-based field reporting.',context:'Operational teams need structured reporting, searchable records, and clear incident status updates.',contribution:'Worked on Laravel modules, debugging, and Telegram Bot API integration during an internship.',outcome:'Reporting workflows and source-based portfolio previews. The preview uses synthetic data, not internal production records.'},
id:{title:'Fallout & Pelurusan',subtitle:'Pelaporan telekomunikasi dan integrasi bot Telegram.',desc:'Dashboard pelaporan gangguan dan pelurusan yang mendukung alur laporan lapangan melalui Telegram.',context:'Tim operasional membutuhkan laporan terstruktur, pencarian data, dan pembaruan status gangguan yang jelas.',contribution:'Mengembangkan modul Laravel, memperbaiki bug, dan membantu integrasi Telegram Bot API saat magang.',outcome:'Alur pelaporan dan preview berdasarkan kode sumber. Preview menggunakan data contoh, bukan data operasional internal.'}},
{id:'surat',category:'web',year:'2025 — 2026 / CAPSTONE',image:'assets/media/preview-14.png',tags:['Laravel','MySQL','Dashboard'],repo:'monitoringsurat',preview:2,
en:{title:'Village Letter Monitoring',subtitle:'Administrative correspondence monitoring dashboard.',desc:'A village-facing dashboard for monitoring internal and external letter submissions and processing states.',context:'Village administration needs visibility into incoming letter requests and their progress.',contribution:'Worked with village website data and implemented dashboard views, summaries, and monitoring screens.',outcome:'Administrative dashboard previews with fictional data for safe demonstration.'},
id:{title:'Monitoring Surat Desa',subtitle:'Dashboard pemantauan administrasi surat.',desc:'Dashboard untuk memantau pengajuan surat internal dan eksternal serta tahapan prosesnya.',context:'Administrasi desa membutuhkan gambaran status pengajuan surat dan perkembangannya.',contribution:'Menghubungkan data website desa serta membuat tampilan dashboard, ringkasan, dan pemantauan surat.',outcome:'Preview dashboard administrasi menggunakan data fiktif untuk demonstrasi.'}},
{id:'listnote',category:'mobile',year:'2026 / PERSONAL PROJECT',image:'assets/media/preview-22.png',tags:['Flutter','Dart','Firebase','Figma'],repo:'ListNote',preview:3,
en:{title:'ListNote',subtitle:'Notes and task management in Flutter.',desc:'A mobile workspace for notes, tasks, custom categories, and Firebase-backed user data.',context:'Notes and daily tasks can become fragmented across separate tools.',contribution:'Designed and implemented Flutter note, task, category, and account flows, supported by Firebase.',outcome:'Android debug build tested on Galaxy S23. iOS production build and Google Sign-In verification were not confirmed in repository documentation.'},
id:{title:'ListNote',subtitle:'Pengelolaan catatan dan tugas dengan Flutter.',desc:'Aplikasi mobile untuk catatan, tugas, kategori khusus, dan data pengguna yang terhubung dengan Firebase.',context:'Catatan dan tugas harian sering tersebar di beberapa aplikasi.',contribution:'Merancang dan mengimplementasikan alur catatan, tugas, kategori, serta akun Flutter dengan Firebase.',outcome:'Build debug Android telah diuji di Galaxy S23. Build produksi iOS dan verifikasi Google Sign-In belum terkonfirmasi dalam dokumentasi repository.'}},
{id:'moneyflow',category:'mobile',year:'2026 / PERSONAL PROJECT',image:'assets/media/preview-25.png',tags:['Flutter','Firebase','Finance','Analytics'],repo:'MoneyFlow',preview:4,
en:{title:'MoneyFlow',subtitle:'Personal finance tracker for mobile.',desc:'Income, expenses, wallets, and spending analytics in a Flutter-based finance application.',context:'Personal budgeting requires understandable records of cash flow and balances.',contribution:'Implemented Flutter transaction screens, wallet tracking, category analytics, and theme support.',outcome:'Finance tracking implementation and local previews; app-store publication has not been verified.'},
id:{title:'MoneyFlow',subtitle:'Pencatatan keuangan pribadi di mobile.',desc:'Pencatatan pemasukan, pengeluaran, dompet, dan analisis pengeluaran menggunakan Flutter.',context:'Pengelolaan keuangan pribadi membutuhkan catatan arus kas dan saldo yang mudah dibaca.',contribution:'Membuat tampilan transaksi Flutter, pelacakan dompet, analisis kategori, dan dukungan tema.',outcome:'Implementasi pencatatan keuangan dan preview lokal; publikasi ke app store belum terverifikasi.'}},
{id:'iae',category:'integration',year:'2025 — 2026 / ACADEMIC',image:'assets/media/preview-28.png',tags:['Python','Flask','REST','GraphQL'],repo:'Project-IAE',preview:5,
en:{title:'TicketMaster / IAE',subtitle:'Microservice API and GraphQL integration.',desc:'Academic ticketing integration with a Flask REST API and GraphQL gateway for route data.',context:'Ticketing services must coordinate route, booking, seat, and related records across services.',contribution:'Improved and tested the Route REST endpoint and GraphQL query/mutation path.',outcome:'Verified four route records and a GraphQL createRoute/read-back sequence locally on 28 November 2026. Wider services and deployment remain unverified.'},
id:{title:'TicketMaster / IAE',subtitle:'Integrasi API microservices dan GraphQL.',desc:'Integrasi ticketing akademik menggunakan REST API Flask dan GraphQL gateway untuk data rute.',context:'Sistem ticketing perlu menghubungkan rute, pemesanan, kursi, dan data terkait dari beberapa layanan.',contribution:'Memperbaiki serta menguji REST API rute dan alur query/mutation GraphQL.',outcome:'Empat data rute dan proses createRoute/read-back GraphQL berhasil diuji secara lokal pada 28 November 2026. Layanan lain dan deployment belum terverifikasi.'}},
{id:'rexxaz',category:'integration',year:'2026 / PERSONAL PROJECT',image:'assets/media/rexxaz-menu.png',tags:['JavaScript','Cloudflare Workers','Telegram','AI APIs'],preview:6,
en:{title:'Rexxaz Assistant',subtitle:'Multi-provider Telegram assistant prototype.',desc:'A serverless Telegram assistant with model switching, menu navigation, and utility workflows.',context:'Using multiple AI providers and tools can fragment a conversation and complicate workflows.',contribution:'Implemented a Worker-based assistant structure with provider adapters, access checks, and bot menu interactions.',outcome:'Source-informed interactive portfolio simulation. The demo does not contact real AI providers or expose private messages.'},
id:{title:'Rexxaz Assistant',subtitle:'Prototipe asisten Telegram multi-provider.',desc:'Asisten Telegram berbasis serverless dengan pemilihan model AI, navigasi menu, dan fitur utilitas.',context:'Penggunaan beberapa penyedia AI dan alat terpisah dapat memecah konteks percakapan.',contribution:'Membangun struktur asisten di Cloudflare Worker dengan adaptor provider, pemeriksaan akses, dan interaksi menu bot.',outcome:'Simulasi interaktif berdasarkan struktur kode. Demo tidak menghubungi penyedia AI asli atau menampilkan pesan privat.'}},
{id:'dalang',category:'web',year:'2025 — 2026 / TEAM PROJECT',image:'https://raw.githubusercontent.com/KahfiFauzan/DALANG_TIM_343_SI4610/main/public/image/Tampilan.png',tags:['Laravel','PHP','MySQL','E-commerce'],repo:'DALANG_TIM_343_SI4610',preview:7,
en:{title:'DALANG',subtitle:'Recycled-products marketplace.',desc:'A Laravel marketplace for product catalogs, customer accounts, orders, and waste-bank exchange requests.',context:'Recycled-product initiatives need a way to present products and coordinate customer transactions.',contribution:'Collaborated on Laravel authentication, catalog, administration, order, and checkout flows.',outcome:'Web app source and portfolio walkthrough. QR checkout preview is simulated, not proof of live payment processing.'},
id:{title:'DALANG',subtitle:'Marketplace produk daur ulang.',desc:'Marketplace Laravel untuk katalog produk, akun pelanggan, pemesanan, dan permintaan pertukaran barang ke bank sampah.',context:'Inisiatif daur ulang membutuhkan cara untuk menampilkan produk dan mengoordinasikan transaksi pelanggan.',contribution:'Berkolaborasi mengembangkan autentikasi Laravel, katalog, administrasi, pemesanan, dan alur checkout.',outcome:'Kode sumber dan panduan fitur tersedia. Preview QR checkout merupakan simulasi, bukan bukti pemrosesan pembayaran langsung.'}},
{id:'botkml',category:'integration',year:'JUL — AUG 2025 / PROTOTYPE',image:'assets/media/kml-map-preview.svg',tags:['Node.js','Telegram','KML','OpenStreetMap'],repo:'BotKML',preview:8,
en:{title:'Bot KML',subtitle:'Telecom asset mapping through Telegram.',desc:'Prototype for recording ODC/ODP positions, cable waypoints, and exporting KML/CSV reports.',context:'Field teams need a simple way to collect asset points and draft cable route reports.',contribution:'Built a Node.js Telegram prototype with location submissions, SQLite persistence, distance estimation, and exports.',outcome:'Source-supported prototype, not a validated production network tool. Demo data and locations are fictional.'},
id:{title:'Bot KML',subtitle:'Pemetaan aset telekomunikasi lewat Telegram.',desc:'Prototipe pencatatan titik ODC/ODP, waypoint kabel, dan ekspor laporan KML/CSV.',context:'Tim lapangan membutuhkan cara sederhana untuk mendata lokasi aset dan menyusun laporan rute kabel.',contribution:'Membuat prototipe Node.js Telegram untuk input lokasi, penyimpanan SQLite, estimasi jarak, dan ekspor data.',outcome:'Prototipe berdasarkan kode sumber, bukan alat jaringan produksi yang sudah tervalidasi. Data dan lokasi demo merupakan contoh.'}}
];
let language='en',filter='all',active=null;
try { if(localStorage.getItem('kfh-language')==='id')language='id'; } catch(e) {}
const $=s=>document.querySelector(s);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr=k=>ui[language][k]||k;
function translate(){
document.documentElement.lang=language;
document.querySelectorAll('[data-t]').forEach(el=>{const key=el.dataset.t;if(Object.prototype.hasOwnProperty.call(ui[language],key))el.textContent=ui[language][key]});
document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));
document.title=language==='id'?'Kahfi Fauzan Habibi — Portofolio':'Kahfi Fauzan Habibi — Portfolio';
renderCards();if(active!==null)renderDetail(active);
}
function period(p){if(language==='en')return p.year;const replacements={'CURRENT PROJECT':'PROYEK BERJALAN','THESIS':'SKRIPSI','INTERNSHIP':'MAGANG','CAPSTONE':'PROYEK AKHIR','PERSONAL PROJECT':'PROYEK PRIBADI','ACADEMIC':'AKADEMIK','TEAM PROJECT':'PROYEK TIM','PROTOTYPE':'PROTOTIPE'};return p.year.replace(/CURRENT PROJECT|PERSONAL PROJECT|TEAM PROJECT|INTERNSHIP|CAPSTONE|PROTOTYPE|ACADEMIC|THESIS/g,word=>replacements[word]||word)}
function renderCards(){
const chosen=projects.filter(p=>filter==='all'||p.category===filter);
$('#total').textContent=projects.length;
$('#projectCount').textContent=chosen.length+' '+tr('of')+' '+projects.length;
$('#projects').innerHTML=chosen.map(p=>{
const v=p[language],isFeature=p.id==='lembarasmart',isProgress=!!p.status,when=period(p);
const title=esc(v.title);
const visual=isFeature
?'<img src="assets/lembarasmart-icon.svg?v=7" alt="LembaraSmart icon" loading="lazy"><div class="card-visual-name"><img src="assets/lembarasmart-icon.svg?v=7" alt="">Lembara<span style="color:#377da5">Smart</span></div>'
:'<img src="'+esc(p.image)+'" alt="'+title+'" loading="lazy">';
return '<article class="work-card '+(isFeature?'featured-card':'')+'" id="'+esc(isFeature?'lembarasmart-project':p.id)+'">'+
'<button type="button" class="work-cover" data-demo="'+esc(p.id)+'" aria-label="'+esc((language==='id'?'Coba demo ':'Try demo ')+v.title)+'">'+visual+'<span class="cover-mark">'+(isProgress?esc(tr('active')):esc(when))+'</span><span class="cover-arrow" aria-hidden="true">↗</span></button>'+
'<div class="work-copy"><div class="work-meta"><span>'+esc(when)+'</span><span>'+(isProgress?'<span class="status">'+esc(tr('progress'))+'</span>':esc(p.category.toUpperCase()))+'</span></div>'+
'<h3>'+title+'</h3><p><strong>'+esc(v.subtitle)+'</strong><br>'+esc(v.desc)+'</p>'+
'<div class="work-tags">'+p.tags.map(tag=>'<span>'+esc(tag)+'</span>').join('')+'</div>'+
'<div class="card-buttons"><button class="demo-button" type="button" data-demo="'+esc(p.id)+'">'+(language==='id'?'Coba Demo':'Try Demo')+' ↗</button><button type="button" data-project="'+esc(p.id)+'">'+esc(tr('readMore'))+' →</button></div>'+
'</div></article>';
}).join('');
}
function renderDetail(index){
active=index;const p=projects[index],v=p[language],when=period(p);
$('#detailBody').innerHTML='<div class="detail-body"><div class="work-meta"><span>'+esc(when)+'</span><span>'+(p.status?'<span class="status">'+esc(tr('progress'))+'</span>':esc(p.category.toUpperCase()))+'</span></div><h2 id="detailTitle">'+esc(v.title)+'</h2><p><strong>'+esc(v.subtitle)+'</strong></p><img src="'+esc(p.image)+'" alt="'+esc(v.title)+'"><p>'+esc(v.desc)+'</p>'+
'<h3>'+esc(tr('context'))+'</h3><p>'+esc(v.context)+'</p>'+
'<h3>'+esc(tr('contribution'))+'</h3><p>'+esc(v.contribution)+'</p>'+
'<h3>'+esc(tr('outcome'))+'</h3><p>'+esc(v.outcome)+'</p>'+
'<h3>'+esc(tr('tools'))+'</h3><div class="work-tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
'<div class="detail-links"><button class="detail-demo-button" type="button" data-demo="'+esc(p.id)+'">'+esc(tr('demo'))+' ↗</button>'+(p.id==='siakang'?'<button class="detail-demo-button secondary" type="button" data-study="siakang">'+(language==='id'?'Lihat studi kasus lengkap':'View full thesis case study')+' →</button>':'')+
(p.repo?'<a target="_blank" rel="noopener noreferrer" href="https://github.com/KahfiFauzan/'+encodeURIComponent(p.repo)+'">'+esc(tr('source'))+' ↗</a>':'')+'</div></div>';
}
const demoDialog=document.getElementById('demoDialog');
const demoFrame=document.getElementById('demoFrame');
function openPortfolioDemo(id){
  const p=projects.find(x=>x.id===id);if(!p)return;
  const embedded=p.id==='lembarasmart'?'lembarasmart-demo.html':
    p.id==='siakang'?'siakang.html?embedded=1#demo':
    p.preview!==undefined&&p.preview!==null?'explorer.html?embedded=1&project='+encodeURIComponent(p.preview)+'&view=demo':null;
  const direct=p.id==='lembarasmart'?'lembarasmart-demo.html':
    p.id==='siakang'?'siakang.html#demo':
    p.preview!==undefined&&p.preview!==null?'explorer.html?project='+encodeURIComponent(p.preview)+'&view=demo':null;
  if(!embedded)return;
  document.getElementById('demoHeading').textContent=p[language].title+' · '+(language==='id'?'Demo interaktif':'Interactive demo');
  document.getElementById('demoDescription').textContent=tr('demoLoading');
  const full=document.getElementById('fullDemoLink');
  if(full){full.href=direct;full.textContent=tr('openFullDemo')+' ↗';}
  if(demoDialog.open)demoDialog.close();
  demoFrame.src=embedded;
  demoDialog.showModal();
}
function openCaseStudy(id){
if(id!=='siakang')return;
document.getElementById('demoHeading').textContent=language==='id'?'SIAKANG — Studi kasus skripsi':'SIAKANG — Thesis case study';
document.getElementById('demoDescription').textContent=language==='id'?'Studi kasus dalam tampilan portofolio.':'Read the case study without leaving the portfolio.';
demoFrame.src='siakang.html?embedded=1';const full=document.getElementById('fullDemoLink');if(full){full.href='siakang.html';full.textContent=tr('openFullDemo')+' ↗';}
if(document.getElementById('detail').open)document.getElementById('detail').close();
if(!demoDialog.open)demoDialog.showModal();
}
document.getElementById('closeDemo').addEventListener('click',()=>demoDialog.close());
demoDialog.addEventListener('close',()=>demoFrame.removeAttribute('src'));
demoDialog.addEventListener('click',e=>{if(e.target===demoDialog)demoDialog.close()});

document.addEventListener('click',e=>{
const study=e.target.closest('[data-study]');if(study){e.preventDefault();openCaseStudy(study.dataset.study);return}
const demo=e.target.closest('[data-demo]');if(demo){e.preventDefault();if(document.getElementById('detail').open)document.getElementById('detail').close();openPortfolioDemo(demo.dataset.demo);return}
const lang=e.target.closest('[data-lang]');if(lang){language=lang.dataset.lang;try{localStorage.setItem('kfh-language',language)}catch(err){}translate();return}
const button=e.target.closest('[data-filter]');if(button){filter=button.dataset.filter;translate();return}
const projectLink=e.target.closest('[data-project]');if(projectLink){e.preventDefault();const i=projects.findIndex(p=>p.id===projectLink.dataset.project);if(i!==-1){renderDetail(i);if(!$('#detail').open)$('#detail').showModal();}return}
});
$('#closeDetail').onclick=()=>$('#detail').close();
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail'))$('#detail').close()});

const certDialog=document.getElementById('certificateDialog');
const certs={
  bnsp:{src:'assets/media/preview-18.jpg',name:'BNSP — Certified Enterprise Architect'},
  internship:{src:'assets/media/preview-19.jpg',name:'Infranexia — Internship Certificate'}
};
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-certificate]');
  if(!btn||!certDialog)return;
  const cert=certs[btn.dataset.certificate];if(!cert)return;
  document.getElementById('certificateTitle').textContent=cert.name;
  const img=document.getElementById('certificateImage');img.src=cert.src;img.alt=cert.name;
  const link=document.getElementById('certificateOriginal');link.href=cert.src;link.textContent=tr('certDownload')+' ↓';
  if(!certDialog.open)certDialog.showModal();
});
document.getElementById('closeCertificate')?.addEventListener('click',()=>certDialog.close());
certDialog?.addEventListener('click',e=>{if(e.target===certDialog)certDialog.close()});

translate();
})();

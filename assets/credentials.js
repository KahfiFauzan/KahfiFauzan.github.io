(() => {
  'use strict';
  const translations = {
    en:{
      navCredentials:'Credentials',
      certKicker:'01 / CREDENTIALS',
      certMainTitle:'Credentials that back the work.',
      certMainIntro:'Professional certification and internship completion, with original documents available to view in full.',
      certProfessional:'PROFESSIONAL CERTIFICATION',
      certBNSPDesc:'National competency certification in Enterprise Architecture, issued 27 November 2025.',
      certInternship:'INTERNSHIP COMPLETION',
      certInternshipTitle:'Software Development Internship',
      certInternshipDesc:'Internship completed between 23 June and 29 August 2025. Certificate issued 3 September 2025.',
      certView:'Enlarge certificate',
      certDownload:'Download certificate ↓',
      closeDemo:'Close',
      internDetail1:'Developed and debugged Laravel/Livewire reporting screens for Fallout and Pelurusan work orders.',
      internDetail2:'Integrated Telegram Bot API for guided field reporting and operational notifications.',
      internDetail3:'Built a Node.js Bot KML prototype for ODC/ODP mapping, route waypoints, and KML/CSV exports.'
    },
    id:{
      navCredentials:'Sertifikat',
      certKicker:'01 / SERTIFIKASI',
      certMainTitle:'Sertifikasi dan pengalaman yang terdokumentasi.',
      certMainIntro:'Sertifikat kompetensi profesi dan kelulusan magang dapat dilihat langsung dalam ukuran penuh.',
      certProfessional:'SERTIFIKASI PROFESI',
      certBNSPDesc:'Sertifikasi kompetensi nasional di bidang Enterprise Architecture, terbit 27 November 2025.',
      certInternship:'SERTIFIKAT MAGANG',
      certInternshipTitle:'Magang Software Development',
      certInternshipDesc:'Magang 23 Juni hingga 29 Agustus 2025. Sertifikat diterbitkan 3 September 2025.',
      certView:'Perbesar sertifikat',
      certDownload:'Unduh sertifikat ↓',
      closeDemo:'Tutup',
      internDetail1:'Mengembangkan dan memperbaiki tampilan laporan Fallout dan Pelurusan menggunakan Laravel/Livewire.',
      internDetail2:'Mengintegrasikan Telegram Bot API untuk pelaporan lapangan dan notifikasi operasional.',
      internDetail3:'Mengembangkan prototipe Bot KML berbasis Node.js untuk pemetaan ODC/ODP, waypoint, dan ekspor KML/CSV.'
    }
  };
  let lang='en';
  try {lang=localStorage.getItem('kfh-language')==='id'?'id':'en'} catch(e){}
  const dialog=document.getElementById('certificateDialog');
  const close=document.getElementById('closeCertificate');
  const certs={
    bnsp:{src:'assets/media/preview-18.jpg',name:'BNSP — Certified Enterprise Architect'},
    internship:{src:'assets/media/preview-19.jpg',name:'Infranexia — Internship Certificate'}
  };
  const sync = () => {
    document.querySelectorAll('[data-t]').forEach(el => {
      if(translations[lang][el.dataset.t]) el.textContent=translations[lang][el.dataset.t];
    });
  };
  document.querySelectorAll('[data-language]').forEach(b => b.addEventListener('click', ()=> {
    lang=b.dataset.language;
    sync();
  }));
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', ()=> {
    lang=b.dataset.lang;
    sync();
  }));
  document.addEventListener('click', event => {
    const btn=event.target.closest('[data-certificate]');
    if(!btn)return;
    const c=certs[btn.dataset.certificate];if(!c)return;
    document.getElementById('certificateTitle').textContent=c.name;
    const img=document.getElementById('certificateImage');img.src=c.src;img.alt=c.name;
    document.getElementById('certificateOriginal').href=c.src;
    if(!dialog.open)dialog.showModal();
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  sync();
})();

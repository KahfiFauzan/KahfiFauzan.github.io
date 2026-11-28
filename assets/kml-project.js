/*
 * Infranexia KML Incident Assistant: source-grounded, synthetic portfolio demo.
 * No real ODP/ODC network data, real user locations, telegram requests or API calls.
 * Loaded after original projects and timeline; preserving original project indices.
 */
const kmlProject = {
  type: 'Internship prototype / Jul–Aug 2025',
  title: 'Infranexia KML Incident Assistant',
  desc: 'Telegram-based proof of concept for placing ODC/ODP and other field assets, recording cable route waypoints, estimating distances, and preparing KML and CSV RAB reports.',
  tags: ['Node.js', 'Telegram Bot API', 'Geoapify / OSM', 'SQLite', 'KML', 'Haversine', 'CSV / RAB'],
  filter: 'integration',
  repo: 'BotKML',
  gallery: [
    ['Synthetic asset and cable mapping overview', 'assets/media/kml-map-preview.svg'],
    ['Source-based Telegram mapping workflow', 'assets/media/kml-workflow-preview.svg']
  ],
  source: 'Illustrative diagrams reconstructed from BotKML/index.js and generateReports.js. The diagrams use synthetic labels and schematic coordinates; not screenshots from operational networks.',
  problem: 'Field mapping workflows need an easier way to record telecom asset locations, record a cable path and prepare initial quantity/cost reports. Requirements changed as the internship prototype evolved.',
  contribution: 'Developed a Node.js Telegram mapping bot prototype with location submission, asset selection, SQLite persistence, simple waypoint distance estimation, KML asset export and CSV cost reporting. An end-to-end operational deployment has not been verified.',
  result: 'The source supports asset point entry, route waypoint entry, Haversine distance sums, Geoapify static-map requests, KML asset markers and a CSV RAB generator. It does not implement live fault detection, automatic nearest ODP/ODC selection or accurate road/cable routing. Further production rollout did not proceed.',
  projectPeriod: 'Jul–Aug 2025 · Internship prototype',
  projectPeriodDetail: 'BotKML was created on GitHub in July 2025. The internship was held during June–August 2025; this was a prototype rather than a verified production application.'
};
projects.push(kmlProject);
const kmlIndex = projects.length - 1;
const kmlInitial = [
  {id:'ODC-01',kind:'ODC',x:20,y:24},
  {id:'ODP-A',kind:'ODP',x:55,y:40},
  {id:'ODP-B',kind:'ODP',x:78,y:70}
];
const kmlRoutes = {
  direct: [{x:20,y:24},{x:55,y:40},{x:78,y:70}],
  detour: [{x:20,y:24},{x:36,y:22},{x:43,y:53},{x:67,y:58},{x:78,y:70}]
};
let kmlState = {route:'detour',showLabels:true,showNetwork:true};
function kmlHaversine(a,b){
  const r=6371000, lat0=-6.91, lon0=107.63, k=0.0048;
  const toCoord=p=>({lat:lat0+(50-p.y)*k/100,lon:lon0+(p.x-50)*k/100});
  const u=toCoord(a),v=toCoord(b);
  const rad=x=>x*Math.PI/180;
  const dLat=rad(v.lat-u.lat),dLon=rad(v.lon-u.lon);
  const s=Math.sin(dLat/2)**2+Math.cos(rad(u.lat))*Math.cos(rad(v.lat))*Math.sin(dLon/2)**2;
  return r*2*Math.atan2(Math.sqrt(s),Math.sqrt(1-s));
}
function kmlDistance(points){return Math.round(points.slice(1).reduce((total,p,i)=>total+kmlHaversine(points[i],p),0));}
function kmlDraw(){
  const root=document.getElementById('kmlInteractive');if(!root)return;
  const path=kmlRoutes[kmlState.route];
  const escHtml=typeof esc==='function'?esc:(s=>String(s));
  const poly=path.map(p=>(p.x*7.5).toFixed(1)+','+(p.y*4.4).toFixed(1)).join(' ');
  const assetNodes=kmlInitial.map((p,i)=>{
    const cx=p.x*7.5,cy=p.y*4.4,isOdc=p.kind==='ODC';
    return '<g><circle cx="'+cx+'" cy="'+cy+'" r="13" fill="'+(isOdc?'#f6ac41':'#33b77b')+'" stroke="#ffffff" stroke-width="4"/>'+
      (kmlState.showLabels?'<rect x="'+(cx-37)+'" y="'+(cy-39)+'" width="74" height="24" rx="7" fill="#ffffff" opacity=".98"/><text x="'+cx+'" y="'+(cy-23)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#183b59">'+p.id+'</text>':'')+
      '</g>';
  }).join('');
  const waypoints=path.slice(1,-1).map(p=>'<circle cx="'+(p.x*7.5)+'" cy="'+(p.y*4.4)+'" r="5" fill="#fff" stroke="#1b65b9" stroke-width="3"/>').join('');
  const distance=kmlDistance(path);
  root.innerHTML=
    '<div class="kml-preview-head"><div><div class="eyebrow">BROWSER DEMO · SYNTHETIC DATA</div><h3>Asset Mapping & Cable Route</h3><p>Explore a source-based approximation of the BotKML workflow. This illustration does not reveal or locate real network assets.</p></div><a class="btn" href="https://github.com/KahfiFauzan/BotKML" target="_blank" rel="noopener noreferrer">Source code ↗</a></div>'+
    '<div class="kml-demo-layout"><div class="kml-map-wrap"><div class="kml-map-top"><span>SCHEMATIC FIELD MAP</span><span>NOT GEOGRAPHICALLY ACCURATE</span></div>'+
    '<svg viewBox="0 0 750 440" role="img" aria-label="Synthetic sample map showing one ODC and two ODP nodes linked by a selectable cable route" xmlns="http://www.w3.org/2000/svg">'+
    '<defs><pattern id="kmGrid" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#d7e9e9" stroke-width="1"/></pattern></defs>'+
    '<rect width="750" height="440" fill="#eaf5f5"/><rect width="750" height="440" fill="url(#kmGrid)"/>'+
    '<path d="M-20 290L160 240L325 270L510 195L780 220 M100 -20L240 105L360 195L570 350L670 470" stroke="#c1d2d9" stroke-width="35" fill="none"/>'+
    '<path d="M-20 290L160 240L325 270L510 195L780 220 M100 -20L240 105L360 195L570 350L670 470" stroke="#fff" stroke-width="24" fill="none"/>'+
    '<path d="M450 -20C420 110 500 170 460 275S525 410 510 470" stroke="#9ddacc" stroke-width="26" fill="none" opacity=".65"/>'+
    '<g opacity=".68" fill="#a4d8b5"><rect x="26" y="48" width="88" height="44" rx="6"/><rect x="530" y="27" width="135" height="72" rx="8"/><rect x="72" y="327" width="139" height="67" rx="7"/></g>'+
    (kmlState.showNetwork?'<polyline points="'+poly+'" fill="none" stroke="#ffffff" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><polyline points="'+poly+'" fill="none" stroke="#1b65b9" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 7"/>'+waypoints:'')+
    assetNodes+'<rect x="18" y="400" width="255" height="27" rx="8" fill="#fff" opacity=".95"/><text x="30" y="418" fill="#315976" font-size="12">Schematic only · Sample labels &amp; geometry</text></svg>'+
    '<div class="kml-map-legend"><span><i class="kml-dot odc"></i>ODC</span><span><i class="kml-dot odp"></i>ODP</span><span><i class="kml-dash"></i>Cable waypoints</span></div></div>'+
    '<aside class="kml-control-panel"><div class="kml-panel-top"><span class="kml-panel-icon">⌁</span><div><b>Prototype controls</b><small>All values are illustrative</small></div></div>'+
    '<div class="kml-control-group"><strong>Route scenario</strong><div class="kml-toggle-group">'+
    '<button type="button" class="btn '+(kmlState.route==='direct'?'primary':'')+'" onclick="kmlChooseRoute(\'direct\')">Straight segments</button>'+
    '<button type="button" class="btn '+(kmlState.route==='detour'?'primary':'')+'" onclick="kmlChooseRoute(\'detour\')">Extra waypoints</button></div></div>'+
    '<div class="kml-control-group"><label><input type="checkbox" '+(kmlState.showLabels?'checked':'')+' onchange="kmlSetOption(\'showLabels\',this.checked)"> Show asset labels</label><label><input type="checkbox" '+(kmlState.showNetwork?'checked':'')+' onchange="kmlSetOption(\'showNetwork\',this.checked)"> Show cable path</label></div>'+
    '<div class="kml-stat-grid"><div><span>Sample assets</span><strong>3</strong><small>1 ODC · 2 ODP</small></div><div><span>Waypoint count</span><strong>'+path.length+'</strong><small>From selected scenario</small></div><div class="wide"><span>Estimated straight-line segments</span><strong>'+distance.toLocaleString('en-US')+' m</strong><small>Illustrative Haversine sum, not real surveyed cable length</small></div></div>'+
    '<button class="btn primary kml-download" onclick="kmlExportSample()">Export sample KML ↓</button>'+
    '<p class="kml-caveat">Original BotKML exports KML asset placemarks. This portfolio export contains synthetic demo points only. The map and figures are not field measurements.</p></aside></div>'+
    '<div class="kml-capabilities"><div><b>Implemented in source</b><p>Telegram location input, selectable assets, SQLite, Haversine distance, Geoapify static-map request, KML markers and CSV RAB report generator.</p></div><div><b>Not implemented / not verified</b><p>Automatic nearest ODP/ODC search, real fault detection, real network integration, road-following route distance, or production rollout.</p></div></div>';
}
function kmlChooseRoute(value){if(value!=='direct'&&value!=='detour')return;kmlState.route=value;kmlDraw();}
function kmlSetOption(key,value){if(key==='showLabels'||key==='showNetwork'){kmlState[key]=!!value;kmlDraw();}}
function kmlExportSample(){
  const nodes=kmlInitial;
  const encodeXml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const kml='<?xml version="1.0" encoding="UTF-8"?>\n'+
    '<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Portfolio synthetic sample only</name>'+
    nodes.map(p=>{
      const lat=-6.91+(50-p.y)*0.0048/100;
      const lon=107.63+(p.x-50)*0.0048/100;
      return '<Placemark><name>'+encodeXml(p.id)+'</name><description>Fictional portfolio sample; not an operational network node</description><Point><coordinates>'+lon.toFixed(7)+','+lat.toFixed(7)+',0</coordinates></Point></Placemark>';
    }).join('')+'</Document></kml>';
  const blob=new Blob([kml],{type:'application/vnd.google-earth.kml+xml;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='infranexia-kml-demo-synthetic.kml';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
const kmlPreviousDemo=renderDemo;
renderDemo=function(){if(projects[current]===kmlProject){kmlDraw();return;}return kmlPreviousDemo();};
const kmlPreviousGallery=renderGallery;
renderGallery=function(){
  kmlPreviousGallery();
  if(projects[current]===kmlProject){const callout=content.querySelector('.callout');if(callout)callout.textContent='These are original portfolio diagrams designed from the documented prototype workflow, not screenshots of a deployed system. All visual data are synthetic.';}
};
const kmlPreviousRenderMode=renderMode;
renderMode=function(){
  kmlPreviousRenderMode();
  if(projects[current]===kmlProject){const buttons=tabs.querySelectorAll('button');if(buttons[0])buttons[0].textContent='Visual diagrams';if(buttons[1])buttons[1].textContent='Interactive prototype';}
};
init();decorateProjects();
const kmlCard=document.querySelectorAll('#projectCards .project')[kmlIndex];
if(kmlCard){
  kmlCard.id='infranexia-kml-project';
  kmlCard.classList.add('kml-featured');
  const note=kmlCard.querySelector('.preview-label span:first-child');if(note)note.textContent='Source-based visual · Synthetic';
  const buttons=kmlCard.querySelectorAll('.actions button');
  if(buttons[0])buttons[0].textContent='Visual diagrams ↗';
  if(buttons[1])buttons[1].textContent='Interactive prototype ▶';
}
const kmlPeriod=kmlCard&&kmlCard.querySelector('.project-body h3');
if(kmlPeriod){const time=document.createElement('div');time.className='project-period';time.innerHTML='<span class="project-period-dot" aria-hidden="true">◷</span><span>Jul–Aug 2025 · Internship prototype</span>';kmlPeriod.insertAdjacentElement('afterend',time);}
const oldCase=renderCase;
renderCase=function(){
  oldCase();
  if(projects[current]!==kmlProject)return;
  const title=content.querySelector('.case h2');
  if(title){
    const period=document.createElement('div');period.className='case-project-period';period.innerHTML='<strong>Project period: </strong><span>Jul–Aug 2025 · Internship prototype</span>';
    title.insertAdjacentElement('afterend',period);
  }
  const buttons=content.querySelectorAll('.case .actions button');
  if(buttons[0])buttons[0].textContent='View diagrams';
  if(buttons[1])buttons[1].textContent='Try interactive prototype';
};
const total=document.getElementById('featuredProjectTotal');if(total)total.textContent=String(projects.length).padStart(2,'0');

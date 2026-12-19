const $=s=>document.querySelector(s);
const main=$('main'), menu=$('nav'), dock=$('footer');
const icons={
 'Data Lab':'<path fill="#e4a1b7" d="M5 6h26v19H5z"/><path fill="#513754" d="M8 9h20v13H8z"/><path d="M5 25h26l3 4H2z"/><path stroke="#ffbca4" stroke-width="3" d="M12 20v-4m6 4v-7m6 7V10"/>',
 Films:'<path fill="#e78d9e" d="M5 16h26v13H5z"/><path d="M5 16v-5l24-7 1 5zM5 16h26v4H5z"/><path d="M9 15l3-6m5 4 3-6m4 4 3-6M9 20l4-4m4 4 4-4m4 4 4-4"/><path fill="#fff4d6" stroke="none" d="M16 21v7l6-4z"/>',
 Photos:'<path d="M2 6l22-3 3 22-22 3z"/><g transform="rotate(9 20 16)"><path d="M9 5h22v24H9z"/><path fill="#bc98ba" d="M12 8h16v15H12z"/><path fill="#855879" stroke="none" d="M12 21l7-10 9 10v2H12z"/><path fill="white" stroke="none" d="M15 17l4-6 5 6-5-2z"/></g>',
 Terminal:'<rect x="4" y="5" width="28" height="23" rx="2" fill="#503750"/><path fill="#dd99a9" d="M4 5h28v6H4z"/><path d="M7 8h2m2 0h2"/><path fill="none" stroke="#b7ffdc" d="M9 14l5 5-5 5m8-1h7"/>',
 'Résumé':'<path d="M8 3h14l7 7v20H8z"/><path fill="#ec9e9b" d="M22 3v7h7"/><path d="M12 15h13m-13 5h13m-13 5h9"/><path fill="#885b74" d="M12 7h5v4h-5z"/>',
 Mail:'<path d="M3 7h30v21H3z"/><path fill="#f6ced0" d="M3 28l15-13 15 13z"/><path d="M3 7l15 13L33 7z"/><path stroke="none" fill="#f06381" d="M14 13h3v1h2v-1h3v4l-4 4-4-4z"/>'
};
function svg(body,box='0 0 36 33'){
 return '<svg aria-hidden="true" viewBox="'+box+'" fill="#fff1d7" stroke="#392334" stroke-width="1.4" stroke-linejoin="round">'+body+'</svg>';
}
const camera=svg(`<path fill="#d7a6a3" d="M16 16l12-7h24l7 6v18l-28 4-15-5z"/>
<path fill="#784966" d="M31 9l15-6h15v6l-10 5H31z"/><path fill="#39283f" d="M51 5l10-4 5 3v7l-7 3-5-3z"/>
<path fill="#eac4b0" d="M16 16h18v21H16z"/><path fill="#76546c" d="M17 18h14v16H17z"/>
<circle cx="20" cy="26" r="10" fill="#ac8697"/><circle cx="20" cy="26" r="7" fill="#302039"/><path stroke="#fce1cf" d="M16 27v-4h3"/>
<path fill="#ed726a" d="M35 17h4v4h-4z"/><path fill="#58334e" d="M41 20h23v17H41z"/><path fill="#ffb797" d="M44 23h17v11H44z"/>
<path fill="#966483" stroke="none" d="M44 33l9-9 8 9z"/><path fill="white" stroke="none" d="M49 28l4-4 4 4-4-1z"/>
<path fill="#ffcd67" stroke-width=".8" d="M5 9l1 4 3 1-3 1-1 4-1-4-3-1 3-1zM72 19l1 4 3 1-3 1-1 4-1-4-3-1 3-1zM16 2v6m-3-3h6"/>`,'0 0 78 43');
const pug='<img src="scenes/pug.svg" alt="">';
const projects=`<div class="list">

<button data-app="Portfolio" data-view="web">Web Apps →</button>
<button data-app="Portfolio" data-view="photo">Photo archive →</button>
<a href="work.html">Experience ↗</a>
<a href="https://cheyenne-kim.github.io/ap-calc-ab/ap-calc-study.html">AP Calculus AB ↗</a>
<a href="https://cheyenne-kim.github.io/apush-study-guide/apush-study.html">AP US History ↗</a>
<a href="https://cascadefitnessproject.github.io">Cascade Fitness Project ↗</a>
<button data-app="Data Lab">Data Lab →</button><button data-app="Films">Film archive →</button></div>`;
const photos=COLLECTIONS.map(col=>col.photos[0]);
const content={
 Welcome:'<button class="pug" aria-label="Wake the pug">'+pug+'</button><div class="slate">'+camera+'</div><h1>Cheyenne Kim</h1><p style="text-wrap: balance">I build software and tell stories with data, film and photography.</p><button class="action" data-app="Projects">Explore projects →</button><button class="action secondary" data-app="About me">About me</button><div class="leader" aria-hidden="true"></div>',
 'About me':personalPage(),
 Bookshelf:'',
 Projects:projects,
 Films:'<div class="player"></div><div class="film-details" aria-live="polite"></div><div class="list">'+films.map(([id,name])=>'<button data-film="'+id+'">▶ '+name+'</button>').join('')+'<button data-app="Portfolio" data-view="video">Complete portfolio →</button></div>',
 'Data Lab':`<div class="filters lab-tabs" role="group" aria-label="Case studies">${studies.map((study,i)=>`<button data-job="${i}">${study.short}</button>`).join('')}</div>
 <article class="study"></article>
 <a href="work.html">Experience ↗</a> · <button data-app="Résumé">Résumé →</button>`,
 Terminal:'<pre>CheyenneOS v1.0\nType help for commands.</pre><form>ck ~ $ <input aria-label="Terminal command" autocomplete="off" spellcheck="false"></form>'+projects,
 Photos:'<img class="photo" alt=""><p class="album-name" aria-live="polite"></p><button class="action" data-step="-1">←</button><button class="action" data-step="1">→</button> <button data-app="Portfolio" data-view="photo">Portfolio galleries →</button>'+pixiesetLink,
 'Résumé':'<h2>Cheyenne Kim</h2><p>Data Analyst II, Medical Economics at Centene. Previously a Full-Stack Software Engineer in Asset Management at Goldman Sachs.</p><p>University of Pennsylvania • M.S.E. in Data Science<br>Duke • Computer Science, with minors in Cinematic Arts and Visual Media Studies</p><a class="action" href="Cheyenne_Kim_Resume.pdf">Open résumé ↗</a> <a href="Cheyenne_Kim_Resume.docx" download>Word file ↓</a>',
 Mail:'<h2>Get in touch</h2><a href="mailto:00cheyennekim@gmail.com">00cheyennekim@gmail.com</a><div class="list"><a href="https://linkedin.com/in/cheyenne-kim-069908174">LinkedIn ↗</a><a href="https://github.com/cheyenne-kim">GitHub ↗</a><a href="https://instagram.com/cykimfilm">Instagram ↗</a></div>',
 Help:'<h2>CheyenneOS</h2><p>Click an icon to open it. Drag a title bar to move a window. Use − to minimize, □ to expand and × to close.</p><p>Find minimized windows at the bottom. Choose File to reopen any app.</p>'
};
icons.Bookshelf=littleBooks;
icons['About me']='<path fill="#ffddba" d="M3 4h30v25H3z"/><image href="scenes/ck-idle.svg" x="7" y="5" width="22" height="22"/>';
const desktopOrder=['Data Lab','Films','Photos','Terminal','About me','Résumé','Bookshelf','Mail'];
for(const name of desktopOrder){
 const icon=icons[name];
 $('#icons').insertAdjacentHTML('beforeend','<button data-app="'+name+'">'+svg(icon)+'<span>'+name+'</span></button>');
}
let z=1;
const windows=new Map();
const page=$('#page');
if(page)content[page.dataset.title]=page.innerHTML;
content.Portfolio=catalog.innerHTML;
function front(win){
 document.querySelector('.front')?.classList.remove('front');
 win.classList.add('front');
 win.style.zIndex=++z;
}
function move(win,x,y){
 win.style.transform='none';
 win.style.left=Math.max(0,Math.min(main.clientWidth-win.offsetWidth-6,x))+'px';
 win.style.top=Math.max(0,Math.min(main.clientHeight-win.offsetHeight-8,y))+'px';
}
function launch(name){
 if(windows.has(name)){
  const win=windows.get(name);
  win.hidden=false;
  win.task?.remove();
  if(win.style.transform==='none')move(win,win.offsetLeft,win.offsetTop);
  front(win);
  win.querySelector('input')?.focus();
  return;
 }
 const win=$('template').content.firstElementChild.cloneNode(true);
 windows.set(name,win);
 win.dataset.name=name;
 const bar=win.querySelector('.bar'),body=win.querySelector('.content');
 const pose=({'About me':'idle',Photos:'camera',Films:'camera','Data Lab':'laptop',Terminal:'laptop',Projects:'laptop'})[name];
 if(pose) bar.insertAdjacentHTML('afterbegin',portrait(pose));
 bar.querySelector('span').textContent=name==='Welcome'?'Opening titles':name;
 body.innerHTML=content[name];
 main.append(win);
 front(win);
 win.onpointerdown=()=>front(win);
 const bounds=new ResizeObserver(()=>{
  if(!win.hidden && !win.classList.contains('max') && win.style.transform==='none'){
   move(win,win.offsetLeft,win.offsetTop);
  }
 });
 bounds.observe(win);
 const [min,max,close]=bar.querySelectorAll('button');
 close.onclick=()=>{
  bounds.disconnect();win.remove();windows.delete(name);
  if(page && name===page.dataset.title) location.href='index.html';
 };
 min.onclick=()=>{
  win.hidden=true;
  win.querySelectorAll('.preview iframe').forEach(frame=>frame.replaceWith(frame.posterButton));
  win.task=document.createElement('button');
  win.task.textContent=name;
  win.task.dataset.app=name;
  dock.append(win.task);
 };
 max.onclick=()=>{
  const full=win.classList.toggle('max');
  max.title=full?'Restore':'Maximize';
  max.setAttribute('aria-label',max.title);
 };
 bar.onpointerdown=e=>{
  if(e.target.closest('button')||win.classList.contains('max'))return;
  bar.setPointerCapture(e.pointerId);
  const x=e.clientX-win.getBoundingClientRect().left;
  const y=e.clientY-win.getBoundingClientRect().top+main.getBoundingClientRect().top;
  bar.onpointermove=evt=>move(win,evt.clientX-x,evt.clientY-y);
  bar.onlostpointercapture=()=>bar.onpointermove=null;
 };
 if(name==='Portfolio'||name===page?.dataset.title){
  win.classList.add('archive');
  if(name==='Portfolio'){
   setupStudies(body);
   body.querySelector('#tab-data').innerHTML=content['Data Lab'];
   renderCollections(body.querySelector('#collections-grid'));
   body.querySelectorAll('[data-preview]').forEach(host=>preview(host,host.dataset.preview,host.closest('.video-item').querySelector('.video-title').textContent));
   const tabs=[...body.querySelectorAll('[data-tab]')];
   const select=key=>{
    const selected=tabs.find(el=>el.dataset.tab===key)||tabs[0];
    body.classList.toggle("cinema",selected.dataset.tab==="video");
    tabs.forEach(el=>{
     el.classList.toggle('active',el===selected);
     el.setAttribute('aria-pressed',el===selected);
     body.querySelector('#tab-'+el.dataset.tab).hidden=el!==selected;
    });
    body.querySelectorAll('.preview iframe').forEach(frame=>frame.replaceWith(frame.posterButton));
    body.scrollTop=0;
   };
   win.selectView=select;
   const standalone=page?.dataset.title==='Portfolio';
   tabs.forEach(el=>el.onclick=()=>{
    if(standalone)history.replaceState(null,'','#'+el.dataset.tab);
    select(el.dataset.tab);
   });
   select(standalone?location.hash.slice(1):'video');
  }
 }
 if(name==='About me') win.classList.add('profile');
 if(name==='Bookshelf') openShelf(body);
 if(name==='Welcome'){
  body.classList.add('welcome');
  const pet=body.querySelector('.pug');
  pet.onclick=()=>{
   const awake=pet.classList.toggle('awake');
   pet.setAttribute('aria-label',awake?'Let the pug sleep':'Wake the pug');
  };
 }
 if(name==='Data Lab'||name==='Portfolio'){
  const options=body.querySelectorAll('[data-job]');
  options.forEach((btn,i)=>btn.onclick=()=>{
   options.forEach(b=>b.setAttribute('aria-pressed',b===btn));
   showStudy(body.querySelector('.study'),studies[i]);
  });
  options[0].click();
 }
 if(name==='Films'){
  body.classList.add('cinema');
  const buttons=[...body.querySelectorAll('[data-film]')];
  buttons.forEach(btn=>{
   const still=new Image();
   still.alt='';
   still.loading='lazy';
   still.src='https://i.ytimg.com/vi/'+btn.dataset.film+'/mqdefault.jpg';
   still.onerror=()=>still.remove();
   btn.prepend(still);
  });
  function choose(btn,play){
   buttons.forEach(b=>b.classList.toggle('selected',b===btn));
   const player=body.querySelector('.player');
   const [id,title,info]=films.find(([id])=>id===btn.dataset.film);
   body.querySelector('.film-details').replaceChildren(info.cloneNode(true));
   preview(player,id,title);
   if(play && /^https?:$/.test(location.protocol))player.querySelector('button').click();
   body.scrollTop=0;
  }
  buttons.forEach(btn=>btn.onclick=()=>choose(btn,true));
  choose(buttons[0],false);
 }
 if(name==='Photos'){
  let i=0;
  const img=body.querySelector('img');
  const cover=document.createElement('button');
  cover.className='album-cover';
  img.replaceWith(cover);
  cover.append(img);
  cover.onclick=()=>openGallery(i,0,cover);
  function showCover(){
   img.src=photos[i];
   img.alt=COLLECTIONS[i].name;
   cover.setAttribute('aria-label','Open '+img.alt);
   body.querySelector('.album-name').textContent=COLLECTIONS[i].name+'  ·  '+(i+1)+' / '+photos.length;
  }
  showCover();
  body.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>{
   i=(i+Number(btn.dataset.step)+photos.length)%photos.length;
   showCover();
  });
 }
 if(name==='Terminal'){
  body.classList.add('terminal');
  const input=body.querySelector('input'),log=body.querySelector('pre');
  input.focus();
  body.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const command=input.value.trim().toLowerCase();
   input.value='';
   if(command==='clear'){log.textContent='';return}
   const app=new Map([['projects','Projects'],['films','Films'],['photos','Photos'],['contact','Mail'],['resume','Résumé'],['data','Data Lab']]).get(command);
   log.textContent+='\n$ '+command+'\n';
   if(app)launch(app);
   else log.textContent+=command==='help'?'projects, films, photos, data, resume, contact, clear':'Unknown command. Try help.';
   input.scrollIntoView({block:'nearest'});
  };
 }
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-menu]');
 if(trigger){
  const name=trigger.dataset.menu;
  if(!menu.hidden&&menu.dataset.name===name){menu.hidden=true;return}
  menu.dataset.name=name;
  menu.innerHTML=name==='File'?Object.keys(content).map(n=>'<button data-app="'+n+'">'+n+'</button>').join(''):'<button id="wallpaper">Switch wallpaper</button><button id="hide">Show desktop</button>';
  menu.hidden=false;
  menu.style.left=Math.max(0,Math.min(trigger.offsetLeft,innerWidth-menu.offsetWidth-5))+'px';
  return;
 }
 menu.hidden=true;
 if(e.target.id==='wallpaper')document.body.classList.toggle('landscape');
 if(e.target.id==='hide')windows.forEach(win=>{if(!win.hidden)win.querySelector('.bar button').click()});
 const app=e.target.closest('[data-app]');
 if(app){
  const {app:name,view}=app.dataset;
  if(name==='Portfolio'){
   windows.get('Films')?.querySelectorAll('iframe').forEach(frame=>frame.replaceWith(frame.posterButton));
  }
  launch(name);
  if(view)windows.get(name).selectView(view);
 }
});
addEventListener('keydown',e=>{if(e.key==='Escape')menu.hidden=true});
addEventListener('resize',()=>windows.forEach(win=>{win.removeAttribute('style');if(win.classList.contains('front'))front(win)}));
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
clock();setInterval(clock,10000);
launch(page?.dataset.title || (location.hash==='#contact'?'Mail':'Welcome'));

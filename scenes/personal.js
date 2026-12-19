const libraryTitles = [
 [
  [
   "The Seven Husbands of Evelyn Hugo",
   "Taylor Jenkins Reid"
  ],
  [
   "The Extraordinary Life of Sam Hell",
   "Robert Dugoni"
  ],
  [
   "Manacled",
   "SenLinYu"
  ],
  [
   "Demon Copperhead",
   "Barbara Kingsolver"
  ]
 ],
 [
  [
   "11/22/63: A Novel",
   "Stephen  King"
  ],
  [
   "Crying on the Kitchen Floor: A Memoir",
   "Trisha Paytas"
  ],
  [
   "The House in the Cerulean Sea (Cerulean Chronicles, #1)",
   "T.J. Klune"
  ],
  [
   "Wild Dark Shore",
   "Charlotte McConaghy"
  ],
  [
   "Migrations",
   "Charlotte McConaghy"
  ],
  [
   "The Catcher in the Rye",
   "J.D. Salinger"
  ],
  [
   "Native Speaker",
   "Chang-rae Lee"
  ],
  [
   "Broken Country",
   "Clare Leslie Hall"
  ],
  [
   "The Hobbit, or There and Back Again",
   "J.R.R. Tolkien"
  ],
  [
   "It",
   "Stephen  King"
  ],
  [
   "The God of the Woods",
   "Liz    Moore"
  ],
  [
   "Heart the Lover",
   "Lily King"
  ],
  [
   "Pet Sematary",
   "Stephen  King"
  ],
  [
   "The Perks of Being a Wallflower",
   "Stephen Chbosky"
  ],
  [
   "It's Kind of a Funny Story",
   "Ned Vizzini"
  ],
  [
   "A Most Blessed and Auspicious Occasion: from Someone Who Will Love You in all Your Damaged Glory (A Vintage Short)",
   "Raphael Bob-Waksberg"
  ],
  [
   "The Anthropocene Reviewed: Essays on a Human-Centered Planet",
   "John  Green"
  ],
  [
   "The Ballad of Songbirds and Snakes (The Hunger Games, #0)",
   "Suzanne Collins"
  ],
  [
   "The Fault in Our Stars",
   "John  Green"
  ],
  [
   "Catching Fire (The Hunger Games, #2)",
   "Suzanne Collins"
  ],
  [
   "The Hunger Games (The Hunger Games, #1)",
   "Suzanne Collins"
  ],
  [
   "Someone Who Will Love You in All Your Damaged Glory",
   "Raphael Bob-Waksberg"
  ]
 ]
];

// Draw on a whole-pixel grid so the postcards stay sharp at any size.
function campus(duke){
 let art='';
 const ink='#392839',light='#fff2d3',stone=duke?'#b8a7ac':'#a0ac97',shadow=duke?'#7b7087':'#627975';
 function block(x,y,w,h,color){art+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>'}
 function roof(x,y,w,h,color){
  for(let i=0;i<h;i++){
   const dx=Math.floor((h-i-1)*w/(2*h));
   block(x+dx,y+i,w-2*dx,1,color);
  }
 }
 function tower(x,y,w,h){
  block(x,y,w,h,ink);block(x+1,y+1,w-2,h-1,stone);
  block(x+w-4,y+1,3,h-1,shadow);block(x+1,y+1,1,h-1,light);
 }
 function arch(x,y,h){
  block(x+1,y,2,h,ink);block(x,y+2,4,h-2,ink);block(x+1,y+3,1,h-4,'#eeb77f');
 }
 block(0,0,144,72,duke?'#a1c9ef':'#ffb8ac');
 block(0,33,144,27,duke?'#c5dcf4':'#ffd4ad');
 for(const [x,y] of [[9,19],[98,10],[118,28],[35,7]]){
  block(x,y,19,3,light);block(x+5,y-3,8,4,light);block(x+10,y-1,14,3,light);
 }
 block(0,57,144,15,'#809563');
 if(duke){
  block(23,38,98,22,ink);block(25,40,94,18,stone);
  for(let x=24;x<119;x+=10){
   roof(x,30,11,10,ink);roof(x+1,33,9,7,shadow);arch(x+3,42,13);
  }
  tower(57,13,30,47);
  for(const x of [60,81,54,87]){
   const y=x===60||x===81?3:9;
   tower(x,y+6,4,51-y);roof(x-1,y,6,8,ink);
  }
  for(let x=64;x<=78;x+=7)block(x,10,3,5,ink);
  for(const y of [16,32,45])block(57,y,30,2,ink);
  for(const x of [64,70,76]){arch(x,19,12);arch(x,35,9)}
  roof(65,47,14,7,ink);block(65,54,14,6,ink);block(71,52,1,8,'#936955');
 }else{
  block(20,33,104,26,ink);block(21,35,102,23,stone);
  block(21,43,102,2,shadow);
  for(let x=24;x<120;x+=8){arch(x,36,6);arch(x,47,8)}
  for(const x of [18,108,50,78]){
   tower(x,29,18,31);roof(x-1,16,20,15,ink);roof(x+2,20,14,10,'#84515a');
   for(const y of [33,45]){arch(x+4,y,9);arch(x+10,y,9)}
  }
  tower(63,21,18,39);roof(61,4,22,19,ink);roof(64,8,16,14,'#8d5559');
  block(71,1,2,9,ink);block(73,2,7,4,'#c5394a');
  block(68,25,8,8,ink);block(69,26,6,6,light);block(71,27,1,3,ink);block(71,29,3,1,ink);
  arch(67,36,8);arch(73,36,8);roof(66,45,12,7,ink);block(66,52,12,8,ink);
 }
 for(let i=0;i<12;i++)block(65-i,60+i,14+i*2,1,'#eac39d');
 for(const x of [2,124,14,112]){
  const y=x===2||x===124?29:40;
  block(x+8,y,3,64-y,ink);
  for(const [dx,dy,w,c] of [[0,8,18,'#435846'],[3,3,14,'#435846'],[1,6,14,'#758952'],[5,0,8,'#869d58'],[3,5,6,'#b7bd63']])
   block(x+dx,y+dy,w,w,c);
 }
 for(let x=1;x<143;x+=4)if(x<49||x>93)block(x,63+x%7,2,2,x%3?'#ed98a7':light);
 return '<svg aria-hidden="true" viewBox="0 0 144 72">'+art+'</svg>';
}

const littleBooks='<path fill="#bc7351" d="M2 5h32v25H2z"/><path fill="#603849" d="M5 8h26v18H5z"/><path fill="#f19caa" d="M6 10h5v16H6z"/><path fill="#9bc5ba" d="M11 9h5v17h-5z"/><path fill="#ffcf7d" d="M16 13h5v13h-5z"/><path fill="#ad9acc" d="M21 10l5-1 4 16-5 1z"/><path d="M6 14h5m0 7h5m0 1h5M2 26h32"/>';
const littleCatan=`<path fill="#c57d50" d="M2 10l16-7 16 7v14l-16 7-16-7z"/>
 <path fill="#f8cc70" d="M2 9l16-7 16 7v12l-16 7-16-7z"/>
 <path fill="#92bb75" d="M3 17l9-4 9 5 7-4 5 2v5l-15 6-15-6z"/>
 <path fill="#437861" d="M10 7l-5 9h4v4h2v-4h4z"/>
 <path fill="#ed8491" d="M16 15l6-6 6 6v7H16z"/>
 <path d="M14 16l8-8 8 8M21 22v-5h3v5"/>`;
const littleGolf='<path fill="#91b876" d="M2 21h5v-3h20v3h6v7h-6v2H7v-2H2z"/><path fill="#493347" d="M17 22h8v2h-8z"/><path d="M21 23V2"/><path fill="#ec7892" d="M21 3H7l4 5-4 5h14z"/><path fill="#fff7da" d="M6 21h4v4H6z"/>';
const portrait=pose=>'<img class="pixel-portrait" alt="" src="scenes/ck-'+pose+'.svg">';
function personalPage(){
 return `<div class="personal"><div class="bio">
   <figure><img src="hero.jpg" alt="Camera operator filming in blue stage light"><figcaption>Behind the lens ✧</figcaption></figure>
   <div><h2>Hi, I’m Cheyenne.</h2>
   <p>In Medical Economics at Centene, I analyze claims and authorization data to understand what drives medical costs and track savings. Before that, I built software for the Asset Management division at Goldman Sachs to monitor private equity and public investments.</p>
   <p>Behind the camera, I’m drawn to small gestures. A glance across a garden. A graduate checking her lip gloss.</p>
   <p>Off the clock, you’ll find me reading, playing golf, or trying to trade sheep for brick in Catan.</p></div></div>
   <div class="campuses">
    <article>${campus(true)}<b>Duke University · 2022</b><p>I majored in Computer Science and minored in Cinematic Arts and Visual Media Studies.</p></article>
    <article>${campus(false)}<b>University of Pennsylvania · 2026</b><p>I earned my Master’s in Data Science at Penn.</p></article>
   </div>
   <div class="pastimes"><button data-app="Bookshelf">${svg(littleBooks)}My bookshelf ↗</button>
   <span>${svg(littleGolf)}Golf</span><span>${svg(littleCatan)}Catan</span><button class="action" data-app="Mail">Get in touch</button></div></div>`;
}

function openShelf(body){
 body.innerHTML=`<div class="shelf-heading">${portrait('reading')}<h2>Cheyenne’s Bookshelf</h2></div>
  <div class="filters"><button>Currently reading</button><button>Five-star reads</button></div>
  <div class="bookcase"></div>
  <div class="book-note" aria-live="polite"><b></b><span></span></div>
  <div class="shelf-nav"><button aria-label="Previous shelf">←</button><span></span><button aria-label="Next shelf">→</button></div>`;
 const tabs=body.querySelectorAll('.filters button');
 const bookcase=body.querySelector('.bookcase');
 const note=body.querySelector('.book-note');
 const [back,next]=body.querySelectorAll('.shelf-nav button');
 const colors=['#9d4261','#31575a','#654971','#874532','#374772','#566232','#663142'];
 let group=0,pageIndex=0;
 function render(){
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===group));
  const books=libraryTitles[group];
  const start=pageIndex*6;
  bookcase.replaceChildren();
  books.slice(start,start+6).forEach(([title,author],i)=>{
   const book=document.createElement('button');
   book.style.setProperty('--cloth',colors[(start+i)%colors.length]);
   book.style.height=[96,90,100,88,95,92][i]+'%';
   book.setAttribute('aria-label',title+' by '+author);
   const spine=document.createElement('span');
   spine.textContent=title;
   book.append(spine);
   book.onclick=()=>{
    for(const sibling of bookcase.children)sibling.setAttribute('aria-pressed',sibling===book);
    note.querySelector('b').textContent=title;
    note.querySelector('span').textContent=author;
    note.style.borderColor=book.style.getPropertyValue('--cloth');
   };
   bookcase.append(book);
  });
  bookcase.firstElementChild.click();
  back.disabled=pageIndex===0;
  next.disabled=start+6>=books.length;
  body.querySelector('.shelf-nav span').textContent=(start+1)+'–'+Math.min(start+6,books.length)+' of '+books.length;
 }
 tabs.forEach((tab,i)=>tab.onclick=()=>{group=i;pageIndex=0;render()});
 back.onclick=()=>{pageIndex--;render()};
 next.onclick=()=>{pageIndex++;render()};
 render();
}

const pixiesetLink = '<a class="pixieset-link" href="https://cheyennekimphotography.pixieset.com/" target="_blank" rel="noopener noreferrer">View galleries on Pixieset ↗</a>';
// The desktop app and standalone portfolio share one catalog.
const catalog=document.createElement('template');
catalog.innerHTML=`
<div class="portfolio-tabs">
        <button class="tab-btn active" data-tab="video">Films</button>
        <button class="tab-btn" data-tab="photo">Photography</button>
        <button class="tab-btn" data-tab="web">Web Apps</button>
        <button class="tab-btn" data-tab="data">Data Lab</button>
      </div>

      <div class="tab-panel" id="tab-data" hidden></div>
      <!-- Videography -->
      <!-- HOW TO ADD A VIDEO:
           Get the video ID from the YouTube URL (after "watch?v=")
           and add it to a new <div class="video-item"> block below. -->
      <div class="tab-panel active" id="tab-video">
        <div class="video-grid">

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="07CrqYUhn84"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">interlude, an experimental film</p>
                <span class="video-award">Best Cinematography — Duke Film Festival</span>
              </div>
              <ul class="video-roles"><li>Writer</li><li>Director</li><li>Cinematographer</li><li>Editor</li></ul>
              <p class="video-desc">An experimental film exploring the human experience through the five senses.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="ngNk-hBwsmc"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">fruit, etc.</p>
              </div>
              <ul class="video-roles"><li>Writer</li><li>Director</li><li>Cinematographer</li><li>Editor</li></ul>
              <p class="video-desc">A short film exploring the relationship between immigrant mothers and their children.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="ybXO7-4nJBI"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">it goes on. (16mm)</p>
              </div>
              <ul class="video-roles"><li>Writer</li><li>Director</li><li>Cinematographer</li><li>Editor</li></ul>
              <p class="video-desc">Shot on 16mm film. A short film that exposes the effects of burnout and maturity.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="gjnXVUcVzZY"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">to be here, now</p>
              </div>
              <ul class="video-roles"><li>Writer</li><li>Director</li><li>Cinematographer</li><li>Editor</li></ul>
              <p class="video-desc">Made entirely of footage from the COVID-19 pandemic, portraying the mundane yet exciting experiences of solitude and community while growing into an adult during quarantine.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="guutkqYjLNw"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">9 to 5</p>
              </div>
              <ul class="video-roles"><li>Editor</li></ul>
              <p class="video-desc">A short film composed entirely of stock footage demonstrating the neverending nature of the 9-to-5.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="ERblYvdubqE"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">Can I Go 1-0?</p>
              </div>
              <ul class="video-roles"><li>Editor</li></ul>
              <p class="video-desc">A golf YouTube video. Learned shot tracing and techniques for making dynamic, engaging sports content.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="7ZLoJ5LNM68"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">East Campus Tour</p>
              </div>
              <ul class="video-roles"><li>Editor</li></ul>
              <p class="video-desc">A campus tour of Duke University's East Campus. Hand-drew all motion graphics and animations.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="mxG2AcK1g0o"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">What's Surgery Like at Duke Children's Hospital</p>
              </div>
              <ul class="video-roles"><li>Videographer</li><li>Editor</li></ul>
              <p class="video-desc">A pre-surgery walkthrough tour shot at Duke Pediatrics Hospital to help families prepare.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="wzByWOKEczM"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">Northridge Auto Spa</p>
              </div>
              <ul class="video-roles"><li>Videographer</li><li>Editor</li></ul>
              <p class="video-desc">Commercial ad for an auto spa in Raleigh, North Carolina.</p>
            </div>
          </div>

          <div class="video-item">
            <div class="video-wrap">
              <div data-preview="G8I6JP6JH30"></div>
            </div>
            <div class="video-info">
              <div class="video-title-row">
                <p class="video-title">The Sexpert</p>
              </div>
              <ul class="video-roles"><li>Director of Photography</li><li>Colorist</li></ul>
              <p class="video-desc">Pilot episode created for a Duke University thesis project. Also served as color corrector in post-production.</p>
            </div>
          </div>

        </div>
      </div>

      <!-- Photography -->
      <!-- HOW TO ADD A PHOTO:
           Download photos from Instagram and put them in a /photos folder,
           then set src="photos/filename.jpg". Each <a href=""> can link
           to the specific Instagram post. Copy a whole block to add more. -->
      <div class="tab-panel" id="tab-photo">
        ${pixiesetLink}
        <div id="collections-grid" class="collections-grid"></div>
      </div>

      <!-- Web Apps -->
      <div class="tab-panel" id="tab-web">
        <div class="web-project-grid">
          <article class="web-project-card compass">
            <div class="web-project-top"><span>CIS 5500 · Team project</span><span>Screenshot tour</span></div>
            <h2>Airbnb Compass</h2>
            <div class="compass-layout">
              <div>
                <p><strong>Is a higher nightly rate worth it?</strong></p>
                <p>My team built Airbnb Compass to help travelers compare a stay with nearby alternatives. We analyzed more than 250,000 listings and 5 million reviews across 10 cities, connecting nightly prices with guest ratings and host performance.</p>
                <ul class="web-project-tags"><li>React</li><li>SQL</li><li>React Leaflet</li></ul>
              </div>
              <figure aria-live="polite">
                <div class="compass-frame"><img src="scenes/compass-slide.png" loading="lazy" alt=""></div>
                <figcaption></figcaption>
              </figure>
            </div>
                <div class="compass-choices" role="group" aria-label="Choose a screenshot"></div>
          </article>

          <article class="web-project-card">
            <div class="web-project-top">
              <span class="web-project-type">Client Website</span>
              <span class="web-project-year">2025</span>
            </div>
            <h2>Cascade Fitness Project</h2>
            <p>A full personal training website for Max Burr of Cascade Fitness Project in Bellingham, WA, with PNW-inspired visuals, tabbed pricing, service breakdowns, and a contact-focused layout.</p>
            <ul class="web-project-tags">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>GitHub Pages</li>
            </ul>
            <div class="web-project-links">
              <a href="https://cascadefitnessproject.github.io" target="_blank" rel="noopener">Open Site</a>
            </div>
          </article>

          <article class="web-project-card">
            <div class="web-project-top">
              <span class="web-project-type">Study Tool</span>
              <span class="web-project-year">2026</span>
            </div>
            <h2>AP Calculus AB Study Guide</h2>
            <p>An interactive AP Calc AB review site with unit-based practice, answer feedback, formula review, common mistakes, optimization problems, and curated tutorial videos.</p>
            <ul class="web-project-tags">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>GitHub Pages</li>
            </ul>
            <div class="web-project-links">
              <a href="https://cheyenne-kim.github.io/ap-calc-ab/ap-calc-study.html" target="_blank" rel="noopener">Open App</a>
              <a href="https://github.com/cheyenne-kim/ap-calc-ab" target="_blank" rel="noopener">View Code</a>
            </div>
          </article>

          <article class="web-project-card">
            <div class="web-project-top">
              <span class="web-project-type">Study Tool</span>
              <span class="web-project-year">2026</span>
            </div>
            <h2>APUSH Study Guide</h2>
            <p>An AP US History review site organized by all nine periods, with timelines, key terms, historical reasoning practice, balanced multiple-choice questions, and period tutorial videos.</p>
            <ul class="web-project-tags">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>GitHub Pages</li>
            </ul>
            <div class="web-project-links">
              <a href="https://cheyenne-kim.github.io/apush-study-guide/apush-study.html" target="_blank" rel="noopener">Open App</a>
              <a href="https://github.com/cheyenne-kim/apush-study-guide" target="_blank" rel="noopener">View Code</a>
            </div>
          </article>

        </div>
      </div>


`;
// Keep the poster and external player usable without an embeddable origin.
function preview(host,id,title){
 const url='https://www.youtube.com/watch?v='+id;
 const external=document.createElement('a');
 external.href=url;
 external.target='_blank';
 external.rel='noopener';
 external.textContent='Watch on YouTube ↗';
 const poster=document.createElement('button');
 poster.className='poster';
 poster.setAttribute('aria-label','Play '+title);
 const img=new Image();
 img.alt='';
 img.loading='lazy';
 img.onerror=()=>{img.onerror=null;img.src='hero.jpg'};
 img.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
 poster.append(img);
 poster.onclick=()=>{
  if(!/^https?:$/.test(location.protocol)){external.click();return}
  document.querySelectorAll('.preview iframe').forEach(player=>player.replaceWith(player.posterButton));
  const iframe=document.createElement('iframe');
  iframe.title=title;
  iframe.referrerPolicy='strict-origin-when-cross-origin';
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen=true;
  iframe.src='https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0';
  iframe.posterButton=poster;
  iframe.onerror=()=>iframe.replaceWith(poster);
  poster.replaceWith(iframe);
 };
 host.classList.add('preview');
 host.replaceChildren(poster,external);
}

const studies = [
 {short:'Claims & Auths', title:'Medical Economics', company:'Centene', tools:'SQL · Snowflake · Teradata · Power BI',
  question:'How are medical costs and savings changing over time?',
  approach:'I analyze claims and authorization data to track utilization, identify what drives changes in medical spending, and monitor savings. I use SQL to work with millions of records and Power BI to share trends with leadership.',
  result:'30+ Power BI dashboards built for leadership',
  label:'Service month',min:1,max:6,step:1,start:6,
  format:n=>['January','February','March','April','May','June'][n-1],
  method:'Each month counts distinct authorizations and the subset with a paid claim. Expected cost equals the number with a claim multiplied by a sample benchmark of $1,000 per service. Estimated savings equal expected cost minus paid claims. An authorization without a paid claim does not count as savings. The comparison alone cannot establish what caused a difference.',
  calculate(month){
   // Fictional service cohorts, one service per authorization. Costs in thousands.
   const [auths,matched,paid]=[[560,500,485],[580,520,510],[610,550,561],[600,540,513],[640,580,551],[680,620,558]][month-1];
   const difference=matched-paid;
   const pct=(100*Math.abs(difference)/matched).toFixed(1);
   const dollars=n=>'$'+n+'k';
   return {rows:[['Expected',matched,false,dollars(matched)],['Paid',paid,paid>matched,dollars(paid)],
     [difference<0?'Overrun':'Savings',Math.abs(difference),difference<0,dollars(Math.abs(difference))]],limit:650,
    note:matched+' of '+auths+' authorizations had a paid claim. Paid costs were '+pct+'% '+(difference<0?'above':'below')+' the benchmark, '+(difference<0?'an overrun of ':'for estimated savings of ')+dollars(Math.abs(difference))+'.'};
  }},
 {short:'Intake', title:'AI Solution Delivery', company:'Centene', tools:'ServiceNow · Power BI · DAX · SQL',
  question:'Where were requests falling behind?',
  approach:'I automated steps in ServiceNow and built Power BI dashboards for two teams. I used DAX measures to track turnaround times and compare performance with service targets.',
  result:'Two teams could track missed targets and bottlenecks.',
  label:'Turnaround target',min:2,max:8,step:1,start:5,unit:' days',
  method:'Each bar shows the total turnaround for one sample request. A request meets the target if its turnaround is at or below the selected number of days.',
  calculate(days){
   const times=[3,6,4,8,5],met=times.filter(t=>t<=days).length;
   return {rows:times.map((t,i)=>['Ticket '+(i+1),t,t>days]),limit:8,suffix:' d',
    note:met+' of 5 requests met the target ('+met*20+'%). '+(met===5?'All requests were on time.':'Pink bars show late requests. Ticket 4 took the longest.')};
  }},
 {short:'Assets', title:'Asset Management', company:'Goldman Sachs', tools:'Java · Angular · TypeScript · Python',
  question:'Which portfolio changes deserve a closer look?',
  approach:'I built software to monitor private equity and public investments. My Java and Angular application flagged changes in headcount and assets under management. I also implemented anomaly detection models and mentored two interns through a visualization app launch.',
  result:'25+ applications monitoring $445B+ in alternative assets',
  label:'Alert threshold',min:1,max:15,step:1,start:6,unit:'%',
  method:'This simplified rule compares consecutive monthly balances. It flags absolute percentage changes at or above the threshold. A flag prompts review because flows and valuation changes can both move a balance.',
  calculate(threshold){
   const values=[100,103,95,96,108,105];
   const rows=values.slice(1).map((v,i)=>{
    const change=Number(((v-values[i])*100/values[i]).toFixed(1));
    return [['Feb','Mar','Apr','May','Jun'][i],Math.abs(change),Math.abs(change)>=threshold,(change>0?'+':'')+change.toFixed(1)+'%'];
   });
   return {rows,limit:15,note:rows.filter(r=>r[2]).length+' of 5 monthly changes flagged. Bar length shows the size of each move. The sign shows direction.'};
  }},
 {short:'Churn',title:'Customer Retention',company:'Colgate-Palmolive',tools:'R · Supervised Learning · Forecasting',
  question:'Which customers should a retention team contact?',
  approach:'I trained a supervised model in R to predict customer churn. My customer behavior forecasts also informed targeted campaigns that reduced operating costs by $500,000.',
  result:'89% accuracy on the churn model',
  label:'Minimum churn score',min:10,max:90,step:5,start:50,unit:'%',
  method:'The example uses ten fictional customers and their known outcomes. Precision measures how many flagged customers left. Recall measures how many of those who left were flagged. The sample is separate from the original accuracy measurement.',
  calculate(cutoff){
   const customers=[[95,1],[84,0],[78,1],[67,1],[56,0],[48,1],[43,0],[31,0],[20,1],[12,0]];
   const flagged=customers.filter(([score])=>score>=cutoff);
   const hits=flagged.filter(([,left])=>left).length;
   return {rows:[['Detected',hits],['False alarms',flagged.length-hits,true],['Missed',5-hits,true]],limit:5,
    note:'Contact '+flagged.length+' of 10 customers. Precision is '+Math.round(100*hits/flagged.length)+'% and recall is '+hits*20+'%. Lowering the cutoff expands the outreach list.'};
  }},
 {short:'5G costs',title:'5G Deployment Costs',company:'Verizon',tools:'Python · R · Tableau · KNN',
  question:'What might a new small cell deployment cost?',
  approach:'I studied four years of 5G deployments to find where operating costs concentrated. I used k-nearest neighbors to estimate costs for different configurations.',
  result:'$250,000 in projected annual operating savings',
  label:'Small cells in a proposed deployment',min:10,max:60,step:1,start:32,unit:' cells',
  method:'This one-variable illustration uses the three closest deployments by cell count. It averages their annual costs with equal weights. Ties favor the smaller deployment. Actual forecasts can use several configuration features.',
  calculate(size){
   const sample=[[10,18],[18,25],[25,33],[30,40],[36,43],[42,54],[52,61],[60,75]];
   const nearest=sample.sort((a,b)=>Math.abs(a[0]-size)-Math.abs(b[0]-size)).slice(0,3);
   const cost=nearest.reduce((sum,[,v])=>sum+v,0)/3;
   return {rows:nearest.map(([n,v])=>[n+' cells',v,false,'$'+v+'k']).concat([['Estimate',cost,true,'$'+cost.toFixed(1)+'k']]),limit:75,
    note:'Estimated annual cost is $'+cost.toFixed(1)+'k. The estimate changes when a different deployment enters the three nearest matches.'};
  }}
];

function showStudy(host,study){
 host.innerHTML=`<div class="brief"><small>${study.company}</small><h2>${study.title}</h2>
  <p><strong>${study.question}</strong></p><p>${study.approach}</p>
  <div class="impact">${study.result}</div>
  <div class="toolkit">${study.tools}</div></div>
  <div class="dashboard"><div class="sample-label">◆ Interactive example · synthetic data</div>
  <label>${study.label} <output></output><input type="range" min="${study.min}" max="${study.max}" step="${study.step}" value="${study.start}"></label>
  <div class="plots"></div><div class="legend" role="status"></div>
  <details><summary>How it works</summary><p>${study.method}</p></details></div>`;
 const slider=host.querySelector('input');
 slider.oninput=()=>{
  const {rows,limit,suffix='',note}=study.calculate(Number(slider.value));
  const value=study.format ? study.format(Number(slider.value)) : slider.value+study.unit;
  slider.setAttribute('aria-valuetext',value);
  host.querySelector('output').textContent=value;
  host.querySelector('.plots').innerHTML=rows.map(([name,n,highlight,label])=>
   `<div class="barplot"><span>${name}</span><div><i class="${highlight?'highlight':''}" style="width:${100*n/limit}%"></i></div><span>${label??n+suffix}</span></div>`
  ).join('');
  host.querySelector('.legend').textContent=note;
 };
 slider.oninput();
}

const webStudies=[
 ['How can a new client compare training options?','I grouped services and pricing into tabs and put the contact step alongside the options.',
  'Choose a training plan',['Services','Pricing','Contact'],['Explore training options','Compare plans side by side','Reach out to Max']],
 ['How can students learn from a wrong answer?','I paired unit practice with feedback, formula review and examples of common mistakes.',
  'Find the derivative of x²',['x','2x','2'],['Keep the exponent as a multiplier.','Correct! The power rule gives 2x.','Reduce the exponent by one.']],
 ['How do you keep nine periods of history in context?','I organized timelines, vocabulary and practice questions by period so students can move from an event to its wider context.',
  'Explore the timeline',['1754','1800','1848'],['French and Indian War begins','Jefferson wins the presidential election','Seneca Falls Convention']]
];
// Frame each screenshot directly from the supplied 1280 × 720 slide.
// Coordinates are the top left corner, width, height and rotation in degrees.
const compassViews=[
 ['Overview',25,202,564,387,0,'The home page brings neighborhood comparisons, host analysis, market discovery and listing search together.'],
 ['Neighborhoods',954,63,297,204,5.5,'Compare nightly prices and guest ratings across neighborhoods to see where highly rated stays cost less.'],
 ['Hosts',681,269.2,240,175,7.25,'Compare Superhosts with other hosts, then explore individual host profiles and their guest reviews.'],
 ['Discovery',654,65,262,197,-5.9,'The dashboard highlights overlooked stays and listings gaining attention from recent guest reviews.'],
 ['Search',916,336,297,203,-8.5,'Narrow the results by city, neighborhood, room type and nightly budget, then compare matching listings.']
];
function setupCompass(card){
 const choices=card.querySelector('.compass-choices');
 const image=card.querySelector('img');
 compassViews.forEach(([name,x,y,width,height,angle,caption],i)=>{
  const button=document.createElement('button');
  const thumb=image.parentElement.cloneNode(true);
  thumb.setAttribute('aria-hidden','true');
  const shot=thumb.querySelector('img');
  shot.alt='';
  thumb.style.aspectRatio=width+' / '+height;
  shot.style.width=128000/width+'%';
  shot.style.transform='rotate('+(-angle)+'deg) translate('+(-100*x/1280)+'%,'+(-100*y/720)+'%)';
  button.append(thumb,name);
  button.onclick=event=>{
   for(const item of choices.children)item.setAttribute('aria-pressed',item===button);
   image.parentElement.style.aspectRatio=thumb.style.aspectRatio;
   image.alt='Airbnb Compass – '+name;
   image.style.width=shot.style.width;
   image.style.transform=shot.style.transform;
   card.querySelector('figcaption').textContent=caption;
   if(event.isTrusted && window.innerWidth<=760) card.querySelector("figure").scrollIntoView({block:"center"});
  };
  choices.append(button);
 });
 choices.firstElementChild.click();
}
function setupStudies(body){
 setupCompass(body.querySelector('.compass'));
 body.querySelectorAll('.web-project-card:not(.compass)').forEach((card,i)=>{
  const [question,approach,title,choices,replies]=webStudies[i];
  const demo=document.createElement('div');
  demo.className='demo demo-'+i;
  demo.innerHTML=`<small>● ● ●　 /　 interactive example</small><strong>${title}</strong>
   <div>${choices.map(choice=>`<button>${choice}</button>`).join('')}</div><output></output>`;
  const buttons=demo.querySelectorAll('button');
  buttons.forEach((button,j)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',button===b));
   demo.querySelector('output').textContent=replies[j];
  });
  if(i!==1)buttons[0].click();
  else demo.querySelector('output').textContent='Choose an answer';
  card.querySelector('h2').after(demo);
  card.querySelector('p').innerHTML=`<strong>${question}</strong><br>${approach}`;
 });
}

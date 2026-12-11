const view = document.getElementById('view');
const nav = document.getElementById('navigation');
const crumb = document.getElementById('breadcrumb');
const langButton = document.getElementById('language');
let lang = 'en';
try { lang = localStorage.getItem('portnexus-language') === 'ar' ? 'ar' : 'en'; } catch {}
const drafts = new Map();
let visibleTask = null;
let arrivalPlayed = false;
const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const caseTasks = c => tasks.filter(t => t.id.startsWith(c.id+'.'));
const words = key => interfaceText[lang][key];
const titleNumber = (kind, id) => words(kind)+' <bdi>'+html(id)+'</bdi>';
const iconArrow = '<span class="arrow" aria-hidden="true">→</span>';
const link = (route, label, css = 'text-link') => '<a class="'+css+'" href="#'+route+'">'+label+'</a>';
const caseReports = {
  1:'https://github.com/MarwaWaheed/PortNexus/blob/main/Case%201/analysis.md',
  2:'https://github.com/MarwaWaheed/PortNexus/blob/main/Case%202/analysis.md',
  3:'https://github.com/MarwaWaheed/PortNexus/blob/main/Case%203/analysis.md',
  4:'https://github.com/MarwaWaheed/PortNexus/tree/main/Case%204'
};
const stripTypes = source => source.split('\n').map(line=>line.replace(/,(whole|bulk)$/,'')).join('\n');
const instructorPresets = {
  '2.1': [{en:'All items divisible · 100 t',ar:'كل البضائع قابلة للتقسيم · 100 طن',data:stripTypes(hand),a:100},{en:'Copper and timber only',ar:'النحاس والخشب فقط',data:'Bulk Copper,30,60\nBulk Timber,40,40',a:100}],
  '2.2': [{en:'100-ton hand trace',ar:'مثال التتبّع · 100 طن',data:hand,a:100}],
  '2.3': [{en:'Whole containers · 100 t',ar:'الحاويات الكاملة · 100 طن',data:stripTypes(hand.split('\n').filter(line=>line.endsWith(',whole')).join('\n')),a:100}],
  '3.1': [5,10,20].map(a=>({en:'n = '+a,ar:a+' حاويات',a})),
  '3.2': [1,5,10].map(a=>({en:'n = '+a,ar:a+' حاويات',a})),
  '3.3': [6,10,20,30,40].map(a=>({en:'n = '+a,ar:a+' بلوك',a})),
  '3.4': [8,16,1024].map(n=>({en:n+' readings',ar:n+' قراءة',data:Array.from({length:n},(_,i)=>1000+(i*137)%4093).join(', ')}))
};

function localizedCase(c) {
  if(lang==='en') return c;
  const [short,title,description]=arabicCases[c.id-1];
  return {...c,short,title,description};
}
function localizedTask(t) {
  if(lang==='en') return t;
  const [title,subtitle,help,analysis,label,label2]=arabicTasks[t.id];
  return {...t,title,subtitle,help,analysis,label,label2};
}
function labelValue(value) {
  const v=fmt(value);
  if(lang!=='ar'||typeof v!=='string') return v;
  if(arabicResults[v]) return arabicResults[v];
  if(/^Stopped at /.test(v)) return v.replace('Stopped at','إيقاف عند');
  return v.replace(/Turbine Crate|Reefer Unit A|Reefer Unit B|Bulk Copper|Bulk Timber|Wheat|Crude oil|Fertilizer/g,x=>arabicCargo[x])
          .replace(/ t\)/g,' طن)');
}
function display(value) {
  const label=labelValue(value);
  const content=html(label);
  return typeof value==='number'||typeof value==='bigint'||typeof value==='string'&&/^[\d+−., %µt-]+$/.test(value)?'<bdi dir="ltr">'+content+'</bdi>':content;
}
function setShell(route) {
  const scope=route.startsWith('task-4.')||route==='case-4'?'task-4.2':route.startsWith('case-')||route.startsWith('task-')?'cases':route;
  nav.setAttribute('aria-label',words('nav'));
  nav.innerHTML=[['overview','overview'],['cases','cases'],['task-4.2','audit']].map(([path,key])=>
    '<a class="nav-link'+(scope===path?' active':'')+'" href="#'+path+'"'+(scope===path?' aria-current="page"':'')+'>'+html(words(key))+'</a>').join('');
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title=words('title');
  langButton.textContent=words('menuLanguage');
  langButton.lang=lang==='ar'?'en':'ar';
  langButton.setAttribute('aria-label',words('languageLabel'));
  document.getElementById('skip').textContent=words('skip');
  document.getElementById('footer').innerHTML='<a href="https://github.com/MarwaWaheed/PortNexus">'+html(words('github'))+' ↗</a>';
}
function table(headers, rows) {
  if(!rows.length) return '<p>'+html(words('noRows'))+'</p>';
  return '<div class="table-scroll"><table><thead><tr>'+headers.map(v=>'<th scope="col">'+display(v)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(v=>'<td>'+display(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function results(data) {
  const cards=data.pairs.length?'<div class="stats">'+data.pairs.map(([key,val])=>'<div class="stat"><small>'+display(key)+'</small><strong>'+display(val)+'</strong></div>').join('')+'</div>':'';
  return cards+table(data.columns,data.rows);
}
function pageTitle(eyebrow, heading, description) {
  return '<div class="page-head"><span class="eyebrow">'+eyebrow+'</span><h1>'+html(heading)+'</h1><p>'+html(description)+'</p></div>';
}
function containerScene() {
  const branding='<span class="model-logotype" lang="en">PORTNEXUS</span>';
  const doors='<span class="locking-bar"></span><span class="locking-bar"></span><span class="door-seam"></span>';
  return '<figure class="container-showcase"><div class="container-stage" id="container-stage" tabindex="0" role="group" aria-label="'+html(words('model'))+'" aria-describedby="container-help">'+
    '<div class="stage-crane" aria-hidden="true"><i></i><i></i><i></i></div><div class="container-shadow" aria-hidden="true"></div><div class="container-float" aria-hidden="true"><div class="stage-sling"><i></i><i></i></div><div class="container-model" id="container-model">'+
    '<span class="container-face wall near">'+branding+'</span><span class="container-face wall far">'+branding+'</span>'+
    '<span class="container-face end doors">'+doors+'</span><span class="container-face end nose"></span>'+
    '<span class="container-face deck roof"></span><span class="container-face deck base"></span></div></div></div>'+
    '<figcaption class="container-caption"><span id="container-help">'+html(words('rotate'))+'</span><span class="container-buttons"><button class="replay" id="container-replay" type="button">'+html(words('replay'))+'</button><button id="container-reset" type="button">'+html(words('resetView'))+'</button></span></figcaption></figure>';
}
function enableContainer() {
  const stage=document.getElementById('container-stage'), model=document.getElementById('container-model');
  let pitch=-15,yaw=-24,start=null;
  const clamp=(value,low,high)=>Math.min(high,Math.max(low,value));
  function paint() {
    model.style.setProperty('--pitch',pitch+'deg');
    model.style.setProperty('--yaw',yaw+'deg');
  }
  function reset() {
    stage.classList.remove('is-loading');
    pitch=-15;yaw=-24;paint();
  }
  const floating=stage.querySelector('.container-float');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function replay() {
    reset();
    if(reduceMotion.matches)return;
    // Force a new animation frame when Replay is clicked before the first lift ends.
    void floating.offsetWidth;
    stage.classList.add('is-loading');
  }
  floating.addEventListener('animationend',e=>{
    if(e.animationName.startsWith('cargo-arrival'))stage.classList.remove('is-loading');
  });
  const replayButton=document.getElementById('container-replay');
  replayButton.addEventListener('click',replay);
  if(reduceMotion.matches)replayButton.hidden=true;
  if(!arrivalPlayed) {
    arrivalPlayed=true;
    replay();
  }
  stage.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    stage.classList.remove('is-loading');
    start={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw};
    stage.setPointerCapture(e.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove',e=>{
    if(start?.id!==e.pointerId)return;
    yaw=(start.yaw+(e.clientX-start.x)*0.52)%360;
    pitch=clamp(start.pitch-(e.clientY-start.y)*0.32,-65,45);
    paint();
  });
  function end(e) {
    if(start?.id!==e.pointerId)return;
    start=null;
    stage.classList.remove('is-dragging');
  }
  stage.addEventListener('pointerup',end);
  stage.addEventListener('pointercancel',end);
  stage.addEventListener('lostpointercapture',end);
  stage.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))stage.classList.remove('is-loading');
    switch(e.key){
      case 'ArrowLeft': yaw=(yaw-12)%360;break;
      case 'ArrowRight': yaw=(yaw+12)%360;break;
      case 'ArrowUp': pitch=clamp(pitch-8,-65,45);break;
      case 'ArrowDown': pitch=clamp(pitch+8,-65,45);break;
      case 'Home': reset();break;
      default: return;
    }
    e.preventDefault();
    paint();
  });
  document.getElementById('container-reset').addEventListener('click',reset);
}
function animateCases() {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))return;
  const cards=[...view.querySelectorAll('.case-card')];
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.remove('fleet-arrival');
      observer.unobserve(entry.target);
    });
  },{threshold:0.1});
  cards.forEach((card,i)=>{
    card.style.setProperty('--arrival-delay',Math.min(i,2)*55+'ms');
    card.classList.add('fleet-arrival');
    card.addEventListener('focus',()=>card.classList.remove('fleet-arrival'),{once:true});
    observer.observe(card);
  });
}
function caseIllustration(id) {
  return '<span class="case-art case-art-'+id+'" aria-hidden="true"><span class="water-line"></span>'+
    '<span class="terminal-crane"><i></i><i></i><i></i></span><span class="case-boat">'+
    '<span class="boat-hull"></span><span class="boat-bridge"><i></i></span><span class="boat-load">'+
    '<i></i><i></i><i></i><i></i><i></i><i></i></span></span></span>';
}
function overview() {
  const cards=cases.map(localizedCase).map(c=>'<a class="case-card" href="#case-'+c.id+'">'+caseIllustration(c.id)+
    '<div class="case-summary"><span class="chapter-number">'+titleNumber('case',c.id)+'</span><h3>'+html(c.short)+'</h3><p>'+html(c.description)+'</p></div>'+
    '<div class="case-end"><small><bdi>'+caseTasks(c).length+'</bdi> '+html(words('tasks'))+'</small><span>'+html(words('openCase'))+' '+iconArrow+'</span></div></a>').join('');
  const members=projectTeam.length?'<section class="team-section wrap"><h2>'+html(words('team'))+'</h2><ul>'+projectTeam.map(name=>'<li>'+html(name)+'</li>').join('')+'</ul></section>':'';
  view.innerHTML='<section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><span class="eyebrow">'+html(words('course'))+'</span><h1><bdi lang="en">PortNexus</bdi></h1><p class="hero-lead">'+html(words('hero'))+'</p><p>'+html(words('heroText'))+'</p><div class="hero-actions">'+link('cases',html(words('explore'))+' '+iconArrow,'action primary')+'</div></div>'+containerScene()+'</div></section>'+
  '<section class="case-section wrap" id="cases-heading" tabindex="-1"><div class="section-head"><h2>'+html(words('indexTitle'))+'</h2><p>'+html(words('indexText'))+'</p></div><div class="case-grid">'+cards+'</div></section>'+
  members;
  enableContainer();
  animateCases();
}
function renderCase(c) {
  view.innerHTML='<div class="wrap page">'+pageTitle(titleNumber('case',c.id),c.title,c.description)+
    '<section class="panel case-guide"><h2>'+html(words('casePurpose'))+'</h2><p>'+html(caseGuides[lang][c.id-1])+'</p></section><div class="task-list">'+
    caseTasks(c).map(localizedTask).map(t=>'<a class="task-row" href="#task-'+t.id+'"><span class="pill">'+t.id+'</span><span><strong>'+html(t.title)+'</strong><small>'+html(t.subtitle)+'</small></span>'+iconArrow+'</a>').join('')+
    '</div><p class="detail"><a class="text-link" href="'+caseReports[c.id]+'">'+html(words('caseReport'))+' ↗</a></p></div>';
}
function guidance(t) {
  const [purpose,input,output,example]=lessons[t.id][lang==='ar'?1:0];
  return '<section class="panel lesson"><h2>'+html(words('lesson'))+'</h2><p>'+html(purpose)+'</p><div class="lesson-columns"><div><h3>'+html(words('input'))+'</h3><p>'+html(input)+'</p><h3>'+html(words('output'))+'</h3><p>'+html(output)+'</p></div><div class="example-note"><h3>'+html(words('example'))+'</h3><p>'+html(example)+'</p></div></div></section>';
}
function inputField(label, id, value) {
  return label?'<label for="'+id+'">'+html(label)+'</label><input type="number" id="'+id+'" name="'+id+'" value="'+html(value)+'" step="any" required>':'';
}
function currentValues() {
  return {
    data:document.getElementById('task-input')?.value,
    a:document.getElementById('param-a')?.value,
    b:document.getElementById('param-b')?.value
  };
}
function laboratory(t) {
  visibleTask=t.id;
  const saved=drafts.get(t.id);
  const text=t.type==='number'?'':'<label for="task-input">'+html(words('data'))+'</label><textarea id="task-input" name="data" spellcheck="false">'+html(saved?.data??t.sample)+'</textarea>';
  const presets=instructorPresets[t.id]??[];
  const buttons=presets.map((p,i)=>'<button type="button" data-preset="'+i+'">'+html(p[lang])+'</button>').join('');
  view.innerHTML='<div class="wrap page">'+pageTitle(titleNumber('task',t.id),t.title,t.subtitle)+guidance(t)+
    '<div class="lab-grid"><section class="panel"><h2>'+html(words('scenario'))+'</h2><form id="scenario">'+text+
    inputField(t.label,'param-a',saved?.a??t.value)+inputField(t.label2,'param-b',saved?.b??t.value2)+'<p>'+html(t.help)+'</p>'+
    (buttons?'<div class="preset-list" aria-label="'+html(words('loadInstructor'))+'">'+buttons+'</div>':'')+
    '<div class="actions"><button class="action">'+html(words('run'))+' '+iconArrow+'</button><button type="button" id="reset-sample" class="action secondary">'+html(words('reset'))+'</button></div><div class="error" id="task-error" role="alert"></div></form></section>'+
    '<section class="panel"><h2>'+html(words('results'))+'</h2><div id="task-results" aria-live="polite"></div>'+(t.id==='1.3'?'<p>'+html(words('indexNote'))+'</p>':'')+'</section></div>'+
    '<details class="panel detail"><summary>'+html(words('analysis'))+'</summary><p>'+html(t.analysis)+'</p></details></div>';
  const input=document.getElementById('task-input');
  const aInput=document.getElementById('param-a'),bInput=document.getElementById('param-b');
  const output=document.getElementById('task-results'),error=document.getElementById('task-error');
  function run() {
    const a=aInput?aInput.valueAsNumber:0,b=bInput?bInput.valueAsNumber:0;
    error.textContent='';
    try {
      if (![a,b].every(Number.isFinite)||(t.id!=='1.3'&&[a,b].some(n=>n<0||n>1e9))) {
        error.textContent=words('invalid');output.replaceChildren();return;
      }
      output.innerHTML=results(runTask(t.id,input?.value??'',a,b));
    } catch(e) {
      error.textContent=lang==='ar'?(arabicErrors[e.message]??words('invalid')):e.message;
      output.replaceChildren();
    }
  }
  function load(p) {
    if(input&&p.data!==undefined) input.value=p.data;
    if(aInput&&p.a!==undefined) aInput.value=p.a;
    if(bInput&&p.b!==undefined) bInput.value=p.b;
    run();
  }
  document.getElementById('scenario').addEventListener('submit',e=>{e.preventDefault();run();});
  document.getElementById('reset-sample').addEventListener('click',()=>load({data:t.sample,a:t.value,b:t.value2}));
  view.querySelectorAll('[data-preset]').forEach(button=>button.addEventListener('click',()=>load(presets[Number(button.dataset.preset)])));
  run();
}
function auditTask(t, fragment) {
  const selected=audit.find(row=>row[0]===fragment)||audit[t.id==='4.2'?6:0];
  const rowText=(row,i)=>lang==='ar'?auditArabic[audit.indexOf(row)][i]:row[i+2];
  const bound=row=>lang==='ar'?row[1].replace('after repair','بعد التصحيح'):row[1];
  let body=pageTitle(titleNumber('task',t.id),t.title,t.subtitle)+guidance(t);
  if(t.id==='4.3') {
    body+='<div class="lab-grid"><section class="panel"><h2>'+html(words('f5Title'))+'</h2><p>'+html(words('f5Help'))+'</p><pre>'+html(audit[4][5])+'</pre></section><section class="panel"><h2>'+html(words('f8Title'))+'</h2><p>'+html(words('f8Help'))+'</p><pre>'+html('if (n <= 1) return n;\nuint64_t a = 0, b = 1;\nfor (int i = 2; i <= n; ++i) {\n  const auto next = a + b;\n  a = b;\n  b = next;\n}\nreturn b;')+'</pre></section></div>'+
    '<section class="panel detail"><h2>'+html(words('oldNew'))+'</h2>'+table([words('fragment'),words('before'),words('after'),words('memory')],[['F5','Θ(2ⁿ)','Θ(1)','Θ(1)'],['F8','Θ(φⁿ)','Θ(n)','Θ(1)']])+
    '<p>'+html(words('auditTime'))+'</p>'+table(['n','F5 before','F5 after','F8 before','F8 after'],[['10','0.004259','0.000001385','0.000342','0.000005891'],['20','4.264300','0.000002496','0.042181','0.000009849'],['30','Stopped at 41.82','0.000002459','5.240720','0.000014032'],['40','Stopped at 42.09','0.000002457','635.705600','0.000017723']])+'</section>';
  } else {
    body+='<section class="panel"><h2>'+html(words('fragments'))+'</h2>'+table([words('fragment'),words('tightBound'),words('finding')],audit.map(row=>[row[0],bound(row),rowText(row,t.id==='4.2'?1:0)]))+'</section>'+
    '<section class="panel detail"><h2>'+html(words('inspect'))+'</h2><div class="audit-select">'+audit.map(([id])=>'<button type="button" data-fragment="'+id+'" aria-pressed="'+String(id===selected[0])+'">'+id+'</button>').join('')+
    '</div><h3><bdi>'+selected[0]+'</bdi> · '+html(bound(selected))+'</h3><p>'+html(rowText(selected,0))+'</p><p>'+html(rowText(selected,1))+'</p>'+
    '<div class="audit-grid"><div><h3>'+html(words('original'))+'</h3><pre>'+html(selected[4])+'</pre></div><div><h3>'+html(words('revised'))+'</h3><pre>'+html(selected[5])+'</pre></div></div></section>';
  }
  view.innerHTML='<div class="wrap page">'+body+'</div>';
  view.querySelectorAll('[data-fragment]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.fragment;
    history.replaceState(null,'','#task-'+t.id+'/'+id);
    auditTask(t,id);
    view.querySelector('[data-fragment="'+id+'"]').focus({preventScroll:true});
  }));
}
function render(scroll) {
  if(visibleTask)drafts.set(visibleTask,currentValues());
  visibleTask=null;
  const [route,fragment]=(location.hash.slice(1)||'overview').split('/');
  const c=cases.find(x=>'case-'+x.id===route);
  const t=tasks.find(x=>'task-'+x.id===route);
  setShell(route);
  if(c){crumb.innerHTML=link('cases',html(words('cases')),'')+' <span>/</span> '+titleNumber('case',c.id);renderCase(localizedCase(c));}
  else if(t){
    const id=t.id.split('.')[0];crumb.innerHTML=link('case-'+id,titleNumber('case',id),'')+' <span>/</span> '+titleNumber('task',t.id);
    t.type==='audit'?auditTask(localizedTask(t),fragment):laboratory(localizedTask(t));
  } else {crumb.textContent='';overview();}
  if(route==='cases')requestAnimationFrame(()=>document.getElementById('cases-heading').scrollIntoView());
  else if(scroll)window.scrollTo(0,0);
}
langButton.addEventListener('click',()=>{
  lang=lang==='ar'?'en':'ar';
  try{localStorage.setItem('portnexus-language',lang);}catch{}
  render(false);
});
document.getElementById('skip').addEventListener('click',event=>{
  event.preventDefault();document.getElementById('main').focus();
});
window.addEventListener('hashchange',()=>render(true));
render(false);

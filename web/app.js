const view = document.getElementById('view');
const nav = document.getElementById('navigation');
const breadcrumb = document.getElementById('breadcrumb');
const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const caseTasks = item => tasks.filter(t => t.id.startsWith(item.id+'.'));
const link = (url, label, css = 'text-link') => '<a class="'+css+'" href="#'+url+'">'+label+'</a>';
function navigation(active) {
  const top = [{href:'overview',title:'Overview',icon:'◫'}];
  const tail = [{href:'task-2.2',title:'Vessel hand trace',icon:'↗'},{href:'task-4.2',title:'Defect report',icon:'⚑'}];
  const item = x => '<a class="nav-link '+(active===x.href?'active':'')+'" href="#'+x.href+'"'+(active===x.href?' aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+x.icon+'</span>'+x.title+'</a>';
  nav.innerHTML = top.map(item).join('')+'<span class="nav-label">Project cases</span>'+
    cases.map(c => item({href:'case-'+c.id,title:c.short,icon:c.icon})).join('')+
    '<span class="nav-label">Quick access</span>'+tail.map(item).join('');
}
function table(headers, rows) {
  if (!rows.length) return '<p>No rows to display.</p>';
  return '<div class="table-scroll"><table><thead><tr>'+headers.map(v=>'<th scope="col">'+html(v)+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+html(fmt(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function results(r) {
  const cards = r.pairs.length ? '<div class="stats">'+r.pairs.map(([key,val])=>'<div class="stat"><small>'+html(key)+'</small><strong>'+html(fmt(val))+'</strong></div>').join('')+'</div>' : '';
  return cards+table(r.columns,r.rows);
}
function title(eyebrow, heading, description) {
  return '<div class="page-head"><span class="eyebrow">'+eyebrow+'</span><h1>'+html(heading)+'</h1><p>'+html(description)+'</p></div>';
}
function overview() {
  const cards=cases.map(c=>'<a class="case-card" href="#case-'+c.id+'"><div class="case-head"><span class="case-mark" aria-hidden="true">'+c.icon+'</span><span class="case-index">Case '+c.id+'</span></div><h3>'+c.short+'</h3><footer><span>'+caseTasks(c).length+' tasks</span><span aria-hidden="true">↗</span></footer></a>').join('');
  const sample = runTask('2.2',hand,100);
  const bars = sample.pairs.map(([name,value])=>'<div class="barline"><span>'+html(name)+'</span><div class="track" aria-hidden="true"><i style="width:'+Number(100*value/sample.pairs[2][1]).toFixed(1)+'%"></i></div><strong>'+fmt(value)+'</strong></div>').join('');
  view.innerHTML = '<section class="hero"><div class="hero-inner"><span class="eyebrow">CS 201 · FALL 2026–2027</span><h1>Terminal<br>operations lab</h1><p>Test the algorithms behind vessel scheduling, cargo allocation, crane movements, and the terminal code audit.</p>'+link('task-2.2','Run the vessel hand trace <span aria-hidden="true">→</span>','action')+'</div></section>'+
    '<section aria-labelledby="cases-heading"><div class="section-head"><h2 id="cases-heading">Project cases</h2><p>4 cases · 15 tasks</p></div><div class="case-grid">'+cards+'</div></section>'+
    '<section class="split"><article class="panel"><h2>Vessel loading hand trace</h2><p>Case 2 · 100-ton capacity</p><div class="bars">'+bars+'</div>'+link('task-2.2','Open comparison →')+'</article>'+
    '<article class="panel"><h2>Code audit</h2><p>Inspect failing inputs and patched C++ fragments.</p><div class="flag-list"><a href="#task-4.2/F7"><code>F7</code><span>Loop counter stuck at zero</span><span aria-hidden="true">↗</span></a><a href="#task-4.2/F8"><code>F8</code><span>Missing recursive base case</span><span aria-hidden="true">↗</span></a></div>'+link('case-4','View audit tasks →')+'</article></section>';
}
function renderCase(c) {
  view.innerHTML=title('Case '+c.id,c.title,c.description)+'<div class="task-list">'+caseTasks(c).map(t=>
    '<a class="task-row" href="#task-'+t.id+'"><span class="pill">'+t.id+'</span><span><strong>'+html(t.title)+'</strong><small>'+html(t.subtitle)+'</small></span><span aria-hidden="true">↗</span></a>').join('')+'</div>';
}
function inputField(label, id, value) {
  return label ? '<label for="'+id+'">'+html(label)+'</label><input type="number" id="'+id+'" name="'+id+'" value="'+value+'" step="any" required>' : '';
}
function laboratory(t) {
  const text = t.type==='number'?'':'<label for="task-input">Input data</label><textarea id="task-input" name="data" spellcheck="false">'+html(t.sample)+'</textarea>';
  view.innerHTML=title('Task '+t.id,t.title,t.subtitle)+'<div class="lab-grid"><section class="panel"><h2>Scenario</h2><form id="scenario">'+text+
    inputField(t.label,'param-a',t.value)+inputField(t.label2,'param-b',t.value2)+'<p class="field-help">'+html(t.help)+'</p><div class="actions"><button class="action">Run comparison <span aria-hidden="true">→</span></button><button type="reset" class="action secondary">Reset sample</button></div><div class="error" id="task-error" role="alert"></div></form></section>'+
    '<section class="panel"><h2>Results</h2><div id="task-results" aria-live="polite"></div>'+(t.id==='1.3'?'<p>¹ Linear reports the original index. Binary search reports the sorted index.</p>':'')+'</section></div>'+
    '<details class="panel detail" open><summary>Complexity &amp; analysis</summary><p>'+html(t.analysis)+'</p></details>';
  const form=document.getElementById('scenario');
  function run(){
    const aInput=document.getElementById('param-a'), bInput=document.getElementById('param-b');
    const a=aInput? aInput.valueAsNumber:0, b=bInput?bInput.valueAsNumber:0;
    const output=document.getElementById('task-results'), error=document.getElementById('task-error');
    error.textContent='';
    try {
      const allowed=[a,b].every(Number.isFinite) && (t.id==='1.3' || [a,b].every(x=>x>=0&&x<=1e9));
      if (!allowed) throw Error('Enter a valid numeric input in the supported range.');
      output.innerHTML=results(runTask(t.id,document.getElementById('task-input')?.value??'',a,b));
    } catch(e) {error.textContent=e.message;output.replaceChildren();}
  }
  form.addEventListener('submit',e=>{e.preventDefault();run();});
  form.addEventListener('reset',()=>setTimeout(run,0));
  run();
}
function auditTask(t, fragment) {
  const s = audit.find(row=>row[0]===fragment) || audit[t.id==='4.2'?6:0];
  view.innerHTML=title('Task '+t.id,t.title,t.subtitle);
  if(t.id==='4.3') {
    view.innerHTML+='<div class="lab-grid"><section class="panel"><h2>F5 · Constant result</h2><p>Two recursive calls always produce zero, so the result can be returned immediately.</p><pre>'+html(audit[4][4])+'</pre></section><section class="panel"><h2>F8 · Iterative Fibonacci</h2><p>Two accumulators remove the exponential recomputation. The C++ implementation uses an unsigned 64-bit result for n ≤ 93.</p><pre>'+html('if (n <= 1) return n;\nuint64_t a = 0, b = 1;\nfor (int i = 2; i <= n; ++i) {\n  const auto next = a + b;\n  a = b;\n  b = next;\n}\nreturn b;')+'</pre></section></div>'+
    '<section class="panel detail"><h2>Old vs. new</h2>'+table(['Fragment','Before','After','Extra space after'],[['F5','Θ(2ⁿ)','Θ(1)','Θ(1)'],['F8','Θ(φⁿ)','Θ(n)','Θ(1)']])+ 
    '<p>Node.js timing sample, in milliseconds. F5 was stopped at 20 million calls at n=30 and n=40.</p>'+
    table(['n','F5 before','F5 after','F8 before','F8 after'],[['10','0.004259','0.000001385','0.000342','0.000005891'],['20','4.264300','0.000002496','0.042181','0.000009849'],['30','Stopped at 41.82','0.000002459','5.240720','0.000014032'],['40','Stopped at 42.09','0.000002457','635.705600','0.000017723']])+'</section>';
    return;
  }
  let body='<section class="panel"><h2>Fragments</h2>'+table(['Fragment','Tight bound','Finding'],audit.map(([id,bound,why,issue])=>[id,bound,t.id==='4.2'?issue:why]))+'</section>';
  body+='<section class="panel detail"><h2>Inspect a fragment</h2><div class="audit-select">'+audit.map(([id])=>'<button type="button" data-fragment="'+id+'" aria-pressed="'+String(id===s[0])+'">'+id+'</button>').join('')+'</div><h3>'+s[0]+' · '+html(s[1])+'</h3><p>'+html(s[2])+'</p><p>'+html(s[3])+'</p><div class="audit-grid"><div><h3>Original fragment</h3><pre>'+html(s[4])+'</pre></div><div><h3>Revised fragment</h3><pre>'+html(s[5])+'</pre></div></div></section>';
  view.innerHTML+=body;
  view.querySelectorAll('[data-fragment]').forEach(button=>button.addEventListener('click',()=>{
    history.replaceState(null,'','#task-'+t.id+'/'+button.dataset.fragment);
    auditTask(t,button.dataset.fragment);
    view.querySelector('[data-fragment="'+button.dataset.fragment+'"]').focus({preventScroll:true});
  }));
}
function render() {
  const [route, fragment] = (location.hash.slice(1)||'overview').split('/');
  const c=cases.find(x=>'case-'+x.id===route);
  const t=tasks.find(x=>'task-'+x.id===route);
  const active=c?route:t?(['2.2','4.2'].includes(t.id)?route:'case-'+t.id.split('.')[0]):'overview';
  navigation(active);
  if(c){breadcrumb.innerHTML='Workspace <span>/</span> Case '+c.id;renderCase(c);}
  else if(t){const id=t.id.split('.')[0];breadcrumb.innerHTML=link('case-'+id,'Case '+id,'')+' <span>/</span> Task '+t.id;t.type==='audit'?auditTask(t,fragment):laboratory(t);}
  else {breadcrumb.innerHTML='Workspace <span>/</span> Overview';overview();}
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();

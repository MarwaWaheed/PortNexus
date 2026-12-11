const metrics = (pairs, columns, rows) => ({ pairs, columns, rows });
const fmt = n => typeof n === 'bigint' ? n.toLocaleString('en-US') : typeof n === 'number' ? Number(n.toFixed(4)).toLocaleString('en-US') : n;
const lines = input => input.trim().split(/\r?\n/).filter(line => line.trim());
const csv = input => input.trim() ? input.trim().split(/[,\s]+/).filter(Boolean) : [];
function numberList(input, limit = 200) {
  const out = csv(input).map(Number);
  if (out.some(n => !Number.isFinite(n))) throw Error('Enter valid numbers.');
  if (out.length > limit) throw Error('Use at most ' + limit + ' readings per list.');
  return out;
}
function cargoList(input, mixed) {
  const items = lines(input).map((line, id) => {
    const fields = line.split(',').map(s => s.trim());
    const [name, weight, value, type] = fields;
    const w = Number(weight), v = Number(value);
    if (fields.length !== (mixed ? 4 : 3) || !name || !weight || !value ||
        !(w > 0 && w <= 1e9) || !(v >= 0 && v <= 1e9) ||
        (mixed && type !== 'bulk' && type !== 'whole')) {
      throw Error('Check each item: use a name, positive weight, nonnegative value, and the requested type.');
    }
    return {name, w, v, whole: type === 'whole', id};
  });
  if (!items.length || items.length > 100) throw Error('Enter 1 to 100 cargo items.');
  return items;
}
const density = (a, b) => b.v / b.w - a.v / a.w || a.id - b.id;
function fill(items, capacity, indivisible = () => false) {
  let value = 0; const allocation = [];
  for (const item of items) {
    if (capacity <= 0) break;
    if (indivisible(item) && item.w > capacity) continue;
    const weight = Math.min(capacity, item.w);
    value += weight * item.v / item.w;
    capacity -= weight;
    allocation.push({item, weight});
  }
  return {value, allocation};
}
function wholeExact(whole, capacity, suffix = () => 0) {
  let best = {value: -1}, valid = 0;
  const chosen = [];
  function visit(i, left, value) {
    if (i === whole.length) {
      ++valid;
      const total = value + suffix(left);
      if (total > best.value) best = {value: total, chosen: [...chosen], left};
      return;
    }
    visit(i + 1, left, value);
    if (whole[i].w <= left) {
      chosen.push(whole[i]);
      visit(i + 1, left - whole[i].w, value + whole[i].v);
      chosen.pop();
    }
  }
  visit(0, capacity, 0);
  return {...best, valid};
}
function makePrefixFill(items) {
  const weights = [0], values = [0];
  items.forEach((item,i) => {
    weights.push(weights[i] + item.w);
    values.push(values[i] + item.v);
  });
  return capacity => {
    let lo = 0, hi = weights.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (weights[mid] <= capacity) lo = mid + 1;
      else hi = mid;
    }
    const j = lo - 1;
    return values[j] + (j === items.length ? 0 : (capacity - weights[j]) * items[j].v / items[j].w);
  };
}
const allocationText = result => result.allocation.map(({item, weight}) => item.name + ' (' + fmt(weight) + ' t)').join(', ') || 'Empty';
const csvText = a => a.join(', ') || 'Empty';
function sortComparison(items) {
  const methods = {
    Insertion(a,c) {
      for(let i=1;i<a.length;++i) {
        const v=a[i];let j=i;
        while(j>0 && c(a[j-1],v)>0) {a[j]=a[j-1];--j;}
        a[j]=v;
      }
      return a;
    },
    Selection(a,c) {
      for(let i=0;i<a.length-1;++i) {
        let best=i;
        for(let j=i+1;j<a.length;++j) if(c(a[j],a[best])<0) best=j;
        [a[i],a[best]]=[a[best],a[i]];
      }
      return a;
    },
    Merge(a,c) {
      if(a.length<2)return a;
      const m=Math.floor(a.length/2);
      return mergeLists(methods.Merge(a.slice(0,m),c),methods.Merge(a.slice(m),c),c);
    },
    'Median-of-three quicksort'(a,c) {
      if(a.length<2)return a;
      if(a.length===2){if(c(a[0],a[1])>0)a.reverse();return a;}
      const positions=[0,Math.floor(a.length/2),a.length-1];
      if(c(a[positions[0]],a[positions[1]])>0)[positions[0],positions[1]]=[positions[1],positions[0]];
      if(c(a[positions[1]],a[positions[2]])>0)[positions[1],positions[2]]=[positions[2],positions[1]];
      if(c(a[positions[0]],a[positions[1]])>0)[positions[0],positions[1]]=[positions[1],positions[0]];
      const pivot=a[positions[1]], left=[], equal=[pivot],right=[];
      a.forEach((v,i)=>{
        if(i===positions[1])return;
        const q=c(v,pivot);
        (q<0?left:q>0?right:equal).push(v);
      });
      return [...methods['Median-of-three quicksort'](left,c),...equal,...methods['Median-of-three quicksort'](right,c)];
    },
    'Natural merge'(a,c) {
      if(!a.length)return a;
      let runs=[[a[0]]];
      for(let i=1;i<a.length;++i){
        if(c(a[i-1],a[i])>0)runs.push([]);
        runs[runs.length-1].push(a[i]);
      }
      while(runs.length>1) {
        const next=[];
        for(let i=0;i<runs.length;i+=2)next.push(runs[i+1]?mergeLists(runs[i],runs[i+1],c):runs[i]);
        runs=next;
      }
      return runs[0];
    }
  };
  return Object.entries(methods).map(([name,method])=>{
    let comparisons=0;
    const result=method(items.slice(),(a,b)=>{++comparisons;return b-a;});
    return [name,comparisons,csvText(result)];
  });
}
function mergeLists(a,b,cmp) {
  let i=0,j=0; const result=[];
  while(i<a.length&&j<b.length)result.push(cmp(a[i],b[j])<=0?a[i++]:b[j++]);
  return result.concat(a.slice(i),b.slice(j));
}
function duplicateResults(codes) {
  let pair=0,found=false;
  outer: for(let i=0;i<codes.length;i++)for(let j=i+1;j<codes.length;j++){
    ++pair;if(codes[i]===codes[j]){found=true;break outer;}
  }
  let sort=0,scan=0,adjacent=false;
  const ordered=[...codes].sort((a,b)=>{++sort;return a<b?-1:a>b?1:0;});
  for(let i=1;i<ordered.length;i++){++scan;if(ordered[i-1]===ordered[i]){adjacent=true;break;}}
  return [['Pairwise',pair,found?'Yes':'No'],['Sort then scan',sort+scan,adjacent?'Yes':'No']];
}
function searchResults(ids,target) {
  let lc=0,index=-1;
  for(let i=0;i<ids.length;i++){++lc;if(ids[i]===target){index=i;break;}}
  let count=0, calls=0;
  const sorted=[...ids].sort((a,b)=>a-b);
  let lo=0,hi=sorted.length-1,iter=-1;
  while(lo<=hi){const m=Math.floor((lo+hi)/2);++count;if(sorted[m]===target){iter=m;break;}if(sorted[m]<target)lo=m+1;else hi=m-1;}
  let recCount=0;
  function rec(l,h){++calls;if(l>h)return -1;const m=Math.floor((l+h)/2);++recCount;if(sorted[m]===target)return m;return sorted[m]<target?rec(m+1,h):rec(l,m-1);}
  const ri=rec(0,sorted.length-1);
  return [['Linear',lc,'—',index],['Binary iterative',count,'—',iter],['Binary recursive',recCount,calls,ri]];
}
function ledgerResults(a,b) {
  if([a,b].some(x=>x.some((v,i)=>i&&x[i-1]>v)))throw Error('Both lists must be ascending.');
  let sort=0,merge=0,insert=0,shifts=0;
  const appended=a.concat(b).sort((x,y)=>{++sort;return x-y;});
  const merged=mergeLists(a,b,(x,y)=>{++merge;return x-y;});
  const inserted=[...a];
  for(const v of b){
    let lo=0,hi=inserted.length;
    while(lo<hi){const m=Math.floor((lo+hi)/2);++insert;if(inserted[m]<=v)lo=m+1;else hi=m;}
    shifts+=inserted.length-lo;inserted.splice(lo,0,v);
  }
  return [['Append and sort',sort,'—',csvText(appended)],['Two-pointer merge',merge,'—',csvText(merged)],['Binary insertion',insert,shifts,csvText(inserted)]];
}
function dispatch(items,a,b) {
  const ranked=[...items].sort(density);
  const first=fill(ranked,a,()=>true);
  const used=new Set(first.allocation.map(x=>x.item.id));
  const second=fill(ranked.filter(item=>!used.has(item.id)),b,()=>true);
  let best={value:-1};
  const x=[],y=[];
  function visit(i,l,r,value){
    if(i===items.length){if(value>best.value)best={value,x:[...x],y:[...y]};return;}
    const item=items[i];
    visit(i+1,l,r,value);
    if(item.w<=l){x.push(item.name);visit(i+1,l-item.w,r,value+item.v);x.pop();}
    if(item.w<=r){y.push(item.name);visit(i+1,l,r-item.w,value+item.v);y.pop();}
  }
  visit(0,a,b,0);
  return metrics([['Sequential greedy',first.value+second.value],['Exact optimum',best.value],['Pooled bound',fill(ranked,a+b).value]],
    ['Plan','Barge 1','Barge 2'],[['Greedy',allocationText(first),allocationText(second)],['Exact',csvText(best.x),csvText(best.y)]]);
}
function extremes(a) {
  let aCount=0,bCount=0,min=a[0],max=a[0];
  for(let i=1;i<a.length;i++){++aCount;if(a[i]<min)min=a[i];}
  for(let i=1;i<a.length;i++){++aCount;if(a[i]>max)max=a[i];}
  function range(lo,hi){
    if(hi-lo===1)return[a[lo],a[lo]];
    if(hi-lo===2){++bCount;return a[lo]<a[lo+1]?[a[lo],a[lo+1]]:[a[lo+1],a[lo]];}
    const mid=Math.floor((lo+hi)/2),[x,y]=range(lo,mid),[p,q]=range(mid,hi);
    bCount+=2;return[Math.min(x,p),Math.max(y,q)];
  }
  const [low,high]=range(0,a.length);
  return [['Independent scans',min,max,aCount],['Divide and conquer',low,high,bCount]];
}
function fib(n){let a=0n,b=1n;for(let i=0;i<n;++i)[a,b]=[b,a+b];return a;}
function naiveRoutes(n){return n<=2?n:naiveRoutes(n-1)+naiveRoutes(n-2);}
function clockTrial(fn){const start=performance.now();const value=fn();return [value,(performance.now()-start)*1000];}
function runTask(id,input,a,b) {
  switch(id){
    case '1.1': return metrics([],['Method','Comparisons','Descending result'],sortComparison(numberList(input)));
    case '1.2': {
      const codes=csv(input);
      if(codes.length>500)throw Error('Use at most 500 codes.');
      return metrics([],['Method','Comparisons','Duplicate?'],duplicateResults(codes));
    }
    case '1.3': return metrics([],['Method','Comparisons','Recursive calls','Index¹'],searchResults(numberList(input),a));
    case '1.4':{
      const rows=lines(input);
      if(rows.length!==2)throw Error('Enter two nonempty lines of numbers.');
      return metrics([],['Method','Comparisons','Shifts','Merged ledger'],ledgerResults(...rows.map(line=>numberList(line))));
    }
    case '2.1': {
      const items=cargoList(input,false);
      const rules=[['Ratio',[...items].sort(density)],['Highest value',[...items].sort((x,y)=>y.v-x.v)],['Lowest weight',[...items].sort((x,y)=>x.w-y.w)]];
      return metrics([],['Rule','Total value','Loaded items'],rules.map(([rule,ranked])=>{const r=fill(ranked,a);return[rule,r.value,allocationText(r)];}));
    }
    case '2.2':{
      const items=cargoList(input,true), ranked=[...items].sort(density);
      const whole=items.filter(x=>x.whole), bulk=ranked.filter(x=>!x.whole);
      if(whole.length>16)throw Error('The browser limit is 16 whole containers for exhaustive search.');
      const greedy=fill(ranked,a,x=>x.whole);
      const slow=wholeExact(whole,a,left=>fill(bulk,left).value);
      const fast=wholeExact(whole,a,makePrefixFill(bulk));
      const bound=fill(ranked,a);
      const exactLoad=exact=>[...exact.chosen.map(x=>x.name), ...fill(bulk,exact.left).allocation.map(x=>x.item.name+' ('+fmt(x.weight)+' t)')];
      return metrics([['Mixed greedy',greedy.value],['Hybrid optimum',fast.value],['Fractional bound',bound.value]],
        ['Method','Value','Loaded cargo'],[['Mixed greedy',greedy.value,allocationText(greedy)],['Exact · bulk scan',slow.value,csvText(exactLoad(slow))],['Exact · prefix search',fast.value,csvText(exactLoad(fast))],['Fractional bound',bound.value,allocationText(bound)],['Valid container subsets',fast.valid,'—']]);
    }
    case '2.3':{
      const items=cargoList(input,false), ranked=[...items].sort(density);
      if(items.length>16)throw Error('The browser limit is 16 containers for exhaustive search.');
      const g=fill(ranked,a,()=>true), o=wholeExact(items,a), bnd=fill(ranked,a);
      return metrics([['0/1 greedy',g.value],['0/1 optimum',o.value],['Fractional bound',bnd.value]],['Method','Value','Selected cargo'],[['Greedy',g.value,allocationText(g)],['Exhaustive',o.value,csvText(o.chosen.map(x=>x.name))],['Fractional',bnd.value,allocationText(bnd)]]);
    }
    case '2.4': {
      const items=cargoList(input,false);
      if(items.length>12)throw Error('Enter at most 12 containers.');
      return dispatch(items,a,b);
    }
    case '3.1':{
      if(!Number.isInteger(a)||a>50)throw Error('Enter an integer from 0 to 50.');
      const moves=(1n<<BigInt(a))-1n, rows=[];
      function trace(n,s,h,d){if(!n)return;trace(n-1,s,d,h);rows.push([rows.length+1,n,s+' → '+d]);trace(n-1,h,s,d);}
      if(a<=6)trace(a,'A','B','C');else rows.push(['—','—','Full trace available for n ≤ 6.']);
      return metrics([['Moves',moves],['Seconds at 45 s/move',moves*45n]],['Step','Container','Transfer'],rows);
    }
    case '3.2':{
      if(!Number.isInteger(a)||a<1||a>50)throw Error('Enter an integer from 1 to 50.');
      const rows=Array.from({length:a},(_,i)=>{const count=1n<<BigInt(a-i-1);return[i+1,count,count*BigInt(i+1)];});
      return metrics([['Total cost', (1n<<BigInt(a+1))-BigInt(a)-2n],['Highest wear',a===1?'Container 1':'Containers 1 & 2']],['Container','Moves','Wear credits'],rows);
    }
    case '3.3':{
      if(!Number.isInteger(a)||a<1||a>80)throw Error('Enter an integer from 1 to 80.');
      const [routes, dp]=clockTrial(()=>fib(a+1));
      const slow=a<=29?clockTrial(()=>naiveRoutes(a)):null;
      return metrics([['Routes',routes],['Naive calls',2n*fib(a)-1n]],['Method','Routes','Time (µs)'],[['Naive',slow?slow[0]:'—',slow?slow[1]:'Skipped above n=29'],['Iterative DP',routes,dp]]);
    }
    case '3.4':{
      const a=numberList(input,1024);if(!a.length)throw Error('Enter at least one sensor weight.');
      return metrics([],['Method','Minimum','Maximum','Comparisons'],extremes(a));
    }
    default: throw Error('Select a task.');
  }
}
if (typeof module !== 'undefined') module.exports = {runTask, fmt, fib};

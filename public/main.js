if(location.protocol==='file:'){
 document.querySelectorAll('a[href]').forEach(a=>{let path=a.getAttribute('href');if(path.startsWith('.')&&path.split('?')[0].endsWith('/'))a.setAttribute('href',path.replace(/\/(?=\?|$)/,'/index.html'))})
}
const links=[...document.querySelectorAll('aside a')];
if(links.length){
 const track=()=>{let index=0;links.forEach((a,i)=>{if(document.getElementById(a.hash.slice(1)).getBoundingClientRect().top<140)index=i});links.forEach((a,i)=>a.classList.toggle('active',i===index))};
 track();window.addEventListener('scroll',track,{passive:true});
 document.querySelectorAll('.mobile a').forEach(a=>a.onclick=()=>a.parentElement.open=false)
}

const query=document.querySelector('#query');
const clean=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
if(query){
 const items=[...document.querySelectorAll('.topic details')], groups=[...document.querySelectorAll('.topic')];
 function filter(){
  const q=clean(query.value);
  const exact=items.filter(d=>phrases[d.id].split('|').some(v=>clean(v)===q));
  items.forEach(d=>{const words=clean(phrases[d.id]+' '+d.textContent);d.hidden=exact.length?!exact.includes(d):!q.split(' ').every(w=>words.includes(w))});
  groups.forEach((g,i)=>{g.hidden=!g.querySelector('details:not([hidden])');document.querySelectorAll('.chips a')[i].hidden=g.hidden});
  const count=items.filter(d=>!d.hidden).length;
  document.querySelector('output').textContent=count?count+' answer'+(count===1?'':'s'):'No match. Try a shorter phrase or clear your search.';
 }
 query.oninput=filter;
 document.querySelector('#clear').onclick=()=>{query.value='';filter();query.focus()};
 function reveal(){const el=document.getElementById(location.hash.slice(1));if(el?.matches('.topic details')){query.value='';filter();el.open=true;el.scrollIntoView()}}
 window.addEventListener('hashchange',reveal);reveal()
}
const lot=document.querySelector('#lot');
if(lot)lot.oninput=()=>{let n=0;document.querySelectorAll('tbody tr').forEach(tr=>{tr.hidden=!clean(tr.textContent).includes(clean(lot.value));if(!tr.hidden)n++});document.querySelector('#found').textContent=n+' record'+(n===1?'':'s')};

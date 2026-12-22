const ENDPOINT=''; // put your form endpoint URL here (e.g. from a form service)
const $=s=>document.querySelector(s);
let lang='en';try{lang=localStorage.getItem('cimax-lang')||'en'}catch{}
const t=p=>p[lang=='vi'?1:0], u=k=>t(UI[k]);
const btn=(h,k)=>`<a class="btn" href="#${h}">${u(k)} ↗</a>`;
const area=id=>AREAS.find(a=>a[0]==id);
const cards=list=>`<div class="cards">${list.map(p=>`<a class="card" href="#work/${p[0]}" style="--img:url(assets/${p[0]}.jpg)"><small>${t(area(p[2])[1])} · ${u('concept')}</small><h3>${p[1]}</h3><p>${t(p[3])}</p></a>`).join('')}</div>`;
const page=(h,body)=>`<section class="wrap page"><h1>${h}</h1>${body}</section>`;
const row=(h,body,id='')=>`<article class="row" id="${id}"><h2>${h}</h2><div>${body}</div></article>`;
const views={
home:()=>`<section class="hero"><div class="wrap"><p class="eyebrow">${u('eyebrow')}</p><h1>${u('h1')}</h1><p class="lead">${u('lead')}</p><p class="actions">${btn('enquiry','cta')}${btn('what','explore')}</p></div></section>
<ul class="services wrap">${AREAS.map((a,i)=>`<li><small>0${i+1}</small><h2>${t(a[1])}</h2><p>${t(a[2])}</p><a href="#what/${a[0]}">${u('more')} ↗</a></li>`).join('')}</ul>
<div class="wrap">${row(u('beyond'),u('beyondT'))}<h2 class="title">${u('sel')}</h2>${cards(PROJECTS)}<p class="note">${u('sample')}</p><div class="final"><h2>${u('idea')}</h2>${btn('enquiry','start')}</div></div>`,
what:()=>page(t(UI.nav[1].slice(1)),AREAS.map((a,i)=>row(`<small>0${i+1}</small> ${t(a[1])}`,`<p class="intro">${t(a[2])}</p><h3>${u('do')}</h3><ul>${t(a[3]).split('|').map(x=>`<li>${x}</li>`).join('')}</ul><h3>${u('apps')}</h3><p>${t(a[4])}</p>${btn('enquiry','start')}`,a[0])).join('')),
work:id=>{const p=PROJECTS.find(x=>x[0]==id);
 if(p)return page(p[1],`<img class="cover" src="assets/${p[0]}.jpg" alt=""><p class="note">${u('sample')}</p>`+
  [[['Overview','Tổng quan'],p[3]],[['The problem','Vấn đề'],p[4]],[['Our approach','Cách tiếp cận'],p[5]],[['Technology & creative direction','Công nghệ & định hướng sáng tạo'],p[6]],[['Status','Trạng thái'],UI.concept]].map(([h,x])=>row(t(h),t(x))).join('')+`<h2 class="title">${u('related')}</h2>`+cards(PROJECTS.filter(x=>x!=p)));
 const f=id||'all', opts=[['all',UI.all],...AREAS.map(a=>[a[0],a[1]])];
 const list=PROJECTS.filter(x=>f=='all'||x[2]==f);
 return page(t(UI.nav[2].slice(1)),`<p class="filters">${opts.map(([k,n])=>`<a class="${k==f?'on':''}" href="#work/${k}">${t(n)}</a>`).join('')}</p>${list.length?cards(list):'<p>—</p>'}<p class="note">${u('sample')}</p>`)},
studio:()=>page(u('studioH'),STUDIO.map(([h,x],i)=>row(`<small>0${i+1}</small> ${t(h)}`,t(x))).join('')),
insights:id=>{const a=ARTICLES.find(x=>x.id==id);
 if(a)return page(t(a.title),`<p class="note">${t(CATS[a.category])} · ${a.date} · ${a.minutes} min</p><img class="cover" src="${a.cover}" alt="">${t(a.body)}`);
 return page(t(UI.nav[4].slice(1)),`<p class="filters">${CATS.map(c=>`<span>${t(c)}</span>`).join('')}</p>`+(ARTICLES.length?ARTICLES.map(a=>row(`<a href="#insights/${a.id}">${t(a.title)}</a>`,`<img class="cover" src="${a.cover}" alt=""><p>${t(a.intro)}</p><small>${t(CATS[a.category])} · ${a.date} · ${a.minutes} min</small>`)).join(''):`<p class="intro">${u('empty')}</p>`))},
enquiry:()=>{const F=UI.fields.map(t),n=['name','email','company','type','message'];
 return page(u('contactH'),`<p class="lead">${u('contactT')}</p><form>${n.map((k,i)=>`<label>${F[i]}${k=='type'?`<select name="type">${UI.types.map(x=>`<option value="${x[0]}">${t(x)}</option>`).join('')}</select>`:k=='message'?'<textarea name="message" rows="5" required></textarea>':`<input name="${k}" type="${k=='email'?'email':'text'}" ${k=='company'?'':'required'}>`}</label>`).join('')}<button class="btn">${u('send')}</button><p role="status"></p></form>`)}
};
function render(){
 const [r,id]=location.hash.slice(1).split('/'), key=views[r]?r:'home', nav=UI.nav.find(x=>x[0]==key);
 const links=UI.nav.map(x=>`<a href="#${x[0]}" ${x[0]==key?'class="on" aria-current="page"':''}>${t(x.slice(1))}</a>`).join('');
 document.documentElement.lang=lang;
 $('nav').innerHTML=links;$('.btn.small').textContent=u('enq')+' ↗';
 $('main').innerHTML=views[key](id);
 $('footer').innerHTML=`<div><b>CiMax</b><p>${u('tag')}</p></div><div>${links}</div><div>${AREAS.map(a=>`<a href="#what/${a[0]}">${t(a[1])}</a>`).join('')}</div><div><a href="#enquiry">${u('enq')} ↗</a></div><p>Copyright © 2026 CiMax. All rights reserved.</p>`;
 document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==lang));
 const title=nav?t(nav.slice(1)):u('enq');
 document.title=title+' | CiMax';$('meta[name=description]').content=title+' — '+u('lead');
 $('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded',false);
 const el=key=='what'&&id&&document.getElementById(id);
 el?el.scrollIntoView():scrollTo({top:0,behavior:'instant'});
 const form=$('form');
 if(form)form.onsubmit=async e=>{e.preventDefault();const s=form.querySelector('[role=status]'),b=form.querySelector('button');
  if(!ENDPOINT){s.textContent=u('off');return}
  b.disabled=true;
  try{const res=await fetch(ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});if(!res.ok)throw 0;form.reset();s.textContent=u('ok')}catch{s.textContent=u('fail')}
  b.disabled=false};
}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('cimax-lang',lang)}catch{}render()});
$('.menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
addEventListener('hashchange',render);render();

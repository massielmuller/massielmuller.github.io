{
const S=window.SITE, $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const star='<svg class="star" viewBox="0 0 38 39" aria-hidden="true"><path d="M19 0l3.9 15.5L38 19.5l-15.1 4L19 39l-3.9-15.5L0 19.5l15.1-4z"/></svg>';
const media=(src,label,cls='')=>`<div class="media ${cls}"><div class="ph">${esc(label)}</div><img src="${esc(src)}" alt="${esc(label)}" onerror="this.remove()"></div>`;
const page=document.body.dataset.page;

// menu + footer
$('#top').innerHTML=[['index.html','Home','home'],['projects.html','Projects','projects'],['certifications.html','Certifications','certs']]
  .map(([h,l,p])=>`<a href="${h}"${p==page?' aria-current="page"':''}>${l}</a>`).join('');
$('#foot').innerHTML=`<span>© ${esc(S.name)} ${new Date().getFullYear()}</span><button type="button" id="totop" aria-label="Back to top">↑ Top</button>`;
$('#totop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

const links=()=>[
  S.email&&`<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`,
  S.linkedin&&`<a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
  S.resume&&`<a href="${esc(S.resume)}" target="_blank" rel="noopener">Resume ↗</a>`
].filter(Boolean).join('');

if(page=='home'){
  const hello=`<article class="slide hello"><div class="media me">${''}<div class="ph"></div><img src="${esc(S.photo)}" alt="${esc(S.name)}" onerror="this.remove()"></div>
    <h1>Hi, I'm ${esc(S.name.split(' ')[0])}</h1>
    <p class="sch">${esc(S.school)} · ${esc(S.degree)} · ${esc(S.year)}</p>
    <p class="sum">${esc(S.summary)}</p>
    <nav class="links" aria-label="Contact">${links()}</nav></article>`;
  const slides=S.projects.map(p=>`<a class="slide proj" href="projects.html#${esc(p.id)}">${media(p.image,'Add '+p.image)}
    <span class="fld">${esc(p.field)}</span><h2 class="ttl">${star}${esc(p.title)}</h2><p>${esc(p.blurb)}</p></a>`).join('');
  $('#track').innerHTML=hello+slides;
  const track=$('#track'), items=[...track.children];
  $('#dots').innerHTML=`<button class="arw" id="prev" aria-label="Previous">‹</button>`+items.map((_,i)=>`<button data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')+`<button class="arw" id="next" aria-label="Next">›</button>`;
  let cur=0;
  const go=i=>{cur=Math.max(0,Math.min(items.length-1,i));items[cur].scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'})};
  $('#dots').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='prev')go(cur-1);else if(b.id=='next')go(cur+1);else go(+b.dataset.i)};
  document.addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(cur+1);if(e.key=='ArrowLeft')go(cur-1)});
  const mark=()=>{const x0=track.scrollLeft+items[0].offsetLeft;let best=0,d=1e9;items.forEach((el,i)=>{const dd=Math.abs(el.offsetLeft-x0);if(dd<d){d=dd;best=i}});if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)best=items.length-1;cur=best;
    document.querySelectorAll('#dots button[data-i]').forEach((b,i)=>b.toggleAttribute('aria-current',i==cur));
    $('#journey i').style.width=(items.length>1?cur/(items.length-1)*100:0)+'%'};
  track.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});mark();
}

if(page=='projects'){
  $('#index').innerHTML=S.projects.map(p=>`<a href="#${esc(p.id)}" data-id="${esc(p.id)}">${esc(p.title)}</a>`).join('');
  $('#cases').innerHTML=S.projects.map(p=>`<article class="case" id="${esc(p.id)}">
    <h2 class="ttl rv">${star}${esc(p.title)}</h2>
    <div class="rv">${media(p.image,'Add '+p.image)}</div>
    <div class="meta rv"><div><b>Role</b><span>${esc(p.role)}</span></div><div><b>When</b><span>${esc(p.when)}</span></div><div><b>Tools</b><span>${esc((p.tools||[]).join(', '))}</span></div></div>
    <section class="block rv"><h3>Challenge</h3><p>${esc(p.challenge)}</p></section>
    <section class="block rv"><h3>What I did</h3><p>${esc(p.approach)}</p></section>
    <section class="block rv"><h3>Results</h3><div class="kpis">${(p.results||[]).map(([v,l])=>`<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div></section>
    <section class="block rv"><h3>Takeaway</h3><p>${esc(p.takeaway)}</p></section></article>`).join('');
  const idx=[...document.querySelectorAll('#index a')];
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)idx.forEach(a=>a.classList.toggle('on',a.dataset.id==e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('.case').forEach(c=>spy.observe(c));
  idx[0]?.classList.add('on');
}

if(page=='certs'){
  const badge='<svg class="badge" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="27" r="20" fill="#000"/><circle cx="32" cy="27" r="13" fill="none" stroke="#fff" stroke-width="2"/><path d="M26 27l4.5 4.5 8-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M20 43l-5 17 9-4 5 7 3-14M44 43l5 17-9-4-5 7-3-14" fill="#000" opacity=".55"/></svg>';
  $('#grid').innerHTML=S.certifications.map(c=>{const tag=c.link?'a':'div';return `<${tag} class="cert rv"${c.link?` href="${esc(c.link)}" target="_blank" rel="noopener"`:''}>${badge}<h2>${esc(c.name)}</h2><p>${esc(c.issuer)}</p><span class="d">${esc(c.date)}${c.link?' · Verify ↗':''}</span></${tag}>`}).join('');
}

// reveal blocks as they scroll in
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>rv.observe(el));
}

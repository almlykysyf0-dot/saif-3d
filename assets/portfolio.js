// Bilingual information layer for the original particle portrait.
(() => {
  const {github,projects} = window.Saif;
  const left = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  const more = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';
  const dialog = document.querySelector('#viewer');
  const www = (url,text) => `<a class="outline" target="_blank" rel="noopener noreferrer" href="${url}">${text} ${left}</a>`;
  const cv = lang => 'cv/'+(lang?'en':'ar')+'.html';
  const image = (p,l,full=false) => {
    const img=(file,alt='')=>`<img src="assets/${file}" loading="${full?'eager':'lazy'}" alt="${alt}">`;
    if(p.id==='waqar') return `<span class="phones">${img(p.image,p.title[l])}${img(p.second,l?'Product catalogue':'كتالوج المنتجات')}</span>`;
    if(p.id==='nexora') return `<span class="pulse" dir="ltr"><i></i>${img(p.image)}<b>Nexora</b></span>`;
    return img(p.image,p.title[l]);
  };
  const labels = {
    web:['ويب','Web'],desktop:['ويندوز','Windows'],mobile:['هاتف','Mobile'],game:['نموذج أولي','Prototype']
  };
  const work = (p,l)=>`<article class="item" data-kind="${p.kind}"><button type="button" class="inspect" aria-haspopup="dialog" data-project="${p.id}">
     <span class="frame ${p.id}">${image(p,l)}</span>
     <span class="name-line"><strong>${p.title[l]}</strong><i>${more}</i></span>
     <span class="item-sub">${p.sub[l]}</span>
  </button></article>`;
  const demo=(p,l,i)=>`<article class="demo">
    <a target="_blank" rel="noopener" href="${p.demo}" class="demo-visual">
      <img alt="${p.title[l]}" width="1360" height="860" src="assets/${p.image}">
      <span>${l?'Open experience':'افتح التجربة'} ${left}</span>
    </a>
    <div class="name-line"><h3>${p.title[l]}</h3><small dir="ltr">0${i+1} / 02</small></div>
    <p>${p.text[l]}</p>
    <div class="materials" dir="ltr">${p.tech.join(' &nbsp; / &nbsp; ')}</div>
  </article>`;
  let lang=0,selected='all',first=true;
  function show(id) {
    const p=projects.find(p=>p.id===id&&!p.demo);
    if(!p)return;
    const l=lang;
    const code=p.live?www(p.live,p.cta[l])+www(p.tour+'?lang='+(l?'en':'ar')+'#screens',l?'View screens':'جولة في الواجهات'):(p.repo?www(github+'/'+p.repo,'GitHub'):'');
    const loadingNote=p.live?'<p style="font-size:1rem;margin-top:16px">'+(l?'After a period of inactivity, Render may take about a minute to start the site. Explore the screenshots while you wait.':'بعد فترة من عدم الاستخدام، قد يستغرق فتح الموقع نحو دقيقة حتى تعيد Render تشغيله. يمكنك تصفّح صور الواجهات أثناء الانتظار.')+'</p>':'';
    const releases=p.release?www(github+'/'+p.repo+'/releases',l?'Releases':'الإصدارات'):'';
    dialog.innerHTML=`<div class="viewer-inner" data-lenis-prevent>
      <button class="dismiss" aria-label="${l?'Close':'إغلاق'}" type="button" autofocus>×</button>
      <div class="preview ${p.id}">${image(p,l,true)}</div>
      <div class="info">
       <span class="eyebrow">${labels[p.kind][l]}</span>
       <h2 id="view-title">${p.title[l]}</h2><p>${p.text[l]}</p>
       <ul class="tags">${p.tech.map(t=>'<li dir="ltr">'+t+'</li>').join('')}</ul>
       <div class="more-links">${code}${releases}<button class="outline copy-link" type="button">${l?'Copy project link':'نسخ رابط المشروع'}</button></div>${loadingNote}
      </div></div>`;
    dialog.querySelector('.dismiss').onclick=()=>dialog.close();
    dialog.querySelector('.copy-link').onclick=async e=>{
      const link=p.tour?p.tour+'?lang='+(l?'en':'ar'):window.Saif.site+'?lang='+(l?'en':'ar')+'&work='+id+'#project';
      try{await navigator.clipboard.writeText(link);e.target.textContent=l?'Link copied':'نُسخ الرابط';}
      catch{const field=document.createElement('input');field.value=link;field.readOnly=true;field.dir='ltr';e.target.replaceWith(field);field.select()}
    };
    dialog.showModal();
    dialog.querySelector('.viewer-inner').scrollTop=0;
    document.documentElement.classList.add('viewing');
  }
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{
    document.documentElement.classList.remove('viewing');
    if(/^https?:$/.test(location.protocol)&&new URLSearchParams(location.search).has('work')){
      const url=new URL(location.href);url.searchParams.delete('work');history.replaceState(null,'',url);
    }
  });
  function filter(id){
    selected=id;
    document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===id)));
    document.querySelectorAll('[data-kind]').forEach(a=>a.hidden=id!=='all'&&a.dataset.kind!==id);
    window.dispatchEvent(new Event('resize'));
  }
  function render(ar){
    const l=lang=ar?0:1;
    const btn=document.querySelector('.actions .contact');
    btn.textContent=l?'Explore 3D':'استكشف 3D';
    btn.href='#design';
    document.querySelector('.actions .cv').href=cv(l);
    document.querySelector('.actions .cv').textContent=l?'View CV':'السيرة الذاتية';
    document.querySelector('.profession').innerHTML=l?'<strong>Developer</strong> &amp; 3D designer':'<strong>مطوّر برمجيات</strong> ومصمّم ثلاثي الأبعاد';
    document.querySelector('#design').innerHTML=`<div class="section-heading"><p class="eyebrow">${l?'Interactive experiments':'تجارب تفاعلية'}</p>
      <h2 class="metal">${l?'3D studio':'تصاميم ثلاثية الأبعاد'}</h2></div>
      <div class="demos">${projects.filter(p=>p.demo).map((p,i)=>demo(p,l,i)).join('')}</div>`;
    const all={all:['الكل','All'],...labels};
    document.querySelector('#project').innerHTML=`<div class="section-heading"><p class="eyebrow">${l?'Selected work':'برمجيات وتطبيقات'}</p><h2 class="metal">${l?'Projects':'مشاريعي'}</h2>
      <div class="filters" role="group" aria-label="${l?'Project category':'نوع المشروع'}">${Object.entries(all).map(([k,v])=>`<button type="button" data-filter="${k}">${v[l]}</button>`).join('')}</div></div>
      <div class="items">${projects.filter(p=>!p.demo).map(p=>work(p,l)).join('')}</div>`;
    document.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>show(b.dataset.project));
    document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
    filter(selected);
    const download=document.querySelector('.bio .outline');
    download.insertAdjacentHTML('beforebegin',`<a class="outline light" href="${cv(l)}">${l?'Interactive CV':'السيرة التفاعلية'} ${left}</a> `);
    document.querySelector('#contact .channels').innerHTML=www(github,'GitHub')+`<a class="outline" href="${cv(l)}">${l?'View CV':'السيرة الذاتية'}</a>`;
    if(first){
      first=false;
      const id=new URLSearchParams(location.search).get('work');
      if(id)requestAnimationFrame(()=>show(id));
    }
  }
  window.renderSaif=render;
})();

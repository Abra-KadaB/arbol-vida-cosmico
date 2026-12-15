// SOPH IA v38 · ventana fija por pestañas (sin scroll general)
(function(){
  var nav=document.querySelector('.appnav'); if(!nav) return;
  var links=[].slice.call(nav.querySelectorAll('a[href^="#"]'));
  var ids=links.map(function(a){return a.getAttribute('href').slice(1);});
  // Contenido sin pestaña propia: se conserva dentro de su sección afín.
  var mothers=document.querySelector('section.mothers');
  var senderos=document.getElementById('senderos');
  if(mothers&&senderos) senderos.appendChild(mothers);
  var biblioteca=document.getElementById('biblioteca');
  var security=document.querySelector('.security-notice');
  var footer=document.querySelector('.footer');
  if(biblioteca&&security) biblioteca.appendChild(security);
  if(biblioteca&&footer) biblioteca.appendChild(footer);
  var panels={};
  ids.forEach(function(id){var el=document.getElementById(id); if(el){panels[id]=el; el.classList.add('spa-panel'); el.setAttribute('role','tabpanel'); el.setAttribute('tabindex','-1');}});
  nav.setAttribute('role','tablist');
  links.forEach(function(a){a.setAttribute('role','tab'); a.setAttribute('aria-selected','false');});
  var current=null, scrolls={};
  var meta=document.querySelector('.top-meta');
  function activate(id,push){
    if(!panels[id]) id='tiradas';
    if(current&&panels[current]) scrolls[current]=panels[current].scrollTop;
    var dir='from-right';
    if(current&&ids.indexOf(id)<ids.indexOf(current)) dir='from-left';
    ids.forEach(function(k){ if(panels[k]) panels[k].classList.remove('active','from-left','from-right'); });
    var panel=panels[id];
    panel.classList.add(dir);
    void panel.offsetWidth;
    panel.classList.add('active');
    panel.scrollTop=(id==='adam'||id==='arbol')?0:(scrolls[id]||0);
    links.forEach(function(a){
      var on=a.getAttribute('href')==='#'+id;
      a.classList.toggle('active',on); a.setAttribute('aria-selected',on?'true':'false');
      if(on) a.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
    });
    current=id;
    if(meta){var n=ids.indexOf(id)+1; meta.innerHTML='<span class="live-dot"></span> EXPLORACIÓN INTERACTIVA <i>·</i> '+(n<10?'0':'')+n+' / '+ids.length;}
    if(push!==false&&location.hash!=='#'+id) history.pushState(null,'','#'+id);
    document.title='SOPH IA — '+(links[ids.indexOf(id)]?links[ids.indexOf(id)].textContent.trim():'Árbol de la Vida');
    // Las escenas 3D recalculan tamaño al hacerse visibles.
    setTimeout(function(){window.dispatchEvent(new Event('resize'));},60);
    setTimeout(function(){window.dispatchEvent(new Event('resize'));},600);
  }
  links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();activate(a.getAttribute('href').slice(1));});});
  var brand=document.querySelector('.brand');
  if(brand) brand.addEventListener('click',function(e){e.preventDefault();activate('tiradas');});
  window.addEventListener('hashchange',function(){activate(location.hash.slice(1)||'tiradas',false);});
  window.addEventListener('popstate',function(){activate(location.hash.slice(1)||'tiradas',false);});
  document.addEventListener('keydown',function(e){
    var t=e.target;
    if(t&&(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable)) return;
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft') return;
    var i=ids.indexOf(current), n=e.key==='ArrowRight'?Math.min(ids.length-1,i+1):Math.max(0,i-1);
    if(n!==i) activate(ids[n]);
  });
  // Al entrar desde el intro, siempre Carta del Día primero.
  ['intro-enter','intro-skip'].forEach(function(id){
    var b=document.getElementById(id);
    if(b) b.addEventListener('click',function(){activate('tiradas');});
  });
  window.SophTabs={activate:activate,current:function(){return current;}};
  activate(location.hash.slice(1)&&panels[location.hash.slice(1)]?location.hash.slice(1):'tiradas',false);
})();

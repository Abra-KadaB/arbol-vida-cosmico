// SOPH IA · Cómics: vitrina mensual y lector overlay a pantalla completa
(function(){
  var grid=document.getElementById('comics-grid');
  var soon=document.getElementById('comics-soon');
  var reader=document.getElementById('comics-reader');
  if(!grid||!reader) return;
  // El lector vive directo en <body>: position:fixed siempre es respecto a la
  // ventana, sin ancestros con transform/filter que lo desplacen.
  document.body.appendChild(reader);
  reader.setAttribute('role','dialog');
  reader.setAttribute('aria-modal','true');
  var comics=window.SOPH_COMICS||[];
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  if(!comics.length){ if(soon) soon.hidden=false; grid.hidden=true; return; }
  if(soon) soon.hidden=true;
  grid.innerHTML=comics.map(function(c,i){
    return '<article class="comic-card">'
      +'<div class="comic-cover">'+(c.portada?'<img src="'+esc(c.portada)+'" alt="Portada de '+esc(c.titulo)+'" loading="lazy">':'')
      +(i===0?'<span class="comic-badge">Lanzamiento del mes</span>':'')+'</div>'
      +'<h3>'+esc(c.titulo)+'</h3>'
      +(c.mes?'<div class="comic-mes">'+esc(c.mes)+'</div>':'')
      +(c.descripcion?'<p>'+esc(c.descripcion)+'</p>':'')
      +'<button type="button" class="comic-read" data-comic="'+i+'">Leer cómic</button></article>';
  }).join('');
  var actual=null,pagina=0;
  var elImg=null,elCount=null,elPrev=null,elNext=null;
  var scrollGuardado=0,overflowHtml='',overflowBody='';
  function bloquearFondo(){
    scrollGuardado=window.scrollY||window.pageYOffset||0;
    overflowHtml=document.documentElement.style.overflow||'';
    overflowBody=document.body.style.overflow||'';
    document.documentElement.style.overflow='hidden';
    document.body.style.overflow='hidden';
    document.body.classList.add('comic-reader-open');
  }
  function desbloquearFondo(){
    document.documentElement.style.overflow=overflowHtml;
    document.body.style.overflow=overflowBody;
    document.body.classList.remove('comic-reader-open');
    window.scrollTo(0,scrollGuardado);
  }
  function cerrar(){
    if(reader.hidden) return;
    reader.hidden=true;reader.innerHTML='';
    actual=null;elImg=elCount=elPrev=elNext=null;
    desbloquearFondo();
  }
  function precargar(i){
    var pags=(actual&&actual.paginas)||[];
    if(i<0||i>=pags.length) return;
    var im=new Image(); im.src=pags[i];
  }
  // Cambiar de página = cambiar SOLO el src de la imagen dentro del overlay
  // fijo. Sin re-render ni focus: cero scroll.
  function mostrar(){
    var c=actual; if(!c||!elImg) return;
    var pags=c.paginas||[];
    var destino=pags[pagina];
    var im=new Image();
    im.onload=function(){
      if(!actual||pags[pagina]!==destino||!elImg) return;
      elImg.src=destino;
      elImg.alt='Página '+(pagina+1)+' de '+c.titulo;
    };
    im.src=destino;
    if(elCount) elCount.textContent=(pagina+1)+' / '+pags.length;
    if(elPrev) elPrev.disabled=(pagina===0);
    if(elNext) elNext.disabled=(pagina>=pags.length-1);
    precargar(pagina+1); precargar(pagina-1);
  }
  function cabecera(c){
    return '<div class="reader-head"><h3>'+esc(c.titulo)+'</h3>'
      +'<button type="button" class="reader-close" id="reader-close" aria-label="Cerrar lector">✕</button></div>';
  }
  function abrir(html){
    reader.innerHTML=html;
    if(reader.hidden){ bloquearFondo(); reader.hidden=false; }
    var x=document.getElementById('reader-close');
    if(x) x.addEventListener('click',function(ev){ev.preventDefault();cerrar();});
  }
  function pintar(){
    var c=actual; if(!c) return;
    var cuerpo;
    if(c.pdf){ cuerpo='<iframe class="reader-pdf" src="'+esc(c.pdf)+'" title="'+esc(c.titulo)+'"></iframe>'; }
    else{
      cuerpo='<div class="reader-stage"><img class="reader-page" id="reader-page" alt=""></div>'
        +'<div class="reader-nav"><button type="button" id="reader-prev">← Anterior</button>'
        +'<span class="reader-count" id="reader-count"></span>'
        +'<button type="button" id="reader-next">Siguiente →</button></div>';
    }
    abrir(cabecera(c)+cuerpo);
    elImg=document.getElementById('reader-page');
    elCount=document.getElementById('reader-count');
    elPrev=document.getElementById('reader-prev');
    elNext=document.getElementById('reader-next');
    if(elPrev) elPrev.addEventListener('click',function(ev){ev.preventDefault();ev.currentTarget.blur();if(pagina>0){pagina--;mostrar();}});
    if(elNext) elNext.addEventListener('click',function(ev){ev.preventDefault();ev.currentTarget.blur();if(actual&&pagina<(actual.paginas||[]).length-1){pagina++;mostrar();}});
    if(!c.pdf) mostrar();
  }
  grid.addEventListener('click',function(e){
    var b=e.target.closest('[data-comic]'); if(!b) return;
    actual=comics[+b.getAttribute('data-comic')]; pagina=0;
    if(actual.paginasJs && !actual.paginas){
      var ya=(window.SOPH_COMIC_PAGES||{})[actual.paginasKey];
      if(ya){ actual.paginas=ya; pintar(); return; }
      abrir(cabecera(actual)+'<p class="reader-msg">Abriendo el cómic…</p>');
      var lista=Array.isArray(actual.paginasJs)?actual.paginasJs:[actual.paginasJs], idx=0;
      (function cargar(){
        if(!actual) return;
        if(idx>=lista.length){ actual.paginas=(window.SOPH_COMIC_PAGES||{})[actual.paginasKey]||[]; pintar(); return; }
        var sc=document.createElement('script'); sc.src=lista[idx++];
        sc.onload=cargar;
        sc.onerror=function(){ if(actual) abrir(cabecera(actual)+'<p class="reader-msg">No se pudo abrir el cómic. Revisa tu conexión e inténtalo de nuevo.</p>'); };
        document.body.appendChild(sc);
      })(); return;
    }
    pintar();
  });
  // Nada de scroll de fondo mientras el overlay está abierto.
  reader.addEventListener('touchmove',function(e){
    if(actual&&actual.pdf) return;
    e.preventDefault();
  },{passive:false});
  reader.addEventListener('wheel',function(e){
    if(actual&&actual.pdf) return;
    e.preventDefault();
  },{passive:false});
  document.addEventListener('keydown',function(e){
    if(!actual||reader.hidden) return;
    if(e.key==='Escape'){ cerrar(); return; }
    if(actual.pdf) return;
    if(e.key==='ArrowRight'&&pagina<(actual.paginas||[]).length-1){e.preventDefault();pagina++;mostrar();}
    if(e.key==='ArrowLeft'&&pagina>0){e.preventDefault();pagina--;mostrar();}
  });
})();

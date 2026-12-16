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
  var actual=null,pagina=0,girando=false;
  var elImg=null,elBook=null,elCount=null,elPrev=null,elNext=null;
  var movimientoReducido=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    actual=null;girando=false;elImg=elBook=elCount=elPrev=elNext=null;
    desbloquearFondo();
  }
  function precargar(i){
    var pags=(actual&&actual.paginas)||[];
    if(i<0||i>=pags.length) return;
    var im=new Image(); im.src=pags[i];
  }
  function actualizarControles(){
    var pags=(actual&&actual.paginas)||[];
    if(elCount) elCount.textContent=(pagina+1)+' / '+pags.length;
    if(elPrev) elPrev.disabled=girando||pagina===0;
    if(elNext) elNext.disabled=girando||pagina>=pags.length-1;
    precargar(pagina+1); precargar(pagina-1);
  }
  function cargar(src,cb){
    var im=new Image(),hecho=false;
    function fin(){ if(!hecho){hecho=true;cb();} }
    im.onload=fin; im.onerror=fin; im.src=src;
    if(im.complete&&im.naturalWidth) fin();
    setTimeout(fin,2500);
  }
  // Primera página (sin giro): solo cambia el src dentro del overlay fijo.
  function mostrar(){
    var c=actual; if(!c||!elImg) return;
    var destino=(c.paginas||[])[pagina];
    cargar(destino,function(){
      if(!actual||!elImg||(actual.paginas||[])[pagina]!==destino) return;
      elImg.src=destino;
      elImg.alt='Página '+(pagina+1)+' de '+c.titulo;
    });
    actualizarControles();
  }
  // Giro de página como libro, dentro del overlay fijo: cero scroll.
  // Siguiente: la hoja actual gira sobre el lomo (borde izquierdo) y revela
  // la página siguiente ya colocada debajo. Anterior: la página anterior
  // viene girando desde el lomo y aterriza sobre la actual.
  function irA(nueva){
    var c=actual; if(!c||!elImg||girando) return;
    var pags=c.paginas||[];
    if(nueva<0||nueva>=pags.length||nueva===pagina) return;
    var direccion=nueva>pagina?1:-1;
    var origen=pags[pagina],destino=pags[nueva];
    pagina=nueva;
    if(movimientoReducido||!elBook||!elImg.animate){ mostrar(); return; }
    girando=true; actualizarControles();
    cargar(destino,function(){
      if(!actual||!elImg||!elBook){ girando=false; return; }
      var x=elImg.offsetLeft,y=elImg.offsetTop,w=elImg.offsetWidth,h=elImg.offsetHeight;
      // La base queda con la página que se revela (siguiente) o con la
      // actual que será cubierta (anterior).
      elImg.src=direccion>0?destino:origen;
      elImg.alt='Página '+(pagina+1)+' de '+c.titulo;
      var hoja=document.createElement('div');
      hoja.className='reader-leaf';
      hoja.setAttribute('aria-hidden','true');
      hoja.style.left=x+'px'; hoja.style.top=y+'px';
      hoja.style.width=w+'px'; hoja.style.height=h+'px';
      var cara=document.createElement('img');
      cara.src=direccion>0?origen:destino; cara.alt=''; cara.draggable=false;
      var sombra=document.createElement('div'); sombra.className='reader-leaf-shade';
      hoja.appendChild(cara); hoja.appendChild(sombra);
      elBook.appendChild(hoja);
      var desde=direccion>0?'rotateY(0deg)':'rotateY(-102deg)';
      var hasta=direccion>0?'rotateY(-102deg)':'rotateY(0deg)';
      var anim=hoja.animate([
        {transform:desde,opacity:1},
        {transform:'rotateY(-51deg)',opacity:1,offset:.55},
        {transform:hasta,opacity:direccion>0?0:1}
      ],{duration:620,easing:'cubic-bezier(.45,.05,.35,1)',fill:'forwards'});
      sombra.animate([
        {opacity:direccion>0?0:.55},
        {opacity:.55,offset:.55},
        {opacity:direccion>0?.55:0}
      ],{duration:620,easing:'ease-in-out',fill:'forwards'});
      function terminar(){
        if(hoja.parentNode) hoja.parentNode.removeChild(hoja);
        if(actual&&elImg){ elImg.src=destino; elImg.alt='Página '+(pagina+1)+' de '+c.titulo; }
        girando=false; actualizarControles();
      }
      if(anim.finished&&anim.finished.then) anim.finished.then(terminar,terminar);
      else { anim.onfinish=terminar; setTimeout(terminar,760); }
    });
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
      cuerpo='<div class="reader-stage"><div class="reader-book" id="reader-book"><img class="reader-page" id="reader-page" alt=""></div></div>'
        +'<div class="reader-nav"><button type="button" id="reader-prev">← Anterior</button>'
        +'<span class="reader-count" id="reader-count"></span>'
        +'<button type="button" id="reader-next">Siguiente →</button></div>';
    }
    abrir(cabecera(c)+cuerpo);
    elImg=document.getElementById('reader-page');
    elBook=document.getElementById('reader-book');
    elCount=document.getElementById('reader-count');
    elPrev=document.getElementById('reader-prev');
    elNext=document.getElementById('reader-next');
    if(elPrev) elPrev.addEventListener('click',function(ev){ev.preventDefault();ev.currentTarget.blur();irA(pagina-1);});
    if(elNext) elNext.addEventListener('click',function(ev){ev.preventDefault();ev.currentTarget.blur();irA(pagina+1);});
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
    if(e.key==='ArrowRight'){e.preventDefault();irA(pagina+1);}
    if(e.key==='ArrowLeft'){e.preventDefault();irA(pagina-1);}
  });
})();

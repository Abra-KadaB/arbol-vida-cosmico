// SOPH IA · Cómics: vitrina mensual y lector overlay a pantalla completa
(function(){
  var grid=document.getElementById('comics-grid');
  var soon=document.getElementById('comics-soon');
  var reader=document.getElementById('comics-reader');
  if(!grid||!reader) return;
  // El lector vive directo en <body>: position:fixed siempre es respecto a la
  // ventana, sin ancestros con transform/filter que lo desplacen.
  document.body.appendChild(reader);
  // Cómics solo para leer en la app: sin descarga (sin botón ni menú de imagen).
  [grid,reader].forEach(function(el){
    el.addEventListener('contextmenu',function(e){ if(e.target.closest('img')) e.preventDefault(); });
    el.addEventListener('dragstart',function(e){ if(e.target.closest('img')) e.preventDefault(); });
  });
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
  var actual=null,pagina=0,girando=false,rafGiro=0;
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
    if(rafGiro) cancelAnimationFrame(rafGiro); rafGiro=0;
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
  // Giro de página que se dobla como papel, dentro del overlay fijo:
  // cero scroll. La hoja se divide en 14 franjas verticales encadenadas
  // (cada una gira un poco más que la anterior), así la página se curva
  // de forma progresiva en vez de girar como tabla rígida. Brillo en el
  // doblez, sombra por franja según su ángulo y sombra proyectada sobre
  // la página de abajo. Siguiente: la página se levanta desde la esquina,
  // se curva y se va hacia el lomo revelando la siguiente. Anterior: la
  // página anterior viene curvada desde el lomo y aterriza suave.
  function irA(nueva){
    var c=actual; if(!c||!elImg||girando) return;
    var pags=c.paginas||[];
    if(nueva<0||nueva>=pags.length||nueva===pagina) return;
    var direccion=nueva>pagina?1:-1;
    var origen=pags[pagina],destino=pags[nueva];
    pagina=nueva;
    if(movimientoReducido||!elBook||!window.requestAnimationFrame){ mostrar(); return; }
    girando=true; actualizarControles();
    cargar(destino,function(){
      if(!actual||!elImg||!elBook){ girando=false; return; }
      var x=elImg.offsetLeft,y=elImg.offsetTop,w=elImg.offsetWidth,h=elImg.offsetHeight;
      elImg.src=direccion>0?destino:origen;
      elImg.alt='Página '+(pagina+1)+' de '+c.titulo;
      var caraSrc=direccion>0?origen:destino;
      var N=14, sw=w/N;
      // Sombra que la hoja proyecta sobre la página de abajo.
      var cast=document.createElement('div');
      cast.className='reader-cast'; cast.setAttribute('aria-hidden','true');
      cast.style.left=x+'px'; cast.style.top=y+'px';
      cast.style.width=w+'px'; cast.style.height=h+'px';
      elBook.appendChild(cast);
      // Cadena de franjas: la primera cuelga del lomo (borde izquierdo)
      // y cada siguiente cuelga del borde de la anterior.
      var hoja=document.createElement('div');
      hoja.className='reader-leaf'; hoja.setAttribute('aria-hidden','true');
      hoja.style.left=x+'px'; hoja.style.top=y+'px';
      hoja.style.width=sw+'px'; hoja.style.height=h+'px';
      var franjas=[],padre=hoja;
      for(var i=0;i<N;i++){
        var seg;
        if(i===0){ seg=hoja; }
        else{
          seg=document.createElement('div');
          seg.className='reader-seg';
          seg.style.left=sw+'px'; seg.style.width=sw+'px'; seg.style.height=h+'px';
          padre.appendChild(seg);
        }
        var frente=document.createElement('div'); frente.className='reader-face';
        var im=document.createElement('img');
        im.src=caraSrc; im.alt=''; im.draggable=false;
        im.style.width=w+'px'; im.style.height=h+'px';
        im.style.left=(-i*sw)+'px';
        var luz=document.createElement('div'); luz.className='reader-seg-shade';
        frente.appendChild(im); frente.appendChild(luz);
        var reverso=document.createElement('div'); reverso.className='reader-back';
        var im2=document.createElement('img');
        im2.src=caraSrc; im2.alt=''; im2.draggable=false;
        im2.style.width=w+'px'; im2.style.height=h+'px';
        im2.style.left=(-(w-(i+1)*sw))+'px';
        var luz2=document.createElement('div'); luz2.className='reader-seg-shade';
        reverso.appendChild(im2); reverso.appendChild(luz2);
        seg.appendChild(frente); seg.appendChild(reverso);
        franjas.push({seg:seg,luz:luz,luz2:luz2});
        padre=seg;
      }
      elBook.appendChild(hoja);
      var DUR=820, t0=null;
      function ease(t){ // físico: arranca suave, acelera, aterriza suave
        return t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
      }
      function pintarGiro(p){
        // p: 0 página plana en su sitio · 1 página ya pasada al lomo.
        var total=-172*p;                    // giro total de la hoja
        var curva=Math.sin(Math.PI*Math.min(1,Math.max(0,p))); // doblez máximo a mitad
        var acumulado=0;
        for(var i=0;i<N;i++){
          var u=(i+.5)/N;
          // Las franjas de la esquina se adelantan (se doblan) y las del
          // lomo esperan; al final todas se alinean: curva progresiva.
          var rel=total/N - curva*26*(u-.5)*2/N*3.2;
          acumulado+=rel;
          franjas[i].seg.style.transform='rotateY('+rel.toFixed(2)+'deg)';
          // Luz según el ángulo de cada franja: brillo en el doblez
          // (~-50°) y sombra cuando queda de canto o de espaldas.
          var rad=acumulado*Math.PI/180;
          var brillo=Math.max(0,Math.cos(rad+.9))*curva;
          var sombra=Math.min(.62,Math.abs(Math.sin(rad))*.55+.18*curva*(1-u));
          franjas[i].luz.style.background=
            'linear-gradient(90deg,rgba(0,0,0,'+(sombra*.85).toFixed(3)+'),'+
            'rgba(255,246,220,'+(brillo*.5).toFixed(3)+') 55%,'+
            'rgba(0,0,0,'+sombra.toFixed(3)+'))';
          franjas[i].luz2.style.background=
            'linear-gradient(90deg,rgba(0,0,0,'+(sombra*.7).toFixed(3)+'),'+
            'rgba(255,246,220,'+(brillo*.35).toFixed(3)+') 45%,'+
            'rgba(0,0,0,'+(sombra*.9).toFixed(3)+'))';
        }
        // La hoja se desvanece solo al final del recorrido (ya pasada).
        hoja.style.opacity=p>.86?String(Math.max(0,1-(p-.86)/.14)): '1';
        cast.style.opacity=String(.55*curva);
        cast.style.background='linear-gradient(90deg,rgba(0,0,0,'+(.5*curva).toFixed(3)+') 0%,rgba(0,0,0,'+(.28*curva).toFixed(3)+') '+(30+45*p)+'%,transparent '+(55+45*p)+'%)';
      }
      function terminar(){
        cancelAnimationFrame(rafGiro); rafGiro=0;
        if(hoja.parentNode) hoja.parentNode.removeChild(hoja);
        if(cast.parentNode) cast.parentNode.removeChild(cast);
        if(actual&&elImg){ elImg.src=destino; elImg.alt='Página '+(pagina+1)+' de '+c.titulo; }
        girando=false; actualizarControles();
      }
      function paso(ts){
        if(!actual||!elBook){ terminar(); return; }
        if(t0===null) t0=ts;
        var t=Math.min(1,(ts-t0)/DUR);
        var e=ease(t);
        pintarGiro(direccion>0?e:1-e);
        if(t<1) rafGiro=requestAnimationFrame(paso);
        else terminar();
      }
      pintarGiro(direccion>0?0:1);
      rafGiro=requestAnimationFrame(paso);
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

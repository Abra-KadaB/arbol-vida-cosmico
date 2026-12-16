// SOPH IA · Cómics: vitrina mensual y lector por páginas o PDF
(function(){
  var grid=document.getElementById('comics-grid');
  var soon=document.getElementById('comics-soon');
  var reader=document.getElementById('comics-reader');
  if(!grid||!reader) return;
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
  function pintar(){
    var c=actual; if(!c) return;
    var cuerpo;
    if(c.pdf){ cuerpo='<iframe class="reader-pdf" src="'+esc(c.pdf)+'" title="'+esc(c.titulo)+'"></iframe>'; }
    else{
      var pags=c.paginas||[];
      cuerpo='<img class="reader-page" src="'+esc(pags[pagina])+'" alt="Página '+(pagina+1)+' de '+esc(c.titulo)+'">'
        +'<div class="reader-nav"><button type="button" id="reader-prev" '+(pagina===0?'disabled':'')+'>← Anterior</button>'
        +'<span class="reader-count">'+(pagina+1)+' / '+pags.length+'</span>'
        +'<button type="button" id="reader-next" '+(pagina>=pags.length-1?'disabled':'')+'>Siguiente →</button></div>';
    }
    reader.innerHTML='<div class="reader-head"><h3>'+esc(c.titulo)+'</h3>'
      +'<button type="button" class="reader-close" id="reader-close" aria-label="Cerrar lector">✕</button></div>'+cuerpo;
    reader.hidden=false;
    var cerrar=document.getElementById('reader-close');
    cerrar.addEventListener('click',function(){reader.hidden=true;reader.innerHTML='';actual=null;});
    var prev=document.getElementById('reader-prev'),next=document.getElementById('reader-next');
    if(prev) prev.addEventListener('click',function(){if(pagina>0){pagina--;pintar();}});
    if(next) next.addEventListener('click',function(){if(pagina<(actual.paginas||[]).length-1){pagina++;pintar();}});
    reader.scrollIntoView({behavior:'smooth',block:'start'});
  }
  grid.addEventListener('click',function(e){
    var b=e.target.closest('[data-comic]'); if(!b) return;
    actual=comics[+b.getAttribute('data-comic')]; pagina=0;
    if(actual.paginasJs && !actual.paginas){
      var ya=(window.SOPH_COMIC_PAGES||{})[actual.paginasKey];
      if(ya){ actual.paginas=ya; pintar(); return; }
      reader.innerHTML='<div class="reader-head"><h3>'+esc(actual.titulo)+'</h3></div><p style="text-align:center;padding:2rem 1rem">Abriendo el cómic…</p>';
      reader.hidden=false; reader.scrollIntoView({behavior:'smooth',block:'start'});
      var lista=Array.isArray(actual.paginasJs)?actual.paginasJs:[actual.paginasJs], idx=0;
      (function cargar(){
        if(idx>=lista.length){ actual.paginas=(window.SOPH_COMIC_PAGES||{})[actual.paginasKey]||[]; pintar(); return; }
        var sc=document.createElement('script'); sc.src=lista[idx++];
        sc.onload=cargar;
        sc.onerror=function(){ reader.innerHTML='<p style="text-align:center;padding:2rem 1rem">No se pudo abrir el cómic. Revisa tu conexión e inténtalo de nuevo.</p>'; };
        document.body.appendChild(sc);
      })(); return;
    }
    pintar();
  });
  document.addEventListener('keydown',function(e){
    if(!actual||reader.hidden||actual.pdf) return;
    var sec=document.getElementById('comics');
    if(!sec||!sec.classList.contains('active')) return;
    e.stopImmediatePropagation();
    if(e.key==='ArrowRight'&&pagina<(actual.paginas||[]).length-1){pagina++;pintar();}
    if(e.key==='ArrowLeft'&&pagina>0){pagina--;pintar();}
  });
})();

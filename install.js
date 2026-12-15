/* SOPH IA v45 · Instalar app (Android/Windows: beforeinstallprompt; iOS: Safari) */
(function(){
  var block=document.getElementById('install-app');
  var btn=document.getElementById('btn-install-app');
  var help=document.getElementById('install-help');
  if(!block||!btn||!help)return;
  var deferred=null;
  var ua=navigator.userAgent||'';
  var isIOS=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var standalone=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone){block.style.display='none';return;}
  block.style.display='block';
  function showHelp(html){help.innerHTML=html;help.hidden=false;}
  if(isIOS){
    showHelp('En iPhone o iPad: abre SOPH IA en <strong>Safari</strong>, toca <strong>Compartir</strong> <span aria-hidden="true">⬆</span> y elige <strong>«Añadir a pantalla de inicio»</strong>.');
  }
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();deferred=e;
    btn.textContent='📲 Instalar app';
    if(!isIOS)help.hidden=true;
  });
  window.addEventListener('appinstalled',function(){
    deferred=null;block.style.display='none';
  });
  btn.addEventListener('click',function(){
    if(deferred){
      var p=deferred;deferred=null;
      p.prompt();
      if(p.userChoice)p.userChoice.then(function(choice){
        if(choice&&choice.outcome==='accepted'){block.style.display='none';}
        else{showHelp('Cuando quieras, toca de nuevo <strong>Instalar app</strong> para añadir SOPH IA a tu dispositivo.');}
      }).catch(function(){});
      return;
    }
    if(isIOS){
      showHelp('En iPhone o iPad: abre SOPH IA en <strong>Safari</strong>, toca <strong>Compartir</strong> <span aria-hidden="true">⬆</span> y elige <strong>«Añadir a pantalla de inicio»</strong>.');
    }else if(/android/i.test(ua)){
      showHelp('En Android: toca el menú <strong>⋮</strong> de Chrome y elige <strong>«Instalar app»</strong> o <strong>«Añadir a pantalla de inicio»</strong>.');
    }else{
      showHelp('En Windows o Mac: abre el menú <strong>⋮</strong> de Chrome o Edge y elige <strong>«Instalar SOPH IA»</strong>.');
    }
    help.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
})();

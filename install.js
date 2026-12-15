/* SOPH IA v46 · Instalar app (Android/Windows: beforeinstallprompt; iOS: Safari) */
(function(){
  var block=document.getElementById('install-app');
  var btn=document.getElementById('btn-install-app');
  var help=document.getElementById('install-help');
  if(!block||!btn||!help)return;
  var deferred=null;
  var ua=navigator.userAgent||'';
  var isIOS=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  // v46: el botón permanece siempre visible, también en modo standalone.
  block.removeAttribute('hidden');
  block.style.setProperty('display','block','important');
  block.style.setProperty('visibility','visible','important');
  block.style.setProperty('opacity','1','important');
  btn.removeAttribute('hidden');
  btn.style.setProperty('display','inline-block','important');
  btn.style.setProperty('visibility','visible','important');
  btn.style.setProperty('opacity','1','important');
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
    deferred=null;
    showHelp('SOPH IA ya está instalada en tu dispositivo. El botón permanece visible por si necesitas volver a añadirla.');
  });
  btn.addEventListener('click',function(){
    if(deferred){
      var p=deferred;deferred=null;
      p.prompt();
      if(p.userChoice)p.userChoice.then(function(choice){
        if(choice&&choice.outcome==='accepted'){showHelp('SOPH IA ya está instalada en tu dispositivo. El botón permanece visible por si necesitas volver a añadirla.');}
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

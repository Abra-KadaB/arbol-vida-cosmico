// SOPH IA — Analíticas GA4 (listo para activar)
// Pega aquí el ID de medición G-XXXXXXXXXX de Frater y se activa solo.
window.SOPH_IA_GA_ID = "G-7D67P5F0YR";
(function(){
  var id = window.SOPH_IA_GA_ID;
  if(!/^G-[A-Z0-9]+$/.test(id)) return;
  if(localStorage.getItem('sophia-analytics-consent')==='no') return;
  function load(){
    var s=document.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];
    function gtag(){dataLayer.push(arguments);}
    window.gtag=gtag;gtag('js',new Date());
    gtag('config',id,{anonymize_ip:true});
  }
  if(localStorage.getItem('sophia-analytics-consent')==='si'){load();return;}
  var bar=document.createElement('div');
  bar.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#160a2e;color:#f5e6c8;border:1px solid #c9a227;border-radius:14px;padding:14px;font:14px/1.45 system-ui';
  bar.innerHTML='Utilizamos analíticas anónimas para mejorar SOPH IA. <button id="sa-si" style="margin-left:8px">Aceptar</button> <button id="sa-no">No</button>';
  document.body.appendChild(bar);
  bar.querySelector('#sa-si').onclick=function(){localStorage.setItem('sophia-analytics-consent','si');bar.remove();load();};
  bar.querySelector('#sa-no').onclick=function(){localStorage.setItem('sophia-analytics-consent','no');bar.remove();};
})();

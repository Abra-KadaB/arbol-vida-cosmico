// SOPH IA v34 · seguridad en el cliente: sanitización de entradas y enlaces seguros.
(function(){
  'use strict';
  // Protección contra incrustación engañosa (clickjacking) en sitios ajenos.
  try{ if(window.top!==window.self){ document.documentElement.style.display='none'; window.top.location=window.self.location.href; } }catch(_){ document.documentElement.style.display='none'; }
  var LIMITS={'gem-input':80,'diary-text':2000,'account-email':254,'account-password':128,'profile-name':80,'admin-grant-email':254,'admin-grant-note':160};
  function clean(value,max){
    return String(value==null?'':value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'') // caracteres de control
      .replace(/[\u202A-\u202E\u2066-\u2069]/g,'') // controles bidi engañosos
      .slice(0,max);
  }
  window.SOPHIA_SECURITY={clean:clean,escapeHtml:function(v){return clean(v,10000).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}};
  document.addEventListener('DOMContentLoaded',function(){
    Object.keys(LIMITS).forEach(function(id){
      var el=document.getElementById(id); if(!el)return;
      el.maxLength=LIMITS[id];
      el.addEventListener('input',function(){
        var v=clean(el.value,LIMITS[id]);
        if(v!==el.value){ var pos=el.selectionStart; el.value=v; try{el.setSelectionRange(pos,pos);}catch(_){} }
      });
    });
    document.querySelectorAll('a[target="_blank"]').forEach(function(a){ a.rel='noopener noreferrer'; });
  });
})();

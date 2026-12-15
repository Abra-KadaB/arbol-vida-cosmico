/* SOPH IA · Horóscopos diarios v51
   Lectura simbólica de estudio y reflexión. Cambia cada día a medianoche
   (hora local del dispositivo) de forma determinista: la misma fecha y el
   mismo signo siempre dan el mismo texto, sin predicciones absolutas. */
(function(){
'use strict';
var SIGNS=[
 {n:'Aries',g:'♈',d:'21 mar – 19 abr',e:'Fuego',r:'Marte',m:'Cardinal',b:'cabeza y rostro',k:'impulso',s:'iniciar con valentía',w:'la prisa que atropella'},
 {n:'Tauro',g:'♉',d:'20 abr – 20 may',e:'Tierra',r:'Venus',m:'Fijo',b:'cuello y garganta',k:'constancia',s:'sostener lo que vale',w:'la terquedad que se cierra'},
 {n:'Géminis',g:'♊',d:'21 may – 20 jun',e:'Aire',r:'Mercurio',m:'Mutable',b:'brazos, manos y pulmones',k:'curiosidad',s:'conectar ideas y personas',w:'la dispersión que no aterriza'},
 {n:'Cáncer',g:'♋',d:'21 jun – 22 jul',e:'Agua',r:'la Luna',m:'Cardinal',b:'pecho y estómago',k:'cuidado',s:'proteger y nutrir',w:'el repliegue que aísla'},
 {n:'Leo',g:'♌',d:'23 jul – 22 ago',e:'Fuego',r:'el Sol',m:'Fijo',b:'corazón y espalda',k:'expresión',s:'crear y mostrar tu luz',w:'el orgullo que no escucha'},
 {n:'Virgo',g:'♍',d:'23 ago – 22 sep',e:'Tierra',r:'Mercurio',m:'Mutable',b:'abdomen e intestinos',k:'orden',s:'afinar el detalle útil',w:'la exigencia que agota'},
 {n:'Libra',g:'♎',d:'23 sep – 22 oct',e:'Aire',r:'Venus',m:'Cardinal',b:'riñones y zona lumbar',k:'equilibrio',s:'armonizar y acordar',w:'la indecisión que posterga'},
 {n:'Escorpio',g:'♏',d:'23 oct – 21 nov',e:'Agua',r:'Plutón y Marte',m:'Fijo',b:'zona pélvica',k:'profundidad',s:'transformar desde la raíz',w:'el control que tensa'},
 {n:'Sagitario',g:'♐',d:'22 nov – 21 dic',e:'Fuego',r:'Júpiter',m:'Mutable',b:'muslos y caderas',k:'horizonte',s:'expandir la mirada',w:'el exceso que promete de más'},
 {n:'Capricornio',g:'♑',d:'22 dic – 19 ene',e:'Tierra',r:'Saturno',m:'Cardinal',b:'rodillas y huesos',k:'estructura',s:'construir paso a paso',w:'la rigidez que enfría'},
 {n:'Acuario',g:'♒',d:'20 ene – 18 feb',e:'Aire',r:'Urano y Saturno',m:'Fijo',b:'pantorrillas y tobillos',k:'visión',s:'pensar distinto y compartir',w:'la distancia que desconecta'},
 {n:'Piscis',g:'♓',d:'19 feb – 20 mar',e:'Agua',r:'Neptuno y Júpiter',m:'Mutable',b:'pies',k:'sensibilidad',s:'imaginar y compadecer',w:'la evasión que difumina'}
];
var DAY_RULERS=['el Sol','la Luna','Marte','Mercurio','Júpiter','Venus','Saturno']; /* dom..sáb */
var FOCUS=['claridad','paciencia','escucha','orden','valentía','ternura','enfoque','gratitud','prudencia','creatividad','constancia','soltura'];
var PROS={
 Fuego:['Tu energía de {e} puede encender un comienzo que venías postergando.','Hay chispa para decir lo que piensas con franqueza y sin herir.','El movimiento te ordena: una acción pequeña puede destrabar el día.','Tu entusiasmo puede contagiar a quien hoy necesita un empujón.','Buen momento simbólico para {s}, con medida.','La iniciativa vale más que esperar el momento perfecto.'],
 Tierra:['Tu {k} puede convertir una idea suelta en algo concreto.','Hay suelo firme para revisar cuentas, tiempos y compromisos.','Lo sencillo y bien hecho puede rendir más que lo espectacular.','Tu paciencia práctica puede resolver lo que la prisa complica.','Buen momento simbólico para {s}, sin forzarte.','Cuidar el cuerpo y el espacio puede aclarar también la mente.'],
 Aire:['Una conversación puede abrir una puerta que no veías.','Tu mente de {e} puede conectar piezas que parecían sueltas.','Escribir lo que piensas puede darte la respuesta que buscas.','Hay aire para negociar, preguntar y aprender algo nuevo.','Buen momento simbólico para {s}, con escucha.','Una idea compartida puede crecer más que guardada.'],
 Agua:['Tu intuición puede señalar lo que la lógica aún no nombra.','Hay sensibilidad para reparar un vínculo con un gesto simple.','El descanso y el silencio pueden devolverte claridad.','Tu {k} puede ser hoy una forma concreta de fuerza.','Buen momento simbólico para {s}, sin cargarte de más.','Escuchar tu emoción sin obedecerla a ciegas puede orientarte.']
};
var CONTRAS=[
 'Cuida {w}: puede aparecer disfrazada de urgencia.',
 'Evita decidir en caliente; una pausa breve puede cambiar la lectura.',
 'No todo merece respuesta inmediata: elige dónde pones tu energía.',
 'Ojo con prometer más de lo que hoy puedes sostener.',
 'Una distracción pequeña puede robarte el hilo si no marcas un límite.',
 'Escucha antes de interpretar: hoy es fácil oír solo una parte.',
 'No te compares con el ritmo de otros; tu proceso tiene su tiempo.',
 'Si algo se tensa, respira antes de responder por escrito.'
];
var SALUD=[
 'Conviene atender {b} con suavidad: estira, respira y no fuerces.',
 'El cuerpo puede pedir agua, pausa y menos pantalla antes de dormir.',
 'Un paseo breve puede ordenar la energía mejor que otro café.',
 'Observa tu postura y tu respiración; pequeños ajustes, gran alivio.',
 'Hoy la salud se cuida con constancia, no con exigencia.',
 'Si aparece cansancio, tómalo como señal y no como enemigo.',
 'Comer con calma y sin prisa puede sentarte especialmente bien.',
 'Dedica unos minutos a soltar tensión en {b}.'
];
var DINERO=[
 'Buen día simbólico para revisar gastos pequeños antes de comprometerte.',
 'Conviene separar lo necesario de lo impulsivo antes de pagar.',
 'Una idea guardada puede valer si la ordenas y la muestras con calma.',
 'Evita prestar o gastar por compromiso; tu límite también es cuidado.',
 'Revisar un papel o una cuenta pendiente puede darte tranquilidad.',
 'El dinero de hoy se cuida con registro claro, no con preocupación.',
 'Antes de una compra, pregúntate si suma a tu {k} o solo distrae.',
 'Hay valor en cobrar, pedir o renegociar con respeto y claridad.'
];
var AMOR=[
 'Un gesto honesto puede acercar más que un discurso largo.',
 'Escuchar sin interrumpir puede ser hoy la mejor declaración.',
 'Si hay tensión, nombra lo que sientes sin acusar: puede abrir diálogo.',
 'El cariño también se demuestra respetando tiempos y espacios.',
 'Una conversación pendiente puede suavizarse si eliges bien el momento.',
 'Cuida no idealizar ni condenar: mira a la persona completa.',
 'Compartir algo sencillo puede fortalecer el vínculo.',
 'Tu {k}, bien dirigido, puede volverse ternura concreta.'
];
var CONSEJO=[
 'Elige una sola prioridad y cúmplela; lo demás puede esperar.',
 'Antes de actuar, pregúntate: ¿esto me acerca a mi centro?',
 'Haz hoy una cosa pequeña por tu yo de mañana.',
 'La respuesta puede estar en simplificar, no en añadir.',
 'Agradece algo concreto antes de dormir y anótalo.',
 'Pon un límite amable y sostenlo sin culpa.',
 'Dedica diez minutos a estudiar o contemplar sin distracción.',
 'Si dudas, vuelve al cuerpo: respira, siente los pies, decide.'
];
function hash(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function pick(rand,arr,used){var i;do{i=Math.floor(rand()*arr.length);}while(used&&used[i]);if(used)used[i]=1;return arr[i];}
function fill(t,s){return t.replace(/\{e\}/g,s.e.toLowerCase()).replace(/\{k\}/g,s.k).replace(/\{s\}/g,s.s).replace(/\{w\}/g,s.w).replace(/\{b\}/g,s.b);}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function todayKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function reading(sign,idx,date){
  var rand=rng(hash(todayKey(date)+'|soph-ia|'+idx+'|'+sign.n));
  var usedP={},usedC={};
  return {
    focus:pick(rand,FOCUS),
    pros:[fill(pick(rand,PROS[sign.e],usedP),sign),fill(pick(rand,PROS[sign.e],usedP),sign)],
    contras:[fill(pick(rand,CONTRAS,usedC),sign),fill(pick(rand,CONTRAS,usedC),sign)],
    salud:fill(pick(rand,SALUD),sign),
    dinero:fill(pick(rand,DINERO),sign),
    amor:fill(pick(rand,AMOR),sign),
    consejo:fill(pick(rand,CONSEJO),sign)
  };
}
function init(){
  var grid=document.getElementById('horoscopo-grid');
  var detail=document.getElementById('horoscopo-detail');
  var dateEl=document.getElementById('horoscopo-fecha');
  if(!grid||!detail)return;
  var fechaMostrada='';
  function pintarFecha(now){
    fechaMostrada=todayKey(now);
    var fecha=now.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    if(dateEl)dateEl.textContent='Horóscopo de hoy · '+fecha+' · regente del día: '+DAY_RULERS[now.getDay()]+'. Cambia a medianoche.';
  }
  pintarFecha(new Date());
  grid.innerHTML=SIGNS.map(function(s,i){
    return '<button class="v6-card horo-card" type="button" data-sign="'+i+'" aria-label="Horóscopo de hoy de '+esc(s.n)+'"><span class="horo-glyph" aria-hidden="true">'+s.g+'</span><strong>'+esc(s.n)+'</strong><small>'+esc(s.d)+' · '+esc(s.e)+'</small></button>';
  }).join('');
  var saved=0;try{saved=parseInt(localStorage.getItem('soph-ia-signo')||'0',10)||0;}catch(e){}
  if(saved<0||saved>11)saved=0;
  var signoActual=saved;
  function show(i){
    signoActual=i;
    var now=new Date();pintarFecha(now);
    var s=SIGNS[i],r=reading(s,i,now);
    grid.querySelectorAll('[data-sign]').forEach(function(b){b.classList.toggle('active',+b.dataset.sign===i);});
    try{localStorage.setItem('soph-ia-signo',String(i));}catch(e){}
    detail.innerHTML=
      '<div class="horo-head"><span class="horo-big" aria-hidden="true">'+s.g+'</span><div><h3>'+esc(s.n)+' · hoy</h3>'+
      '<p class="horo-meta">'+esc(s.d)+' · '+esc(s.e)+' '+esc(s.m.toLowerCase())+' · regido por '+esc(s.r)+' · Homo Signorum: '+esc(s.b)+'</p>'+
      '<p>Tema de reflexión del día: <strong>'+esc(r.focus)+'</strong>. Es una lectura simbólica para conocerte mejor, no una sentencia: observa qué resuena contigo y qué no.</p></div></div>'+
      '<div class="horo-cols">'+
      '<div class="horo-box pros"><h4>✦ A favor</h4><ul><li>'+esc(r.pros[0])+'</li><li>'+esc(r.pros[1])+'</li></ul></div>'+
      '<div class="horo-box contras"><h4>☽ A cuidar</h4><ul><li>'+esc(r.contras[0])+'</li><li>'+esc(r.contras[1])+'</li></ul></div>'+
      '<div class="horo-box"><h4>♡ Salud</h4><p>'+esc(r.salud)+'</p></div>'+
      '<div class="horo-box"><h4>◉ Dinero</h4><p>'+esc(r.dinero)+'</p></div>'+
      '<div class="horo-box"><h4>♥ Amor</h4><p>'+esc(r.amor)+'</p></div>'+
      '<div class="horo-box consejo"><h4>✧ Consejo del día</h4><p>'+esc(r.consejo)+'</p></div>'+
      '</div>'+
      '<p class="horo-note">Horóscopo diario de estudio y reflexión. No sustituye consejo médico, financiero ni terapéutico, y ninguna lectura puede decidir por ti.</p>';
  }
  grid.addEventListener('click',function(ev){
    var b=ev.target.closest('[data-sign]');if(!b)return;show(+b.dataset.sign);
  });
  show(saved);
  /* Renovación exacta a las 00:00 locales, sin recargar la app y
     conservando el signo elegido. Al volver de segundo plano o de
     suspensión se comprueba el cambio de fecha. */
  var temporizadorMedianoche=null;
  function renovarSiCambioElDia(){
    if(todayKey(new Date())!==fechaMostrada)show(signoActual);
  }
  function programarMedianoche(){
    clearTimeout(temporizadorMedianoche);
    var ahora=new Date();
    var medianoche=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate()+1,0,0,0,0);
    temporizadorMedianoche=setTimeout(function(){
      renovarSiCambioElDia();
      programarMedianoche();
    },Math.max(0,medianoche-ahora));
  }
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden){renovarSiCambioElDia();programarMedianoche();}
  });
  window.addEventListener('focus',function(){renovarSiCambioElDia();programarMedianoche();});
  programarMedianoche();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

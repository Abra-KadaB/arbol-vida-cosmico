// ===== SOPH IA v6/v11 =====
(function(){
'use strict';
const EDU=window.EDU||{sephirot:[],arcanos:[]};
const IMG=window.TAROT_IMG||{};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- 1) Cruz Celta ---------- */
const CELTIC=['1 · Presente — la situación','2 · Cruce — el desafío','3 · Raíz — fundamento inconsciente','4 · Pasado reciente','5 · Corona — lo que se busca','6 · Futuro cercano','7 · Tú — tu actitud','8 · Entorno — influencias externas','9 · Esperanzas y temores','10 · Resultado — desenlace'];
function majorCard(c,pos){
  return `<article class="tirada-card"><div class="tirada-pos">${esc(pos)}</div>
  <img loading="lazy" src="${IMG[c.numero]||''}" alt="Arcano ${esc(c.nombre)} del Tarot Abrakadab">
  <h3>${c.numero} · ${esc(c.nombre)} <span class="hebrew-inline">${esc(c.letraHebraica)}</span></h3>
  <p class="edu-sub">${esc(c.correspondenciaHebraica)} · ${esc(c.correspondenciaAstrológica)} · ${esc(c.senderoÁrbol)}</p>
  <p><strong>Simbólico:</strong> ${esc(c.significadoSimbólico)}</p>
  <p><strong>Espiritual:</strong> ${esc(c.interpretaciónEspiritual)}</p>
  <p><strong>Psicológico:</strong> ${esc(c.interpretaciónPsicológica)}</p>
  <p><strong>Anatomía oculta:</strong> ${esc(c.anatomía)}</p>
  <div class="share-row"><button class="v6-btn" data-share="${c.numero}">Compartir ficha</button></div></article>`;
}
const btnCeltic=$('btn-celtic');
if(btnCeltic)btnCeltic.addEventListener('click',()=>{
  const m=[...EDU.arcanos].sort(()=>Math.random()-.5).slice(0,10);
  $('celtic-out').innerHTML=m.map((c,i)=>majorCard(c,CELTIC[i])).join('');
  $('celtic-out').scrollIntoView({behavior:'smooth',block:'start'});
});

/* ---------- 2) Arcanos Menores ---------- */
const MENORES=window.MENORES||[];
const PALOS={bastos:'🜂 Bastos · Fuego',copas:'🜄 Copas · Agua',espadas:'🜁 Espadas · Aire',oros:'🜃 Oros · Tierra'};
function renderMenores(palo){
  const g=$('menores-grid'); if(!g)return;
  const list=MENORES.filter(c=>!palo||c.palo===palo);
  g.innerHTML=list.map(c=>`<button class="v6-card" data-id="${c.id}"><strong>${esc(c.nombre)}</strong><small>${esc(PALOS[c.palo])}<br>Sephirah: ${esc(c.sephirah)}<br>${esc(c.decanato)}</small></button>`).join('');
  g.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>{
    const c=MENORES.find(x=>x.id===+b.dataset.id);
    const d=$('menores-detail');
    d.innerHTML=`<h3>${esc(c.nombre)}</h3>
    <p class="edu-sub">${esc(PALOS[c.palo])} · Elemento ${esc(c.elemento)} · Sephirah: ${esc(c.sephirah)} · Decanato: ${esc(c.decanato)} · Correspondencia astrológica: ${esc(c.correspondenciaAstrológica)}</p>
    <h4>Significado simbólico</h4><p>${esc(c.significadoSimbólico)}</p>
    <h4>Interpretación espiritual</h4><p>${esc(c.interpretaciónEspiritual)}</p>
    <h4>Interpretación psicológica</h4><p>${esc(c.interpretaciónPsicológica)}</p>
    <p><strong>Anatomía oculta:</strong> ${esc(c.anatomía)}</p>
    <div class="share-row"><button class="v6-btn" data-share-menor="${c.id}">Compartir ficha</button></div>`;
    d.scrollIntoView({behavior:'smooth',block:'start'});
  }));
}
document.querySelectorAll('[data-palo]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-palo]').forEach(x=>x.classList.toggle('active',x===b));
  renderMenores(b.dataset.palo||null);
}));
renderMenores(null);

/* ---------- 3) Calendario lunar y horas planetarias ---------- */
const SYNODIC=29.530588853, NEW_MOON_REF=Date.UTC(2000,0,6,18,14);
function moonInfo(now){
  const age=((now-NEW_MOON_REF)/86400000)%SYNODIC;
  const a=age<0?age+SYNODIC:age;
  const illum=(1-Math.cos(2*Math.PI*a/SYNODIC))/2;
  const names=['Luna nueva','Creciente','Cuarto creciente','Gibosa creciente','Luna llena','Gibosa menguante','Cuarto menguante','Menguante'];
  const idx=Math.floor(((a/SYNODIC)*8+0.5))%8;
  const toNew=(SYNODIC-a), toFull=a<SYNODIC/2?(SYNODIC/2-a):(SYNODIC*1.5-a);
  return {age:a,illum,name:names[idx],toNew,toFull,waxing:a<SYNODIC/2};
}
function fmtDate(d){return d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'})+' · '+d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}
function renderMoon(){
  const el=$('moon-out'); if(!el)return;
  const now=new Date(), m=moonInfo(now.getTime());
  const pct=Math.round(m.illum*100);
  const shadow=m.waxing?`linear-gradient(90deg,#141a28 ${100-pct}%,#e9e2cf ${100-pct}%)`:`linear-gradient(90deg,#e9e2cf ${pct}%,#141a28 ${pct}%)`;
  el.innerHTML=`<div class="moon-wrap"><div class="moon-disc" style="background:${shadow}" aria-hidden="true"></div>
  <div><h3 style="font:500 24px Cinzel,serif;color:#e5d3a3;margin:0 0 8px">${m.name}</h3>
  <p class="edu-sub">Hoy ${fmtDate(now)} (tu zona: ${esc(Intl.DateTimeFormat().resolvedOptions().timeZone||'')})<br>
  Edad lunar: ${m.age.toFixed(1)} días · Iluminación: ${pct}% · ${m.waxing?'Creciendo':'Menguando'}<br>
  Próxima luna llena aprox.: ${fmtDate(new Date(now.getTime()+m.toFull*86400000))}<br>
  Próxima luna nueva aprox.: ${fmtDate(new Date(now.getTime()+m.toNew*86400000))}</p></div></div>`;
}
// Salida/puesta del sol (aprox. NOAA simplificada)
function sunTimes(date,lat,lon){
  const rad=Math.PI/180, start=new Date(date.getFullYear(),0,0);
  const doy=Math.floor((date-start)/86400000);
  const lngHour=lon/15;
  function calc(isRise){
    const t=doy+((isRise?6:18)-lngHour)/24;
    const M=(0.9856*t)-3.289;
    let L=M+1.916*Math.sin(M*rad)+0.020*Math.sin(2*M*rad)+282.634; L=((L%360)+360)%360;
    let RA=Math.atan(0.91764*Math.tan(L*rad))/rad; RA=((RA%360)+360)%360;
    RA+=(Math.floor(L/90)*90-Math.floor(RA/90)*90); RA/=15;
    const sinDec=0.39782*Math.sin(L*rad), cosDec=Math.cos(Math.asin(sinDec));
    const cosH=(Math.cos(90.833*rad)-sinDec*Math.sin(lat*rad))/(cosDec*Math.cos(lat*rad));
    if(cosH>1||cosH<-1)return null;
    let H=isRise?360-Math.acos(cosH)/rad:Math.acos(cosH)/rad; H/=15;
    const T=H+RA-0.06571*t-6.622;
    let UT=((T-lngHour)%24+24)%24;
    const d=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
    return new Date(d.getTime()+UT*3600000);
  }
  return {sunrise:calc(true),sunset:calc(false)};
}
const CHALDEAN=['Saturno ♄','Júpiter ♃','Marte ♂','Sol ☉','Venus ♀','Mercurio ☿','Luna ☽'];
const DAY_RULER={0:'Sol ☉',1:'Luna ☽',2:'Marte ♂',3:'Mercurio ☿',4:'Júpiter ♃',5:'Venus ♀',6:'Saturno ♄'};
function renderHours(lat,lon,label){
  const el=$('hours-out'); if(!el)return;
  const now=new Date();
  let {sunrise,sunset}=sunTimes(now,lat,lon);
  let base=new Date(now);
  if(sunrise&&now<sunrise){base=new Date(now.getTime()-86400000);({sunrise,sunset}=sunTimes(base,lat,lon));}
  if(!sunrise||!sunset){el.innerHTML='<p>No se pudo calcular para esta ubicación.</p>';return;}
  const tomorrow=sunTimes(new Date(base.getTime()+86400000),lat,lon).sunrise;
  const dayLen=(sunset-sunrise)/12, nightLen=(tomorrow-sunset)/12;
  const ruler=DAY_RULER[base.getDay()];
  let idx=CHALDEAN.indexOf(ruler);
  const rows=[]; let cur=null;
  for(let i=0;i<24;i++){
    const isDay=i<12;
    const start=new Date((isDay?sunrise:sunset).getTime()+(isDay?i:i-12)*(isDay?dayLen:nightLen));
    const end=new Date(start.getTime()+(isDay?dayLen:nightLen));
    const planet=CHALDEAN[(idx+i)%7];
    const isNow=now>=start&&now<end;
    if(isNow)cur={planet,isDay,n:(i%12)+1};
    rows.push(`<tr class="${isNow?'now':''}"><td>${isDay?'Día':'Noche'} ${(i%12)+1}</td><td>${planet}</td><td>${start.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})} – ${end.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}</td></tr>`);
  }
  el.innerHTML=`<p class="edu-sub">Ubicación: ${esc(label)} · Regente del día: <strong>${ruler}</strong> · Amanecer ${sunrise.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})} · Atardecer ${sunset.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}</p>
  ${cur?`<p style="font:500 20px Cinzel,serif;color:#e5d3a3">Hora planetaria actual: ${cur.planet} (${cur.isDay?'de día':'de noche'} ${cur.n})</p>`:''}
  <table class="hours-table"><tr><th>Hora</th><th>Planeta</th><th>Horario local</th></tr>${rows.join('')}</table>
  <p class="section-copy">Horas desiguales tradicionales: el día y la noche se dividen en 12 según amanecer y atardecer reales. Cálculo aproximado en tu dispositivo.</p>`;
}
renderMoon();
renderHours(19.4326,-99.1332,'Ciudad de México (predeterminada)');
const btnGeo=$('btn-geo');
if(btnGeo)btnGeo.addEventListener('click',()=>{
  if(!navigator.geolocation){btnGeo.textContent='Tu dispositivo no comparte la ubicación';return;}
  btnGeo.textContent='Buscando ubicación…';
  navigator.geolocation.getCurrentPosition(p=>{
    renderHours(p.coords.latitude,p.coords.longitude,'tu ubicación');
    btnGeo.textContent='📍 Usar mi ubicación';
  },()=>{btnGeo.textContent='Sin permiso: se queda CDMX';},{timeout:8000});
});
setInterval(()=>{renderMoon();},60000);

/* ---------- 4) Ruta de estudio MAAT · Diez Etapas ---------- */
const ETAPAS=[
 {n:'I',name:'Neófito',seph:'Sin sefirá · etapa preparatoria',tema:'Aproximación: observación, fundamentos y ética MAAT. Todavía no ocupa un lugar del Árbol.',practica:'Diario diario de 5 minutos y respiración consciente al despertar, 7 días seguidos.',examen:['¿Observo mis hábitos automáticos sin juzgarme?','¿Puedo sostener una práctica breve todos los días sin negociar conmigo?','¿Actúo con verdad, justicia y orden en lo cotidiano?']},
 {n:'II',name:'Zelator',seph:'Malkuth',tema:'La tierra: cuerpo, práctica concreta, disciplina, estudio y acción.',practica:'Atender el cuerpo cada día —sueño, alimento, movimiento— y cumplir una práctica breve a la misma hora.',examen:['¿Mi cuerpo está atendido: sueño, alimento, movimiento?','¿Mi práctica diaria es concreta y constante, no solo intención?','¿Lo que estudio se convierte en acción en mi vida?']},
 {n:'III',name:'Dominus Liminis',seph:'Yesod · Hod · Netzach',tema:'El señor del umbral integra fundamento, mente y deseo: imaginación, pensamiento y emoción en equilibrio, con discernimiento antes de entrar al centro.',practica:'Registro de sueños al despertar, estudio semanal de una letra hebrea y una práctica artística o devocional sin buscar reconocimiento.',examen:['¿Distingo imaginación creadora de fantasía evasiva?','¿Puedo explicar con mis palabras lo que estudio y callar cuando no sé?','¿Mi deseo sirve a mi propósito o me arrastra?']},
 {n:'IV',name:'Adeptus Minor',seph:'Tiphareth',tema:'El corazón dorado del Árbol: centro, equilibrio e integración interior.',practica:'Meditación en Tiphareth y revisión honesta de la propia historia.',examen:['¿Quién soy cuando nadie me mira?','¿Qué parte de mi ego estoy dispuesto a soltar?','¿Mi centro se mantiene en la tormenta?']},
 {n:'V',name:'Adeptus Major',seph:'Geburah',tema:'Rigor que corta: voluntad y responsabilidad de los propios actos.',practica:'Un ayuno o renuncia consciente y revisión de compromisos.',examen:['¿Sé decir no a tiempo?','¿Mi severidad es justicia o venganza?','¿Asumo las consecuencias de mis actos sin culpar a otros?']},
 {n:'VI',name:'Adeptus Exemptus',seph:'Chesed',tema:'Misericordia y orden amplio: discernimiento, autonomía y revisión de creencias, sin dependencias intelectuales ni espirituales.',practica:'Revisar una creencia heredada por semana: de dónde viene, si sigue siendo mía y qué orden más amplio sirve.',examen:['¿Qué creencias sostengo solo porque me las enseñaron?','¿Puedo pensar por mí mismo sin romper con todos?','¿Mi misericordia ordena o solo evita el conflicto?']},
 {n:'VII',name:'Viator Abyssi',seph:"Da'ath (umbral)",tema:'El viajero del abismo: Da’ath como umbral del conocimiento, la incertidumbre y la pérdida de certezas; no es una undécima sefirá.',practica:'Silencio prolongado y contemplación sin buscar resultados.',examen:['¿Puedo no saber sin angustiarme?','¿Suelto el control de mi imagen?','¿Atravieso el vacío sin inventar certezas?']},
 {n:'VIII',name:'Magister Templi',seph:'Binah',tema:'Comprensión y forma madre: contemplación e integración.',practica:'Estudio profundo de un solo tema durante un mes y servicio silencioso.',examen:['¿Comprendo antes de juzgar?','¿Acepto los límites como forma sagrada?','¿Sirvo sin esperar retorno?']},
 {n:'IX',name:'Magus',seph:'Chokmah',tema:'Sabiduría dinámica: lenguaje y creación; la palabra que crea.',practica:'Crear y compartir una obra que enseñe a otros, con humildad.',examen:['¿Mi palabra crea o destruye?','¿Enseño desde la experiencia, no desde el ego?','¿Sigo siendo aprendiz eterno?']},
 {n:'X',name:'Ipsissimus',seph:'Kether',tema:'La corona: unidad e integración, horizonte de libertad interior sin depender del reconocimiento de nadie. No es meta que se compre ni se confiera.',practica:'Contemplación de la unidad y gratitud diaria.',examen:['¿Vivo en coherencia con lo que digo?','¿Mi práctica me hace más humano y más libre?','¿Puedo soltar también la meta?']}
];
function renderEtapas(){
  const g=$('etapas-grid'); if(!g)return;
  const done=store.get('atlas-etapas',{});
  g.innerHTML=ETAPAS.map((e,i)=>`<button class="v6-card" data-i="${i}"><strong>${e.n} · ${esc(e.name)}</strong><small>${esc(e.seph)}${done[i]?' · ✓ autoexamen hecho':''}</small></button>`).join('');
  g.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>showEtapa(+b.dataset.i)));
}
const MAAT_POST_URL='https://facebook.com/100063507356415/posts/pfbid0viLmyPGyKu6rPvfJMgg4YmJqXCRL1Dxbkw55AFDda7NL6AtyYg6rg6Y8uDcAYx7Vl/';
function showMaatInvite(e){
  document.querySelector('.maat-invite-overlay')?.remove();
  const overlay=document.createElement('div');
  overlay.className='maat-invite-overlay';
  overlay.innerHTML=`<div class="maat-invite-stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="maat-invite-card" role="dialog" aria-modal="true" aria-labelledby="maat-invite-title">
      <button class="maat-invite-close" type="button" aria-label="Cerrar invitación">×</button>
      <div class="maat-invite-halo" aria-hidden="true"><img src="icon.svg?v=14" alt=""></div>
      <p class="maat-invite-eyebrow">AUTOEXAMEN COMPLETADO · ETAPA ${esc(e.n)}</p>
      <h3 id="maat-invite-title">Continúa tu camino en la Escuela de Misterios de MAAT</h3>
      <p>Has completado el autoexamen de <strong>${esc(e.name)}</strong>. Si deseas profundizar con estudio guiado, materiales y acompañamiento, te invitamos a conocer la Escuela y unirte a su próxima cohorte.</p>
      <p class="maat-invite-note">No buscamos seguidores, buscamos hermanos. La inscripción es al estudio; no promete ni confiere iniciaciones ni etapas.</p>
      <a class="maat-invite-cta" href="${MAAT_POST_URL}" target="_blank" rel="noopener noreferrer">Unirme a la Escuela de Misterios de MAAT</a>
      <button class="maat-invite-later" type="button">Seguir explorando SOPH IA</button>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(()=>overlay.classList.add('show'));
  const close=()=>{overlay.classList.remove('show');setTimeout(()=>overlay.remove(),350);document.removeEventListener('keydown',onKey);};
  const onKey=ev=>{if(ev.key==='Escape')close();};
  overlay.querySelector('.maat-invite-close').addEventListener('click',close);
  overlay.querySelector('.maat-invite-later').addEventListener('click',close);
  overlay.addEventListener('click',ev=>{if(ev.target===overlay)close();});
  document.addEventListener('keydown',onKey);
  overlay.querySelector('.maat-invite-cta').focus({preventScroll:true});
}
function showEtapa(i){
  const e=ETAPAS[i], done=store.get('atlas-etapas',{});
  const checks=store.get('atlas-etapa-checks-'+i,[false,false,false]);
  const d=$('etapas-detail');
  d.innerHTML=`<h3>Etapa ${e.n} · ${esc(e.name)}</h3>
  <p class="edu-sub">Correspondencia pedagógica: ${esc(e.seph)}</p>
  <p>${esc(e.tema)}</p><h4>Práctica</h4><p>${esc(e.practica)}</p>
  <h4>Autoexamen — uno mismo se da el resultado</h4>
  ${e.examen.map((q,j)=>`<label class="etapa-check"><input type="checkbox" data-q="${j}" ${checks[j]?'checked':''}><span>${esc(q)}</span></label>`).join('')}
  <p class="section-copy">${done[i]?'✓ Marcaste tu autoexamen de esta etapa.':'Marca las tres preguntas cuando tu respuesta honesta sea sí.'} Esto es estudio y autoexamen: no confiere iniciación, admisión ni etapa alguna; las etapas no se venden ni se confieren.</p>`;
  d.querySelectorAll('[data-q]').forEach(cb=>cb.addEventListener('change',()=>{
    const arr=[...d.querySelectorAll('[data-q]')].map(x=>x.checked);
    const wasDone=!!store.get('atlas-etapas',{})[i];
    store.set('atlas-etapa-checks-'+i,arr);
    const all=store.get('atlas-etapas',{}); all[i]=arr.every(Boolean); store.set('atlas-etapas',all);
    renderEtapas(); showEtapa(i);
    if(arr.every(Boolean)&&!wasDone)setTimeout(()=>showMaatInvite(e),450);
  }));
  d.scrollIntoView({behavior:'smooth',block:'start'});
}
renderEtapas();

/* ---------- 5) Modo práctica ---------- */
const selSeph=$('practica-seph');
if(selSeph&&EDU.sephirot.length){
  selSeph.innerHTML=EDU.sephirot.map((s,i)=>`<option value="${i}">${s.number}. ${esc(s.name)} · ${esc(s.translation)}</option>`).join('');
  const show=()=>{
    const s=EDU.sephirot[+selSeph.value];
    $('practica-out').innerHTML=`<h3>${s.number}. ${esc(s.name)} <span class="hebrew-inline">${esc(s.hebrew)}</span></h3>
    <p class="edu-sub">${esc(s.planetSymbol)} ${esc(s.planet)} · Color: ${esc(s.color)} · Virtud: ${esc(s.virtue)}</p>
    <h4>Meditación</h4><p>${esc(s.meditation)}</p><h4>Práctica</h4><p>${esc(s.practice)}</p>`;
  };
  selSeph.addEventListener('change',show); show();
}
let breathTimer=null;
function stopBreath(){if(breathTimer){clearTimeout(breathTimer);breathTimer=null;}const c=$('breath-circle');if(c){c.style.transform='scale(1)';c.textContent='Respiración';}}
function startBreath(pattern,label){
  stopBreath();
  const c=$('breath-circle'); let step=0,cycles=0;
  const phases=pattern; // [texto, segundos, escala]
  function next(){
    const [txt,secs,scale]=phases[step%phases.length];
    c.textContent=txt+' · '+secs;
    c.style.transitionDuration=secs+'s';
    c.style.transform=`scale(${scale})`;
    let left=secs;
    const tick=setInterval(()=>{left--;if(left>0)c.textContent=txt+' · '+left;else clearInterval(tick);},1000);
    breathTimer=setTimeout(()=>{step++;if(step%phases.length===0)cycles++;next();},secs*1000);
  }
  c.setAttribute('aria-label',label); next();
}
const b444=$('btn-breath-444'),b478=$('btn-breath-478'),bStop=$('btn-breath-stop');
if(b444)b444.addEventListener('click',()=>startBreath([['Inhala',4,1.25],['Sostén',4,1.25],['Exhala',4,1],['Sostén',4,1]],'Respiración cuadrada 4-4-4-4'));
if(b478)b478.addEventListener('click',()=>startBreath([['Inhala',4,1.25],['Sostén',7,1.25],['Exhala',8,1]],'Respiración 4-7-8'));
if(bStop)bStop.addEventListener('click',stopBreath);
// Diario local
function renderDiary(){
  const el=$('diary-list'); if(!el)return;
  const entries=store.get('atlas-diario',[]);
  el.innerHTML=entries.length?entries.map((e,i)=>`<div class="diary-entry"><button data-del="${i}" aria-label="Borrar entrada">✕</button><small>${esc(e.fecha)}</small>${esc(e.texto)}</div>`).join(''):'<p class="section-copy">Tu diario se guarda solo en este dispositivo. Escribe tu primera entrada.</p>';
  el.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{
    const arr=store.get('atlas-diario',[]); arr.splice(+b.dataset.del,1); store.set('atlas-diario',arr); renderDiary();
  }));
}
const btnDiary=$('btn-diary-save');
if(btnDiary)btnDiary.addEventListener('click',()=>{
  const t=$('diary-text').value.trim(); if(!t)return;
  const arr=store.get('atlas-diario',[]);
  arr.unshift({fecha:new Date().toLocaleString('es-MX',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}),texto:t});
  store.set('atlas-diario',arr); $('diary-text').value=''; renderDiary();
});
renderDiary();

/* ---------- 7) Compartir ficha como imagen con logo ---------- */
const LOGO_B64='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';
function wrapText(ctx,text,x,y,maxW,lh,maxLines){
  const words=String(text||'').split(/\s+/); let line='',lines=0;
  for(const w of words){
    const test=line?line+' '+w:w;
    if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lh;lines++;line=w;if(lines>=maxLines)return y;}
    else line=test;
  }
  if(line&&lines<maxLines){ctx.fillText(line,x,y);y+=lh;}
  return y;
}
async function shareFicha(title,sub,body,imgUrl){
  const cv=document.createElement('canvas'); cv.width=1080; cv.height=1350;
  const ctx=cv.getContext('2d');
  const grad=ctx.createRadialGradient(540,520,80,540,675,900);
  grad.addColorStop(0,'#16203a'); grad.addColorStop(1,'#070910');
  ctx.fillStyle=grad; ctx.fillRect(0,0,1080,1350);
  ctx.strokeStyle='#c6a96b'; ctx.lineWidth=4; ctx.strokeRect(36,36,1008,1278);
  ctx.textAlign='center';
  let y=130;
  if(imgUrl){
    try{
      const im=new Image(); im.crossOrigin='anonymous';
      await new Promise((res,rej)=>{im.onload=res;im.onerror=rej;im.src=imgUrl;});
      const w=420,h=560; ctx.drawImage(im,(1080-w)/2,y,w,h); y+=h+70;
    }catch(e){/* sin imagen: ficha solo texto */}
  }
  ctx.fillStyle='#e5d3a3'; ctx.font='600 54px Cinzel, serif';
  y=wrapText(ctx,title,540,y,920,64,2)+6;
  ctx.fillStyle='#c6a96b'; ctx.font='30px "DM Sans", sans-serif';
  y=wrapText(ctx,sub,540,y,920,40,2)+18;
  ctx.fillStyle='#d8d3c8'; ctx.font='32px "DM Sans", sans-serif';
  wrapText(ctx,body,540,y,900,46,6);
  // Logo F.232 al pie
  try{
    const logo=new Image();
    await new Promise((res,rej)=>{logo.onload=res;logo.onerror=rej;logo.src='data:image/png;base64,'+LOGO_B64;});
    const lw=360,lh=lw*logo.height/logo.width;
    ctx.drawImage(logo,(1080-lw)/2,1350-lh-58,lw,lh);
  }catch(e){
    ctx.fillStyle='#c6a96b'; ctx.font='600 40px Cinzel, serif';
    ctx.fillText('F.232 · SOPH IA',540,1280);
  }
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  const file=new File([blob],'soph-ia-ficha.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:'SOPH IA · F.232'});return;}catch(e){if(e.name==='AbortError')return;}
  }
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='soph-ia-ficha.png'; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-share],[data-share-menor]'); if(!b)return;
  if(b.dataset.share!==undefined&&b.dataset.share!==''){
    const c=EDU.arcanos.find(x=>x.numero===+b.dataset.share);
    if(c)shareFicha(c.numero+' · '+c.nombre,`${c.correspondenciaHebraica} ${c.letraHebraica} · ${c.correspondenciaAstrológica} · ${c.senderoÁrbol}`,c.significadoSimbólico+'. '+c.interpretaciónEspiritual,IMG[c.numero]);
  }else{
    const c=MENORES.find(x=>x.id===+b.dataset.shareMenor);
    if(c)shareFicha(c.nombre,`${PALOS[c.palo]} · Sephirah ${c.sephirah} · ${c.decanato}`,c.significadoSimbólico+'. '+c.interpretaciónEspiritual,null);
  }
});

/* ---------- 8) Donativos y biblioteca (preparación) ---------- */
const btnDonate=$('btn-donate');
if(btnDonate)btnDonate.addEventListener('click',()=>{
  const m=$('donate-msg'); if(m){m.style.display='block';m.scrollIntoView({behavior:'smooth',block:'center'});}
});
document.querySelectorAll('[data-lock]').forEach(b=>b.addEventListener('click',()=>{
  const m=$('donate-msg'); if(m){m.style.display='block';m.scrollIntoView({behavior:'smooth',block:'center'});}
}));

/* ---------- 6) PWA ---------- */
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});
}
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;const b=$('btn-install');if(b)b.style.display='inline-block';});
const btnInstall=$('btn-install');
if(btnInstall)btnInstall.addEventListener('click',async()=>{
  if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;btnInstall.style.display='none';}
});
})();

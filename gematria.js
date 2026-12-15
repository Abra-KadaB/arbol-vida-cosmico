// Gematría Hebraica auténtica — SOPH IA
// Valores estándar (Mispar Hechrachi/Ragil): 1–9, 10–90, 100–400.
// Finales: en el método estándar valen como su letra base; en Mispar Gadol valen 500–900.
(function(){
const L=[
['א','Aleph',1,'Buey','Madre · Aire · El Loco · Sendero 11','Origen silencioso, unidad, aliento primordial y potencial antes de la forma.'],
['ב','Bet',2,'Casa','Doble · Mercurio (Golden Dawn) · El Mago · Sendero 12','Morada y recipiente: la conciencia que habita, ordena y da forma.'],
['ג','Gimel',3,'Camello','Doble · Luna · La Sacerdotisa · Sendero 13','Movimiento y recompensa: atravesar el desierto llevando la memoria del agua.'],
['ד','Dalet',4,'Puerta','Doble · Venus · La Emperatriz · Sendero 14','Umbral, pobreza y apertura: lo que entra y sale entre mundos.'],
['ה','He',5,'Ventana / revelación','Simple · Aries · El Emperador · Sendero 15 (Golden Dawn)','Aliento revelado, visión y estructura que se manifiesta.'],
['ו','Vav',6,'Gancho / clavo','Simple · Tauro · El Hierofante · Sendero 16','Unión y conexión: el enlace entre arriba y abajo.'],
['ז','Zayin',7,'Arma / espada','Simple · Géminis · Los Enamorados · Sendero 17','Corte y discernimiento: separar para elegir con conciencia.'],
['ח','Jet (Chet)',8,'Cerca / valla','Simple · Cáncer · El Carro · Sendero 18','Límite vivo y protección: el cerco que guarda la vida interior.'],
['ט','Tet',9,'Serpiente','Simple · Leo · La Fuerza · Sendero 19','Energía contenida y sabiduría instintiva que se domina con dulzura.'],
['י','Yod',10,'Mano','Simple · Virgo · El Ermitaño · Sendero 20','Semilla y punto de origen: la chispa pequeña que contiene el todo.'],
['כ','Kaf',20,'Palma de la mano','Doble · Júpiter · La Rueda · Sendero 21','Asir y soltar, bendición y ciclo: la palma que recibe y gira.'],
['ל','Lamed',30,'Aguijón / vara de enseñanza','Simple · Libra · La Justicia · Sendero 22','Aprendizaje y elevación: la letra más alta, que apunta al cielo.'],
['מ','Mem',40,'Agua','Madre · Agua · El Colgado · Sendero 23','Aguas primordiales, matriz, disolución y memoria profunda.'],
['נ','Nun',50,'Pez','Simple · Escorpio · La Muerte · Sendero 24','Vida en las profundidades, caída y renacimiento.'],
['ס','Samekh',60,'Apoyo / pilar','Simple · Sagitario · La Templanza · Sendero 25','Sostén y círculo: el apoyo que permite la alquimia interior.'],
['ע','Ayin',70,'Ojo','Simple · Capricornio · El Diablo · Sendero 26','Visión y fuente: ver más allá de la apariencia y de la atadura.'],
['פ','Pe',80,'Boca','Doble · Marte · La Torre · Sendero 27','Palabra que crea y que rompe: expresión, decreto y revelación.'],
['צ','Tzaddi',90,'Anzuelo','Simple · Acuario · La Estrella · Sendero 28 (Golden Dawn)','Justo que pesca en aguas profundas; humildad y esperanza.'],
['ק','Qof',100,'Nuca / parte posterior de la cabeza','Simple · Piscis · La Luna · Sendero 29','Lo inconsciente y cíclico, el umbral entre sueño y vigilia.'],
['ר','Resh',200,'Cabeza','Doble · Sol · El Sol · Sendero 30','Conciencia despierta, rostro y principio rector iluminado.'],
['ש','Shin',300,'Diente / fuego','Madre · Fuego · El Juicio · Sendero 31','Fuego espiritual de tres llamas: transformación y despertar.'],
['ת','Tav',400,'Marca / cruz / sello','Doble · Saturno · El Mundo · Sendero 32','Sello y culminación: la marca que completa el ciclo.']
];
const FINALS={'ך':['Kaf final',500,10],'ם':['Mem final',600,12],'ן':['Nun final',700,13],'ף':['Pe final',800,16],'ץ':['Tzaddi final',900,17]};
const byChar={}; L.forEach((x,i)=>byChar[x[0]]={...{ch:x[0],name:x[1],val:x[2],meaning:x[3],corr:x[4],sym:x[5],idx:i,final:false}});
Object.entries(FINALS).forEach(([ch,f])=>{const b=L[f[2]];byChar[ch]={ch,name:f[0]+' ('+b[1]+')',val:b[2],gadol:f[1],meaning:b[3]+' · forma final',corr:b[4],sym:b[5]+' En forma final marca cierre y culminación de la palabra.',idx:f[2],final:true};});
const $=id=>document.getElementById(id);
function clean(s){return (s||'').replace(/[\u0591-\u05BD\u05BF-\u05C7]/g,'').split('').filter(c=>byChar[c]);}
function digital(n){while(n>9)n=String(n).split('').reduce((a,d)=>a+ +d,0);return n;}
function katanVal(v){return digital(v);} // 20→2, 300→3, 400→4
function transform(chars,mode){return chars.map(c=>{const i=byChar[c].idx;const j=mode==='atbash'?21-i:(i+11)%22;return L[j][0];}).join('');}
function stdValue(chars){return chars.reduce((a,c)=>a+byChar[c].val,0);}
function calc(){
  const input=$('gem-input'); if(!input)return;
  const chars=clean(input.value); const out=$('gem-out');
  if(!chars.length){out.innerHTML='<p class="gem-note">Escribe una palabra en hebreo o toca las letras del teclado. Se ignoran vocales (niqqud), espacios y puntuación, como en el cálculo tradicional sobre las consonantes.</p>';return;}
  const hechrachi=stdValue(chars);
  const gadol=chars.reduce((a,c)=>a+(byChar[c].gadol||byChar[c].val),0);
  const katan=chars.reduce((a,c)=>a+katanVal(byChar[c].val),0);
  const siduri=chars.reduce((a,c)=>a+byChar[c].idx+1,0);
  const atbash=transform(chars,'atbash'), albam=transform(chars,'albam');
  const kolel=hechrachi+1, kolelLetters=hechrachi+chars.length;
  const rows=chars.map(c=>{const x=byChar[c];return `<tr><td class="heb">${c}</td><td><strong>${x.name}</strong><br>${x.meaning}</td><td>${x.val}${x.final?`<br><small>Gadol: ${x.gadol}</small>`:''}</td><td>${x.corr}<br><small>${x.sym}</small></td></tr>`;}).join('');
  out.innerHTML=`
  <div class="gem-results">
    <div class="gem-card"><small>MISPAR HECHRACHI · ESTÁNDAR</small><strong>${hechrachi}</strong><span class="gem-word">${chars.join('')}</span><p>Valor principal: suma 1–400; las finales valen como su letra base.</p></div>
    <div class="gem-card"><small>MISPAR GADOL</small><strong>${gadol}</strong><p>Las cinco finales valen 500, 600, 700, 800 y 900.</p></div>
    <div class="gem-card"><small>MISPAR KATAN</small><strong>${katan}</strong><p>Cada letra se reduce a su dígito (20→2, 300→3) y se suma. Raíz digital secundaria: ${digital(hechrachi)}.</p></div>
    <div class="gem-card"><small>MISPAR SIDURI · ORDINAL</small><strong>${siduri}</strong><p>Posición de cada letra en el alefato (1–22).</p></div>
    <div class="gem-card"><small>ATBASH · א↔ת</small><span class="gem-word">${atbash}</span><strong>${stdValue(clean(atbash))}</strong><p>Sustitución especular del alefato.</p></div>
    <div class="gem-card"><small>ALBAM · א↔ל</small><span class="gem-word">${albam}</span><strong>${stdValue(clean(albam))}</strong><p>Primera mitad del alefato por la segunda.</p></div>
    <div class="gem-card"><small>KOLEL</small><strong>${kolel}</strong><p>Estándar +1 por la palabra completa. Variante +1 por letra: ${kolelLetters}.</p></div>
    <div class="gem-card"><small>LETRAS</small><strong>${chars.length}</strong><p>Consonantes hebreas calculadas, sin niqqud.</p></div>
  </div>
  <table class="gem-table"><thead><tr><th>Letra</th><th>Nombre y significado</th><th>Valor</th><th>Correspondencia y simbolismo</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="gem-note"><strong>Precisión:</strong> esto no es numerología clásica ni reducción pitagórica de nombres latinos. La Gematría Hebraica suma las consonantes hebreas con sus valores tradicionales; dos palabras con igual valor se estudian como resonancia simbólica, no como identidad automática. La raíz digital se muestra solo como dato secundario (Mispar Katan Mispari), nunca sustituye al total.</p>`;
}
function init(){
  const kb=$('gem-keyboard'), input=$('gem-input'); if(!kb||!input)return;
  kb.innerHTML=L.map(x=>`<button type="button" class="gem-key" data-ch="${x[0]}" title="${x[1]} · ${x[2]}">${x[0]}<small>${x[2]}</small></button>`).join('')
    +Object.entries(FINALS).map(([ch,f])=>`<button type="button" class="gem-key" data-ch="${ch}" title="${f[0]} · Gadol ${f[1]}">${ch}<small>${f[1]}</small></button>`).join('');
  kb.addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b)return;input.value+=b.dataset.ch;calc();input.focus();});
  input.addEventListener('input',calc);
  $('gem-clear').addEventListener('click',()=>{input.value='';calc();input.focus();});
  $('gem-back').addEventListener('click',()=>{input.value=input.value.slice(0,-1);calc();input.focus();});
  document.querySelectorAll('[data-gem-example]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.gemExample;calc();}));
  calc();
}
document.addEventListener('DOMContentLoaded',init);
})();

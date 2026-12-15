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

const KNOWN={
'אהבה':['Ahavá · amor','El amor como fuerza que une sin anular la diferencia.','Su valor 13 resuena con אחד, Ejad, «Uno»: en esta lectura, amar no es poseer, es reconocer la unidad que ya habita entre dos. Pregunta para hoy: ¿qué gesto sencillo devuelve unidad a un vínculo?'],
'אחד':['Ejad · uno / unidad','La unidad que no borra la multiplicidad, la contiene.','Vale 13, como אהבה, amor. La correspondencia sugiere que la unidad verdadera se practica como amor consciente, no como imposición.'],
'יהוה':['YHVH · el Tetragrámaton','El Nombre de cuatro letras: Yod-He-Vav-He, devenir y presencia.','Suma 26. Su reflexión es de ciclo y respiración: semilla (Yod), revelación (He), enlace (Vav) y nueva revelación (He). No se reduce a una cifra: se contempla como proceso vivo.'],
'אלהים':['Elohim','Nombre divino en plural de majestad, asociado a Binah y a la forma que ordena.','Vale 86. Invita a mirar dónde la vida pide estructura, límite justo y comprensión antes de actuar.'],
'קבלה':['Kabalá · recepción / tradición recibida','Recibir para transmitir: conocimiento que se encarna.','Vale 137. Su mensaje es de escucha: antes de enseñar o decidir, recibe con atención lo que la experiencia ya te está mostrando.'],
'חיים':['Jaim · vida','Vida en plural: no una sola vida, sino vidas entrelazadas.','Vale 68. Reflexión: la vida se sostiene en red; cuida hoy una conexión que te da aliento.'],
'שלום':['Shalom · paz / plenitud','Paz como integridad: nada roto, nada de más.','Vale 376 en estándar y 936 en Gadol por la Mem final. Su mensaje no es ausencia de conflicto, sino recomponer las piezas hasta que el conjunto respire.'],
'אמת':['Emet · verdad','Verdad con Aleph al inicio, Mem en el centro y Tav al final: principio, medio y fin.','Vale 441. En la tradición, Emet lleva el sello completo; su reflexión pide coherencia entre lo que piensas, dices y haces.'],
'תורה':['Torá · enseñanza / instrucción','Enseñanza que orienta el camino, no solo norma.','Vale 611. Su mensaje: busca la instrucción viva dentro de la experiencia; la letra enseña cuando se practica.'],
'משיח':['Mashiaj · ungido','El ungido, figura de redención y conciencia despierta.','Vale 358, igual que נחש, Najash, la serpiente. La correspondencia clásica invita a transmutar la energía instintiva en conciencia, no a temerla.'],
'נחש':['Najash · serpiente','Serpiente: instinto, sabiduría de la tierra y energía que muda de piel.','Vale 358, igual que משיח. Su reflexión es de transmutación: la misma fuerza que ata puede liberar cuando se eleva.'],
'חסד':['Jesed · misericordia / bondad expansiva','La cuarta Sephirah: gracia, expansión y generosidad ordenada.','Vale 72. Mensaje: expande con medida; la bondad también necesita cauce para no dispersarse.'],
'גבורה':['Guevurá · severidad / fuerza','La quinta Sephirah: límite, juicio y coraje.','Vale 216. Reflexión: decir «no» a tiempo también es una forma de cuidar la vida.'],
'תפארת':['Tiferet · belleza / armonía','El centro del Árbol: equilibrio entre misericordia y severidad.','Vale 1081 en estándar. Su mensaje es de centro: vuelve al corazón antes de responder desde un extremo.'],
'נצח':['Netzaj · victoria / eternidad','Deseo, arte, emoción y perseverancia.','Vale 148. Invita a sostener lo que amas con constancia, sin convertir el deseo en exigencia.'],
'הוד':['Hod · esplendor','Mente, lenguaje, análisis y reconocimiento.','Vale 15. Su reflexión: nombra con precisión; la palabra clara ordena la emoción.'],
'יסוד':['Yesod · fundamento','Fundamento, imagen interior y puente hacia la manifestación.','Vale 80. Mensaje: revisa la imagen que sostienes de ti; de ella nace tu forma de actuar.'],
'מלכות':['Maljut · reino','El Reino: manifestación, cuerpo y tierra.','Vale 496. Reflexión: baja la idea a un acto concreto hoy; lo espiritual también se prueba en lo cotidiano.'],
'כתר':['Keter · corona','Corona: origen, voluntad pura y silencio anterior a la forma.','Vale 620. Invita al silencio breve antes de decidir: la corona no empuja, orienta.'],
'חכמה':['Jojmá · sabiduría','Sabiduría como destello e impulso creador.','Vale 73. Mensaje: atiende la primera intuición limpia y luego dale forma con calma.'],
'בינה':['Biná · entendimiento','Entendimiento que da forma, matriz y comprensión profunda.','Vale 67. Reflexión: comprende el patrón antes de corregir el síntoma.'],
'דעת':['Daat · conocimiento','Conocimiento como unión de sabiduría y entendimiento; umbral en el Árbol.','Vale 474. Su mensaje es de integración: saber de verdad es unir lo que la mente separó.'],
'אור':['Or · luz','Luz que revela y ordena.','Vale 207. Reflexión: ¿qué rincón de tu día necesita luz, es decir, atención honesta sin juicio?'],
'לב':['Lev · corazón','Corazón como centro de comprensión, no solo de emoción.','Vale 32, como los 32 senderos de sabiduría (10 Sephiroth + 22 letras). Mensaje: escucha el centro antes que el ruido.'],
'נשמה':['Neshamá · alma / aliento','Alma-aliento: la dimensión que respira sentido.','Vale 395. Invita a respirar y recordar para qué haces lo que haces.'],
'רוח':['Rúaj · espíritu / viento','Espíritu-viento: movimiento invisible que anima.','Vale 214. Reflexión: deja que algo se mueva; no todo se resuelve apretando.'],
'נפש':['Néfesh · alma vital','Alma vital, instinto y vida corporal.','Vale 430. Mensaje: atiende el cuerpo; también él habla el lenguaje del alma.'],
'אדם':['Adam · ser humano / tierra roja','El humano como puente entre tierra y cielo.','Vale 45. Reflexión: eres polvo y aliento a la vez; honra ambas naturalezas.'],
'חוה':['Javá · Eva / vida','La que da vida, madre de lo viviente en el relato.','Vale 19. Su mensaje es de origen y cuidado: protege lo que está naciendo.'],
'ישראל':['Israel','Nombre de lucha y transformación con lo divino.','Vale 541. Reflexión: la identidad se forja atravesando la noche, no evitándola.'],
'ירושלים':['Yerushalaim · Jerusalén','Ciudad de paz en la memoria simbólica.','Vale 596 en estándar. Mensaje: construye tu centro interior como lugar de encuentro, no de asedio.'],
'ברכה':['Berajá · bendición','Bendición: palabra que abre y multiplica el bien.','Vale 227. Invita a bendecir con palabras concretas a alguien hoy.'],
'תפלה':['Tefilá · oración','Oración como examen y alineación interior.','Vale 515. Reflexión: orar también es escucharse con verdad.'],
'צדיק':['Tzadik · justo','El justo que sostiene el fundamento con su conducta.','Vale 204 en estándar. Mensaje: la justicia empieza en lo pequeño y verificable.'],
'סוד':['Sod · secreto','Secreto: nivel profundo de lectura.','Vale 70, como Ayin, el ojo. Invita a mirar de nuevo: lo oculto a veces solo espera atención.'],
'פרדס':['Pardés · huerto / paraíso de lectura','Los cuatro niveles de interpretación: Peshat, Remez, Derash y Sod.','Vale 344. Reflexión: toda palabra tiene superficie y raíz; no te quedes solo con la primera.']
};
const RESONANCE={13:'אהבה amor · אחד unidad',26:'יהוה el Nombre de cuatro letras',32:'לב corazón · 32 senderos de sabiduría',45:'אדם ser humano',68:'חיים vida',70:'סוד secreto · ע Ayin, el ojo',72:'חסד misericordia',86:'אלהים Elohim',137:'קבלה Kabalá, recepción',148:'נצח Netzaj, victoria',207:'אור luz',358:'משיח ungido · נחש serpiente',376:'שלום paz/plenitud',441:'אמת verdad',611:'תורה enseñanza'};
function reflectionHTML(chars,total,gadol,kolel){
  const word=chars.join('');
  const known=KNOWN[word];
  const first=byChar[chars[0]], last=byChar[chars[chars.length-1]];
  const letters=chars.map(c=>byChar[c]);
  const mothers=letters.filter(x=>x.corr.startsWith('Madre'));
  const doubles=letters.filter(x=>x.corr.startsWith('Doble'));
  const simples=letters.filter(x=>x.corr.startsWith('Simple'));
  const pathList=letters.map(x=>{const m=x.corr.match(/Sendero (\d+)/);return m?x.ch+' sendero '+m[1]:null;}).filter(Boolean).join(' · ');
  const resonance=RESONANCE[total];
  let title, message, reflection;
  if(known){title=known[0];message=known[1];reflection=known[2];}
  else{
    title='Mensaje de «'+word+'»';
    message='La palabra se abre con '+first.name+' ('+first.meaning.toLowerCase()+') y se sella con '+last.name+' ('+last.meaning.toLowerCase()+'). Su recorrido interior pasa por '+letters.map(x=>x.name).join(' → ')+'.';
    reflection='Suma '+total+' en Mispar Hechrachi'+(gadol!==total?' y '+gadol+' en Mispar Gadol':'')+'. Léela como un camino: '+first.sym+' En el centro del recorrido, '+letters[Math.floor(letters.length/2)].name+' aporta: '+letters[Math.floor(letters.length/2)].sym+' Y al cerrar, '+last.sym+' Pregunta de reflexión: ¿qué parte de este recorrido estás viviendo hoy, la apertura, el centro o el sello?';
  }
  const comp=[];
  if(mothers.length)comp.push(mothers.length+' letras madres ('+mothers.map(x=>x.ch+' '+x.name).join(', ')+'): raíz elemental del mensaje');
  if(doubles.length)comp.push(doubles.length+' letras dobles ('+doubles.map(x=>x.ch+' '+x.name).join(', ')+'): polaridades y planetas en juego');
  if(simples.length)comp.push(simples.length+' letras simples ('+simples.map(x=>x.ch+' '+x.name).join(', ')+'): signos y cualidades concretas');
  return `<article class="gem-reflection" aria-label="Correspondencias, mensaje y reflexión de la palabra">
    <p class="gem-reflection-kicker">✦ CORRESPONDENCIAS · MENSAJE Y REFLEXIÓN</p>
    <h3><span class="heb">${word}</span> = ${total} <small>${title}</small></h3>
    <p><strong>Mensaje:</strong> ${message}</p>
    <p><strong>Reflexión especial:</strong> ${reflection}</p>
    <p><strong>Correspondencias de la suma:</strong> total estándar ${total}${gadol!==total?`, Gadol ${gadol}`:''}, Kolel ${kolel} (la palabra como unidad viva), raíz digital secundaria ${digital(total)}.${resonance?` Resonancia conocida del valor ${total}: <strong>${resonance}</strong>. Igual valor no significa identidad automática: es una invitación a contemplar el puente simbólico.`:' No hay una resonancia clásica registrada para este total en la tabla breve de SOPH IA; el mensaje nace, entonces, de sus letras y de su recorrido.'}</p>
    <p><strong>Composición:</strong> ${comp.join('; ')}.</p>
    ${pathList?`<p><strong>Senderos que toca:</strong> ${pathList}.</p>`:''}
    <p class="gem-note">Cada palabra guarda un mensaje según sus letras y su suma; recíbelo como materia de estudio y reflexión, no como sentencia cerrada sobre tu vida.</p>
  </article>`;
}


// --- Latino -> hebreo + 72 Nombres (Shem HaMephorash) ---
const SHEM=[['והו','Vehuiah'],['ילי','Yeliel'],['סיט','Sitael'],['עלמ','Elemiah'],['מהש','Mahasiah'],['ללה','Lelahel'],['אכא','Achaiah'],['כהת','Cahetel'],['הזי','Haziel'],['אלד','Aladiah'],['לאו','Lauviah'],['ההע','Hahaiah'],['יזל','Yezalel'],['מבה','Mebahel'],['הרי','Hariel'],['הקמ','Hakamiah'],['לאו','Lauviah'],['כלי','Caliel'],['לוו','Leuviah'],['פהל','Pahaliah'],['נלכ','Nelchael'],['ייי','Yeiayel'],['מלה','Melahel'],['חהו','Chahuiah'],['נתה','Nithhaiah'],['האא','Haaiah'],['ירת','Yerathel'],['שאה','Seheiah'],['ריי','Reiyel'],['אומ','Omael'],['לכב','Lecabel'],['ושר','Vasariah'],['יחו','Yehuiah'],['להח','Lehahiah'],['כוק','Chavakiah'],['מנד','Menadel'],['אני','Aniel'],['חעמ','Chaamiah'],['רהע','Rehael'],['ייז','Yeiazel'],['ההה','Hahahel'],['מיכ','Mikael'],['וול','Veuliah'],['ילה','Yelahiah'],['סאל','Sealiah'],['ערי','Ariel'],['עשל','Asaliah'],['מיה','Mihael'],['והו','Vehuel'],['דני','Daniel'],['החש','Hahasiah'],['עממ','Imamiah'],['ננא','Nanael'],['נית','Nithael'],['מבה','Mebahiah'],['פוי','Poyel'],['נממ','Nemamiah'],['ייל','Yeialel'],['הרח','Harahel'],['מצר','Mitzrael'],['ומב','Umabel'],['יהה','Iahhel'],['ענו','Anauel'],['מחי','Mehiel'],['דמב','Damabiah'],['מנק','Manakel'],['איע','Eyael'],['חבו','Chabuiah'],['ראה','Rochel'],['יבמ','Yabamiah'],['היי','Haiaiel'],['מומ','Mumiah']];
// corrección raíz 20 (פההל -> פהל, trilítera)

function transliterate(raw){
  let s=(raw||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ñ/g,'\u00f1');
  const words=s.split(/[^a-z\u00f1]+/).filter(Boolean); const outWords=[]; const trace=[];
  for(const w0 of words){
    let w=w0, out='', i=0;
    const push=(lat,heb,rule)=>{out+=heb;trace.push(lat+' → '+heb+' ('+rule+')');};
    while(i<w.length){
      const two=w.slice(i,i+2), c=w[i], next=w[i+1]||'';
      if(two==='sh'){push('sh','ש','sh = Shin');i+=2;continue;}
      if(two==='ch'){push('ch','צ','ch castellana se aproxima con Tzaddi; el hebreo no tiene ese fonema exacto');i+=2;continue;}
      if(two==='tz'||two==='ts'){push(two,'צ','tz/ts = Tzaddi');i+=2;continue;}
      if(two==='qu'){push('qu','כ','qu = Kaf');i+=2;continue;}
      if(two==='gu'&&'ei'.includes(w[i+2]||'')){push('gu','ג','gu ante e/i = Gimel, u muda');i+=2;continue;}
      if(two==='ll'){push('ll','י','ll = Yod');i+=2;continue;}
      if(two==='rr'){push('rr','ר','rr = Resh');i+=2;continue;}
      if(c==='h'){trace.push('h → (omitida, muda en castellano)');i++;continue;}
      if('aeiou'.includes(c)){
        if(c==='a') push('a', i===w.length-1?'ה':'א', i===w.length-1?'a final = He':'a = Aleph (mater lectionis)');
        else if(c==='e'){ if(i===w.length-1)push('e','ה','e final = He'); else trace.push('e → (vocal breve interna, sin letra)'); }
        else if(c==='i') push('i','י','i = Yod');
        else push(c,'ו',c+' = Vav (mater lectionis)');
        i++;continue;
      }
      const map={b:'ב',v:'ב',d:'ד',f:'פ',g:'ג',j:'ח',k:'כ',l:'ל',m:'מ',n:'נ',p:'פ',r:'ר',s:'ס',t:'ת',y:'י',z:'ז','\u00f1':'ני'};
      if(c==='c'){push('c','ei'.includes(next)?'ס':'כ','ei'.includes(next)?'c ante e/i = Samekh':'c ante a/o/u = Kaf');i++;continue;}
      if(c==='q'){push('q','ק','q = Qof');i++;continue;}
      if(c==='x'){push('x','כס','x = Kaf+Samekh (ks)');i++;continue;}
      if(c==='w'){push('w','ו','w = Vav');i++;continue;}
      if(map[c]){push(c,map[c],c+' = '+byChar[map[c][0]].name);i++;continue;}
      i++;
    }
    // formas finales
    const fin={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
    if(out && fin[out[out.length-1]]){trace.push(out[out.length-1]+' → '+fin[out[out.length-1]]+' (forma final al cerrar palabra)');out=out.slice(0,-1)+fin[out[out.length-1]];}
    if(out)outWords.push(out);
  }
  return {hebrew:outWords.join(' '), trace};
}
function shemHTML(chars,total){
  const word=chars.join(''); const plain=word.replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ');
  const exact=SHEM.map((s,i)=>[s,i+1]).filter(([s])=>plain.includes(s[0]));
  const byValue=SHEM.map((s,i)=>[s,i+1]).filter(([s])=>stdValue(clean(s[0]))===total);
  const idx=((total-1)%72)+1; const assoc=SHEM[idx-1];
  const fmt=([s,n])=>`<strong>${n}. <span class="heb">${s[0]}</span> ${s[1]}</strong> (raíz = ${stdValue(clean(s[0]))})`;
  return `<article class="gem-reflection" aria-label="Conexión con los 72 Nombres Divinos">
   <p class="gem-reflection-kicker">✦ LOS 72 NOMBRES DIVINOS · SHEM HAMEPHORASH</p>
   <h3>Cómo se conecta «<span class="heb">${word}</span>»</h3>
   <p>Los 72 Nombres son 72 raíces trilíteras que la tradición lee entretejiendo Éxodo 14:19-21: el versículo 19 en orden, el 20 invertido y el 21 en orden; cada columna de tres letras forma un Nombre. Al añadirles la terminación divina <strong>-iah</strong> (יה) o <strong>-el</strong> (אל) se forman los nombres de los 72 ángeles en las listas clásicas (las grafías varían según el autor).</p>
   ${exact.length?`<p><strong>Raíz contenida en tu palabra:</strong> ${exact.map(fmt).join(' · ')}. Es una conexión directa de letras: esa raíz trilítera vive dentro de tu nombre.</p>`:`<p><strong>Raíz contenida:</strong> ninguna raíz trilítera de los 72 aparece completa dentro de esta palabra; la conexión siguiente es por valor, no por letras contenidas.</p>`}
   ${byValue.length?`<p><strong>Resonancia por valor exacto:</strong> tu total ${total} coincide con el valor de la raíz de ${byValue.map(fmt).join(' · ')}.</p>`:''}
   <p><strong>Nombre asociado por el ciclo de 72:</strong> ${fmt([assoc,idx])}. Se obtiene llevando tu total ${total} al ciclo de 72 (${total} → posición ${idx}). Es una correspondencia de estudio propuesta por SOPH IA para meditar tu nombre junto a ese Nombre; no es una asignación tradicional cerrada ni significa que ese sea «tu ángel» por obligación.</p>
   <p class="gem-note">Lee el Nombre asociado por sus tres letras: ${assoc[0].split('').map(c=>byChar[c].name+' ('+byChar[c].meaning.toLowerCase()+')').join(' · ')}. Ahí está el puente: las mismas letras que forman tu nombre participan del tejido de los 72.</p>
  </article>`;
}

function calc(){
  const input=$('gem-input'); if(!input)return;
  const out=$('gem-out');
  let chars=clean(input.value); let latinHTML='';
  if(!chars.length && /[A-Za-z\u00c0-\u00ff]/.test(input.value)){
    const tr=transliterate(input.value); chars=clean(tr.hebrew);
    if(chars.length) latinHTML=`<article class="gem-reflection"><p class="gem-reflection-kicker">✦ DEL CASTELLANO AL HEBREO</p><h3>${input.value.trim().replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))} → <span class="heb">${tr.hebrew}</span></h3><p>Transliteración fonética consonántica (no traducción): se escriben las consonantes y las vocales largas como <em>matres lectionis</em> —a=א, i=י, o/u=ו, vocal final=ה—; la e breve interna y la h muda no llevan letra. Es una escritura posible del nombre en hebreo, no la única: otra ortografía daría otro valor, y eso se declara en vez de ocultarse.</p><p><strong>Reglas aplicadas:</strong> ${tr.trace.join(' · ')}</p></article>`;
  }
  if(!chars.length){out.innerHTML='<p class="gem-note">Escribe tu nombre en castellano —por ejemplo, Amor— o una palabra en hebreo; también puedes tocar las letras del teclado.</p>';return;}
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
  ${latinHTML}${reflectionHTML(chars,hechrachi,gadol,kolel)}${shemHTML(chars,hechrachi)}
  <table class="gem-table"><thead><tr><th>Letra</th><th>Nombre y significado</th><th>Valor</th><th>Correspondencia y simbolismo</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="gem-note"><strong>Precisión:</strong> esto no es numerología clásica ni reducción pitagórica de nombres escritos en castellano. La Gematría Hebraica suma las consonantes hebreas con sus valores tradicionales; dos palabras con igual valor se estudian como resonancia simbólica, no como identidad automática. La raíz digital se muestra solo como dato secundario (Mispar Katan Mispari), nunca sustituye al total.</p>`;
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

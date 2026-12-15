// ===== SOPH IA v53 · Mensaje especial del Tarot =====
// El mensaje que atrapa: voz íntima, en segunda persona, de aprendiz eterno.
// No predice un destino cerrado: nombra lo que la carta viene a mostrarte hoy
// y te deja una pregunta viva para llevarla contigo.
(function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// gancho: la frase que detiene la mirada · mensaje: lo que la carta te dice a ti
// pregunta: lo que te llevas puesto al cerrar la app
const VOCES={
0:{gancho:'No necesitas tener el mapa para dar el primer paso.',
   mensaje:'Hoy la vida te pide un poco de esa locura sana que tenías antes de aprender a tener miedo. No es imprudencia: es recordar que ningún camino verdadero empezó con garantías. Respira, suelta la necesidad de controlarlo todo y da ese paso pequeño que llevas días posponiendo. El abismo no siempre es caída; a veces es el único lugar donde aparecen las alas.',
   pregunta:'¿Qué harías hoy si no tuvieras que demostrarle nada a nadie?'},
1:{gancho:'Ya tienes las herramientas. Lo que falta es tu palabra.',
   mensaje:'Mira tu mesa: todo lo que necesitas ya está frente a ti, y aun así esperas una señal más. El Mago no te promete magia prestada; te recuerda que tu atención es el instrumento. Di en voz alta lo que quieres, ordénalo en una sola frase y mueve una pieza hoy, aunque sea mínima. La manifestación empieza cuando dejas de pedir permiso.',
   pregunta:'Si hoy solo pudieras mover una pieza, ¿cuál sería?'},
2:{gancho:'Lo que buscas ya te lo dijo el silencio.',
   mensaje:'No todo se resuelve hablando, explicando o buscando otra opinión. Hoy tu respuesta está en lo que ya sabes y no te has atrevido a escuchar. Baja el ruido, guarda un secreto contigo mismo y observa qué se mueve por dentro cuando nadie mira. La Sacerdotisa no grita: susurra, y solo escucha quien se queda quieto.',
   pregunta:'¿Qué verdad conoces desde hace tiempo y sigues fingiendo no saber?'},
3:{gancho:'No fuerces la flor: aliméntala.',
   mensaje:'Hay algo en tu vida que no necesita más presión, necesita cuidado. Tu cuerpo, tu casa, tu proyecto, tu vínculo: lo que riegas crece, lo que aprietas se marchita. Hoy date permiso de recibir, de comer bien, de descansar sin culpa y de crear por puro gusto. La abundancia también es una forma de ternura contigo.',
   pregunta:'¿Qué parte de ti lleva tiempo esperando que la cuides en vez de exigirle?'},
4:{gancho:'El orden también es una forma de amor propio.',
   mensaje:'Hoy no necesitas más inspiración: necesitas estructura. Pon un límite claro, ordena un espacio, cumple una hora que te prometiste. El Emperador no viene a endurecerte, viene a recordarte que tu vida merece cimientos y que decir «esto sí, esto no» es gobernarte con dignidad. La libertad sin forma se dispersa; con forma, se vuelve obra.',
   pregunta:'¿Qué límite, si lo pusieras hoy, te devolvería la paz?'},
5:{gancho:'Aprende de quien ya caminó, pero no entregues tu camino.',
   mensaje:'Hoy puede aparecer una enseñanza, un maestro o una tradición que te ordene por dentro. Recíbela con respeto, como aprendiz eterno, pero sin arrodillar tu criterio: la verdadera iniciación no te quita preguntas, te enseña a hacerlas mejor. Honra lo que te formó y, al mismo tiempo, atrévete a pensar con tu propia luz.',
   pregunta:'¿Qué enseñanza heredada sigues obedeciendo sin haberla elegido tú?'},
6:{gancho:'Elegir también es una forma de amar.',
   mensaje:'Tu corazón ya sabe hacia dónde inclinarse; lo que duele no es la duda, es el costo de decidir. Los Enamorados te recuerdan que no elegir también es una elección, y suele ser la más cara. Mira qué valor quieres honrar —verdad, lealtad, libertad— y elige desde ahí, no desde el miedo a perder. El amor maduro no huye del compromiso consigo mismo.',
   pregunta:'Si nadie se enojara ni se decepcionara, ¿qué elegirías?'},
7:{gancho:'Toma las riendas: nadie va a conducir tu vida por ti.',
   mensaje:'Hay fuerzas tirando de ti en direcciones opuestas —deseo y miedo, prisa y cansancio— y hoy toca conducirlas en vez de ser arrastrado. No necesitas pelear con cada emoción: necesitas dirección. Elige un destino claro para esta semana y avanza aunque el camino tiemble. La victoria del Carro no es velocidad, es dominio sereno.',
   pregunta:'¿Hacia dónde vas, en una sola frase, y qué te está desviando?'},
8:{gancho:'Tu fuerza no está en apretar: está en no soltar tu ternura.',
   mensaje:'Hoy no ganes a gritos. La verdadera fuerza es mirar a tu bestia interior —tu enojo, tu hambre, tu miedo— y acariciarla hasta que se acueste a tu lado. Paciencia contigo, firmeza sin violencia. Quien se domina con amor no necesita dominar a nadie más. Respira antes de responder: ahí, en ese segundo, vive tu poder.',
   pregunta:'¿Qué parte de ti necesita hoy mano suave en vez de castigo?'},
9:{gancho:'Retírate un poco: tu lámpara también necesita aceite.',
   mensaje:'No es soledad, es mantenimiento del alma. Hoy baja el volumen del mundo y escúchate sin audiencia: camina solo, escribe sin publicar, piensa sin concluir. El Ermitaño sabe que quien nunca se retira termina viviendo con la luz de otros. Vuelve a ti, aunque sea media hora; ahí sigue encendida tu respuesta.',
   pregunta:'¿Cuándo fue la última vez que estuviste contigo sin distraerte?'},
10:{gancho:'La rueda gira: ni lo bueno ni lo malo se quedan para siempre.',
   mensaje:'Si hoy estás arriba, disfruta sin aferrarte; si estás abajo, respira sin condenarte. La Rueda te recuerda que tu historia no es una foto, es un giro. Lo que hoy parece destino mañana será anécdota, y lo que hoy siembras en silencio puede ser la subida que aún no ves. No te definas por tu momento: defínete por tu centro mientras todo gira.',
   pregunta:'¿Qué estás tratando como permanente que en realidad ya está cambiando?'},
11:{gancho:'La verdad, aunque incomode, te va a liberar.',
   mensaje:'Hoy toca poner las cosas en la balanza sin maquillaje: qué diste, qué recibiste, qué prometiste, qué debes. La Justicia no viene a castigarte; viene a devolverte el equilibrio que se pierde cuando te mientes un poco cada día. Di la verdad en un asunto concreto, repara lo reparable y suelta lo que no te corresponde cargar.',
   pregunta:'¿Qué verdad pequeña, dicha hoy, te quitaría un peso enorme?'},
12:{gancho:'A veces avanzar es quedarte quieto y mirar al revés.',
   mensaje:'Si todo se siente detenido, quizá no es un castigo: es una pausa con propósito. El Colgado te invita a soltar la prisa de «resolver» y mirar tu situación desde el ángulo que nunca pruebas. Ríndete un rato, no ante la vida, sino ante tu necesidad de controlarla. Lo que hoy parece sacrificio puede ser el precio exacto de tu nueva mirada.',
   pregunta:'¿Y si esto que llamas estancamiento fuera, en realidad, una gestación?'},
13:{gancho:'Suelta lo que ya murió, aunque le tengas cariño.',
   mensaje:'Hay una etapa, un hábito o una versión de ti que ya cumplió, y seguir cargándola te está costando la vida nueva. La Muerte no viene por ti: viene por lo que ya no eres. Agradece lo vivido, cierra la puerta con respeto y deja espacio. Nadie renace con las manos llenas de lo anterior.',
   pregunta:'¿Qué tendrías que soltar para que algo nuevo pudiera entrar?'},
14:{gancho:'Ni todo fuego ni toda agua: tu alquimia es el punto medio.',
   mensaje:'Hoy tu medicina es la mezcla paciente: un poco de acción y un poco de descanso, un poco de decir y un poco de callar. La Templanza te recuerda que sanar no es un golpe de suerte, es verter tu vida de una copa a otra sin derramarla. Baja la intensidad, sube la constancia. Lo que se cocina lento, nutre de verdad.',
   pregunta:'¿Dónde estás en extremo y qué pequeño ajuste te devolvería al centro?'},
15:{gancho:'Mira tu cadena: casi siempre tiene la llave puesta.',
   mensaje:'Hoy conviene nombrar sin vergüenza eso que te ata: un vicio, una deuda, una relación, una pantalla, una culpa vieja. El Diablo no te encadena desde fuera; te muestra el trato que hiciste contigo cuando tenías miedo. Y todo trato se puede renegociar. No te juzgues: obsérvate, ríete un poco de tu sombra y da un paso concreto hacia tu libertad.',
   pregunta:'¿Qué placer o miedo te está cobrando más de lo que te da?'},
16:{gancho:'Si se cayó, era porque no podía sostenerse.',
   mensaje:'Sé que duele ver caer lo que construiste con tanto esfuerzo, pero la Torre no destruye por crueldad: revela. Lo que se derrumba hoy era una estructura que ya no protegía tu verdad, solo tu costumbre. No corras a reconstruir lo mismo con los mismos escombros. Respira entre el polvo, mira qué quedó en pie —eso eres tú— y construye desde ahí, más honesto.',
   pregunta:'¿Qué verdad te está mostrando esta caída que no querías ver?'},
17:{gancho:'Todavía hay una luz con tu nombre.',
   mensaje:'Después de la tormenta, la Estrella no promete que todo será fácil: promete que vale la pena seguir. Hoy bebe agua, mira el cielo, deja que algo sencillo te devuelva la fe en ti. Tu esperanza no es ingenuidad; es una práctica. Riega tu sueño en silencio, como quien sabe que las semillas no hacen ruido al crecer.',
   pregunta:'¿Qué sueño tuyo sigue vivo, aunque lo hayas dejado de regar?'},
18:{gancho:'No todo lo que temes en la oscuridad es real.',
   mensaje:'Hoy tu mente puede inventar monstruos con sombras conocidas. La Luna te pide no decidir desde el miedo ni creerle todo a tu imaginación a las tres de la mañana. Escribe lo que temes, míralo a la luz del día y separa hecho de fantasía. Tu intuición es una aliada, pero necesita que la distingas de tu ansiedad.',
   pregunta:'¿Esto que te preocupa es un hecho, o una historia que te contaste?'},
19:{gancho:'Hoy se vale brillar sin pedir disculpas.',
   mensaje:'Hay días para esconderse y días para salir al sol. El Sol te recuerda tu versión más simple y verdadera: la que ríe, crea, abraza y no se avergüenza de estar viva. Comparte tu alegría sin miedo a incomodar, termina algo y celébralo, deja que te vean. Tu luz no le quita nada a nadie; al contrario, calienta.',
   pregunta:'¿Qué alegría tuya has estado escondiendo por pudor o por costumbre?'},
20:{gancho:'Algo en ti ya despertó: escucha la llamada.',
   mensaje:'Hay una voz interior que lleva tiempo tocando la puerta: un cambio de vida, una reconciliación, una vocación, un perdón. El Juicio no es condena, es despertar. Hoy responde con un acto concreto, aunque tiemble la mano. No tienes que tener todo resuelto para levantarte de tu propia tumba de costumbres: basta con decir «aquí estoy».',
   pregunta:'¿Qué llamada llevas posponiendo porque sabes que te cambiaría la vida?'},
21:{gancho:'Cierra el círculo: también mereces llegar.',
   mensaje:'Hoy reconoce lo caminado. El Mundo te recuerda que no todo es empezar de nuevo: también hay que completar, integrar y celebrar lo que ya eres. Mira tu historia entera —luces y sombras— y deja de tratarte como borrador. Eres obra en curso, sí, pero también eres obra. Danza un poco con tu propio centro: llegaste más lejos de lo que crees.',
   pregunta:'¿Qué logro tuyo nunca te has permitido celebrar en serio?'}
};

const ELEMENTO={
 'Fuego':'el fuego manda en esta lectura: hay deseo, impulso y ganas de moverte; cuida no quemar lo que amas por ir demasiado rápido',
 'Agua':'el agua manda en esta lectura: manda el corazón, la intuición y lo que no se dice; escucha antes de decidir',
 'Aire':'el aire manda en esta lectura: mandan la mente, la palabra y las ideas; cuida que pensar no sustituya a vivir',
 'Tierra':'la tierra manda en esta lectura: manda lo concreto, el cuerpo y lo que se construye paso a paso; aterriza tu intención en un acto'
};
function dominante(cartas){
  const cuenta={};
  cartas.forEach(c=>{if(c.elemento)cuenta[c.elemento]=(cuenta[c.elemento]||0)+1;});
  let mejor=null,n=0;
  Object.keys(cuenta).forEach(k=>{if(cuenta[k]>n){n=cuenta[k];mejor=k;}});
  return mejor;
}
function bloque(kicker,titulo,parrafos,pregunta){
  /* v54: estilos en línea a propósito — el mensaje se ve aunque el
     navegador sirva un style.css viejo desde la caché de la app. */
  const caja='display:block;visibility:visible;opacity:1;grid-column:1/-1;order:-1;position:relative;overflow:hidden;text-align:center;padding:clamp(24px,4vw,42px);border:1px solid rgba(212,175,55,.65);border-radius:10px;background:linear-gradient(160deg,rgba(38,22,72,.95),rgba(12,14,26,.97));box-shadow:0 0 34px rgba(124,58,237,.25)';
  const kick='margin:0 0 10px;color:#d4af37;font-size:11px;letter-spacing:2.6px;text-transform:uppercase;text-align:center';
  const tit='margin:0 auto 16px;max-width:760px;color:#f0d99a;font:500 clamp(24px,3.4vw,38px)/1.25 Cinzel,serif;text-align:center';
  const par='max-width:780px;margin:0 auto 14px;color:#ddd6ea;font-size:15.5px;line-height:1.85;text-align:center';
  const pre='max-width:780px;margin:20px auto 14px;padding:16px 20px;border:1px solid rgba(212,175,55,.45);border-radius:18px;background:rgba(212,175,55,.08);color:#f5e3ae;font:italic 500 clamp(16px,2.2vw,20px)/1.5 Georgia,serif;text-align:center';
  const fir='max-width:780px;margin:18px auto 0;color:#a99bc4;font-size:13px;font-style:italic;text-align:center';
  return `<article class="mensaje-especial" style="${caja}">
    <p class="mensaje-kicker" style="${kick}">✦ ${esc(kicker)} ✦</p>
    <h3 style="${tit}">${esc(titulo)}</h3>
    ${parrafos.map(p=>`<p style="${par}">${p}</p>`).join('')}
    ${pregunta?`<p class="mensaje-pregunta" style="${pre}">${esc(pregunta)}</p>`:''}
    <p class="mensaje-firma" style="${fir}">— Tu aprendiz eterno, que también sigue aprendiendo a leerse.</p>
  </article>`;
}
function voz(c){return VOCES[c.numero]||{gancho:'',mensaje:'',pregunta:''};}

function mensajeDia(c){
  const v=voz(c);
  return bloque('Mensaje especial para ti hoy',v.gancho,[
    esc(v.mensaje),
    `Hoy te acompaña <strong>${esc(c.nombre)}</strong>. No la leas como una sentencia: léela como un espejo amable. Si al caer la noche recuerdas una sola frase de esta carta, que sea la que te devuelva a ti.`
  ],v.pregunta);
}
function mensajeTres(m){
  const [raiz,presente,consejo]=m;
  const el=dominante(m);
  return bloque('Mensaje especial de tu tirada','Tres cartas, una sola historia: la tuya.',[
    `Escucha el hilo, porque no salieron por azar en tu lectura: vienes de <strong>${esc(raiz.nombre)}</strong>, que todavía susurra en tu raíz; estás parado en <strong>${esc(presente.nombre)}</strong>, y ahí es donde la vida te está hablando hoy; y el consejo que te tiende la mano es <strong>${esc(consejo.nombre)}</strong>.`,
    esc(voz(presente).mensaje),
    `Y el paso concreto te lo marca el consejo: ${esc(voz(consejo).gancho.charAt(0).toLowerCase()+voz(consejo).gancho.slice(1))} ${el?('Además, '+esc(ELEMENTO[el])+'.'):''}`
  ],voz(consejo).pregunta);
}
function mensajeCeltica(m){
  const presente=m[0],cruce=m[1],raiz=m[2],corona=m[4],tu=m[6],resultado=m[9];
  const el=dominante(m);
  return bloque('Mensaje especial de tu Cruz Celta','Diez cartas abiertas… y una verdad en el centro.',[
    `Respira antes de leerlo todo: tu situación hoy tiene el rostro de <strong>${esc(presente.nombre)}</strong>, y lo que se le cruza —eso que incomoda y a la vez te forma— es <strong>${esc(cruce.nombre)}</strong>. Debajo, en la raíz que casi nadie ve, trabaja <strong>${esc(raiz.nombre)}</strong>; y arriba, como corona de lo que en el fondo buscas, brilla <strong>${esc(corona.nombre)}</strong>.`,
    esc(voz(presente).mensaje),
    `Tu actitud en medio de todo esto la marca <strong>${esc(tu.nombre)}</strong>: ${esc(voz(tu).gancho.charAt(0).toLowerCase()+voz(tu).gancho.slice(1))} Y el desenlace hacia el que camina la lectura es <strong>${esc(resultado.nombre)}</strong> — no como destino sellado, sino como dirección si sigues por este sendero. ${el?('En conjunto, '+esc(ELEMENTO[el])+'.'):''}`
  ],voz(resultado).pregunta);
}
window.MENSAJE_TAROT={dia:mensajeDia,tres:mensajeTres,celtica:mensajeCeltica,voces:VOCES};
})();

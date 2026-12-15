import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const container = document.getElementById('scene');
const loading = document.getElementById('loading');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x080d17, 0.012);

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 0.4, 15.8);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.enablePan = false;
controls.minDistance = 9;
controls.maxDistance = 23;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.28;

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const keyLight = new THREE.PointLight(0xffffff, 10, 30);
keyLight.position.set(0, 4, 7);
scene.add(keyLight);

const tree = new THREE.Group();
scene.add(tree);

const nodes = [
  {id:1,name:'Kether',title:'La Corona',subtitle:'La unidad primordial',pos:[0,5.05,0],symbol:'✧',desc:'La cúspide del Árbol: principio de unidad, origen y potencial indiferenciado. En esta representación ocupa el punto más elevado del eje.'},
  {id:2,name:'Chokmah',title:'La Sabiduría',subtitle:'Impulso y expansión',pos:[-2.05,3.55,0],symbol:'☼',desc:'La fuerza dinámica y expansiva. Se asocia simbólicamente con el impulso creador, la energía primordial y el movimiento.'},
  {id:3,name:'Binah',title:'El Entendimiento',subtitle:'Forma y límite',pos:[2.05,3.55,0],symbol:'☾',desc:'La potencia de comprensión y estructuración. Representa el principio que recibe, delimita y da forma a lo que emerge.'},
  {id:4,name:'Chesed',title:'La Misericordia',subtitle:'Amplitud y benevolencia',pos:[-3.05,1.55,0],symbol:'♃',desc:'La expansión ordenada, la generosidad y la construcción. Es una imagen de amplitud que permite crecer y sostener.'},
  {id:5,name:'Geburah',title:'La Severidad',subtitle:'Disciplina y discernimiento',pos:[3.05,1.55,0],symbol:'♂',desc:'La fuerza que discrimina, corrige y establece límites. Su función simbólica es dar rigor y dirección a la expansión.'},
  {id:6,name:'Tiphareth',title:'La Belleza',subtitle:'Centro y armonía',pos:[0,0.05,0],symbol:'☉',desc:'El centro de equilibrio del esquema. Armoniza fuerzas opuestas y expresa la integración, la claridad y la belleza del conjunto.'},
  {id:7,name:'Netzach',title:'La Victoria',subtitle:'Deseo y persistencia',pos:[-2.05,-1.65,0],symbol:'♀',desc:'La energía del deseo, la sensibilidad y la persistencia. En el mapa representa la fuerza que impulsa a experimentar y perseverar.'},
  {id:8,name:'Hod',title:'El Esplendor',subtitle:'Lenguaje y pensamiento',pos:[2.05,-1.65,0],symbol:'☿',desc:'La inteligencia analítica, el lenguaje y la organización de las ideas. Da estructura conceptual a la experiencia.'},
  {id:9,name:'Yesod',title:'El Fundamento',subtitle:'Vínculo y mediación',pos:[0,-3.35,0],symbol:'☽',desc:'El fundamento mediador: imágenes, patrones y vínculos que articulan los niveles superiores con la manifestación.'},
  {id:10,name:'Malkuth',title:'El Reino',subtitle:'Presencia y manifestación',pos:[0,-5.05,0],symbol:'♁',desc:'El plano de la manifestación concreta. El punto donde el mapa simbólico toca la experiencia, el cuerpo y el mundo.'}
];
const edges = [[1,2],[1,3],[2,3],[2,4],[2,6],[3,5],[3,6],[4,5],[4,6],[4,7],[5,6],[5,8],[6,7],[6,8],[6,9],[7,8],[7,9],[8,9],[9,10],[7,10],[8,10],[6,10]];


// Cromática original Golden Dawn · Escala de la Reina (Briah)
const QUEEN = [
  {hex:0xffffff, css:'#ffffff', label:'Blanco brillante', emissive:0xbfc7d4, halo:0xffffff, ring:0xffffff},
  {hex:0xb8bec6, css:'#b8bec6', label:'Gris', emissive:0x4a525c, halo:0xc3ccd6, ring:0xd6dde6},
  {hex:0x14141c, css:'#14141c', label:'Negro', emissive:0x23232f, halo:0x8f9bb8, ring:0xd6dde6},
  {hex:0x0057ff, css:'#0057ff', label:'Azul', emissive:0x123a8f, halo:0x5b8cff, ring:0x8fb2ff},
  {hex:0xff1111, css:'#ff1111', label:'Rojo', emissive:0x7a0f0f, halo:0xff5a4e, ring:0xff8a7a},
  {hex:0xf2c230, css:'#f2c230', label:'Amarillo dorado', emissive:0x8c6508, halo:0xffd968, ring:0xffe08a},
  {hex:0x00c853, css:'#00c853', label:'Verde', emissive:0x0d5c2e, halo:0x3fd67f, ring:0x7fe6a8},
  {hex:0xff7a00, css:'#ff7a00', label:'Naranja', emissive:0x8a4205, halo:0xffa04e, ring:0xffc07a},
  {hex:0x8b2bff, css:'#8b2bff', label:'Violeta', emissive:0x421a8a, halo:0xa878ff, ring:0xc4a3ff},
  {hex:0x8a7a2e, css:'conic-gradient(#c9b458 0 25%,#6b7c2a 25% 50%,#8a4a2b 50% 75%,#14141c 75% 100%)', label:'Citrino, oliva, rojizo y negro (cuartos)', emissive:0x3d3410, halo:0xc9b458, ring:0xd9c98a, quarters:[0xc9b458,0x6b7c2a,0x8a4a2b,0x14141c]}
];
function sephSphere(radius, idx, emissiveIntensity=1.15){
  const q = QUEEN[idx];
  if(q.quarters){
    const group = new THREE.Group();
    q.quarters.forEach((c,i)=>{
      const geo = new THREE.SphereGeometry(radius, 20, 28, i*Math.PI/2, Math.PI/2);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color:c, emissive:c, emissiveIntensity:emissiveIntensity*.75, metalness:0, roughness:.55}));
      group.add(m);
    });
    return group;
  }
  const ei = idx===2 ? 0.06 : emissiveIntensity*.72;
  return new THREE.Mesh(new THREE.SphereGeometry(radius,32,32),
    new THREE.MeshStandardMaterial({color:q.hex, emissive:q.hex, emissiveIntensity:ei, metalness:0, roughness:.55}));
}
function setEmissive(obj, v){ obj.traverse(o=>{ if(o.material && 'emissiveIntensity' in o.material) o.material.emissiveIntensity=v; }); }

const nodeMeshes = [];
const gold = new THREE.Color(0xc6a96b);
const blue = new THREE.Color(0x8ba9c7);
const sphereGeo = new THREE.SphereGeometry(0.22, 32, 32);
const glowGeo = new THREE.SphereGeometry(0.42, 24, 24);

function makeGlow(color, opacity) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent:true, opacity, blending:THREE.AdditiveBlending, depthWrite:false });
  return new THREE.Mesh(glowGeo, mat);
}
nodes.forEach((n, i) => {
  const p = new THREE.Vector3(...n.pos);
  const q = QUEEN[i];
  const mesh = sephSphere(i===5 ? .34 : .29, i);
  mesh.position.copy(p);
  mesh.userData.node = n;
  mesh.traverse(o=>{ o.userData.node = n; });
  tree.add(mesh);
  const halo = makeGlow(q.halo, i===5 ? .10 : .08);
  halo.position.copy(p);
  halo.userData.baseScale = i===5 ? 1.2 : 1;
  halo.userData.baseOpacity = i===5 ? .10 : .08;
  tree.add(halo);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(i===5?.46:.40, i===2?.022:.012, 8, 64), new THREE.MeshBasicMaterial({color:q.ring,transparent:true,opacity:.72}));
  ring.position.copy(p);
  ring.rotation.x = Math.PI/2;
  tree.add(ring);
  nodeMeshes.push({mesh,halo,ring,node:n});
});

// Fine connector lines, gently luminous.
edges.forEach(([a,b]) => {
  const A = new THREE.Vector3(...nodes[a-1].pos);
  const B = new THREE.Vector3(...nodes[b-1].pos);
  const curve = new THREE.QuadraticBezierCurve3(A, new THREE.Vector3((A.x+B.x)/2, (A.y+B.y)/2, .13), B);
  const pts = curve.getPoints(32);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const ca = new THREE.Color(QUEEN[a-1].halo), cb = new THREE.Color(QUEEN[b-1].halo);
  const cols = new Float32Array(pts.length*3);
  pts.forEach((_,i)=>{ const c = ca.clone().lerp(cb, i/(pts.length-1)); cols.set([c.r,c.g,c.b], i*3); });
  geo.setAttribute('color', new THREE.BufferAttribute(cols,3));
  tree.add(new THREE.Line(geo, new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.55})));
});

// A subtle vertical axis and outer geometry.
const axisMat = new THREE.LineDashedMaterial({color:0xb39b6a,transparent:true,opacity:.24,dashSize:.12,gapSize:.16});
const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,-5.8,-.2),new THREE.Vector3(0,5.8,-.2)]),axisMat);
axis.computeLineDistances(); tree.add(axis);
const frameMat = new THREE.LineBasicMaterial({color:0x9a8b6d,transparent:true,opacity:.16});
const framePts = [new THREE.Vector3(0,5.65,-.15),new THREE.Vector3(-3.65,1.6,-.15),new THREE.Vector3(0,-5.65,-.15),new THREE.Vector3(3.65,1.6,-.15),new THREE.Vector3(0,5.65,-.15)];
tree.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(framePts),frameMat));

// Star field.
const starCount = 850;
const starPositions = new Float32Array(starCount*3);
for(let i=0;i<starCount;i++){
  starPositions[i*3]=(Math.random()-.5)*28;
  starPositions[i*3+1]=(Math.random()-.5)*24;
  starPositions[i*3+2]=(Math.random()-.5)*15-4;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position',new THREE.BufferAttribute(starPositions,3));
const stars = new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xb7c2d2,size:.022,transparent:true,opacity:.72,sizeAttenuation:true}));
scene.add(stars);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let selected = null;
const defaultCamera = camera.position.clone();

function selectNode(item) {
  selected = item;
  nodeMeshes.forEach(({mesh,halo,ring,node}) => {
    const active = node.id === item.id;
    mesh.scale.setScalar(active ? 1.38 : 1);
    setEmissive(mesh, active ? 2.0 : 1.15);
    halo.material.opacity = active ? .38 : halo.userData.baseOpacity;
    ring.material.opacity = active ? 1 : .72;
    ring.scale.setScalar(active ? 1.3 : 1);
  });
  document.getElementById('node-number').textContent = String(item.id).padStart(2,'0');
  document.getElementById('detail-symbol').textContent = item.symbol;
  document.getElementById('detail-kicker').textContent = `SEPHIRAH ${String(item.id).padStart(2,'0')}`;
  document.getElementById('detail-title').textContent = item.name;
  document.getElementById('detail-subtitle').textContent = item.title + ' · ' + item.subtitle;
  document.getElementById('detail-description').textContent = item.desc;
  document.getElementById('detail-position').textContent = `EJE ${item.pos[1] > 0 ? '+' : ''}${item.pos[1].toFixed(2)}`;
  const q = QUEEN[item.id-1];
  const sym = document.getElementById('detail-symbol');
  sym.style.color = item.id===3 ? '#d6dde6' : (q.quarters ? '#c9b458' : q.css);
  sym.style.textShadow = `0 0 26px ${q.quarters ? '#c9b458' : q.css}`;
  document.getElementById('detail-kicker').style.color = item.id===3 ? '#aeb8ca' : (q.quarters ? '#c9b458' : q.css);
}
function resetSelection(){
  selected=null;
  nodeMeshes.forEach(({mesh,halo,ring,node})=>{mesh.scale.setScalar(1);setEmissive(mesh,1.15);halo.material.opacity=halo.userData.baseOpacity;ring.material.opacity=.72;ring.scale.setScalar(1);});
  document.getElementById('node-number').textContent='00';
  document.getElementById('detail-symbol').textContent='✧';
  document.getElementById('detail-kicker').textContent='UMBRAL DEL MAPA';
  document.getElementById('detail-title').innerHTML='Elige una<br>emanación';
  document.getElementById('detail-subtitle').textContent='Las diez esferas aguardan.';
  document.getElementById('detail-description').textContent='Selecciona cualquiera de los nodos luminosos para abrir su ficha simbólica. Puedes girar el mapa y acercarte para recorrer sus conexiones.';
  document.getElementById('detail-position').textContent='—';
  document.getElementById('detail-symbol').style.color='';document.getElementById('detail-symbol').style.textShadow='';
  document.getElementById('detail-kicker').style.color='';
}
renderer.domElement.addEventListener('pointerup', (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  raycaster.params.Points={threshold:.5}; const hits=raycaster.intersectObjects(nodeMeshes.flatMap(o=>[o.mesh,o.halo]), true);
  if(hits.length){const m=hits[0].object; const n=m.userData.node||nodeMeshes.find(o=>o.halo===m)?.node; if(n){selectNode(n); document.querySelector('.details').scrollIntoView({behavior:'smooth',block:'start'});}}
});
document.getElementById('reset-view').addEventListener('click',()=>{
  controls.reset(); camera.position.copy(defaultCamera); controls.target.set(0,0,0); resetSelection();
});
function resize(){
  const w=container.clientWidth,h=container.clientHeight;
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);
}
window.addEventListener('resize',resize);resize();

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const t=clock.getElapsedTime();
  nodeMeshes.forEach(({halo,ring,node})=>{
    const pulse=1+Math.sin(t*1.25+node.id*.7)*.045;
    halo.scale.setScalar(pulse*(node.id===6?1.2:1));
    ring.rotation.z=t*.08*(node.id%2?1:-1);
  });
  stars.rotation.y=t*.002;
  controls.update();
  renderer.render(scene,camera);
}
animate();
window.setTimeout(()=>loading.classList.add('hidden'),650);

// ===== Atlas Cósmico v3: Sephiroth, Qliphot, 22 senderos, letras madres =====
const sephData = {
1:{hebrew:'כתר',meaning:'Corona',astro:'Primum Mobile · Neptuno',color:'Blanco brillante',archangel:'Metatron',order:'Chayoth ha-Qadesh (Santas Criaturas Vivientes)',experience:'Unión con Dios',virtue:'Culminación / unidad',vice:'— (más allá de la dualidad)',qliphot:'Thaumiel',qdesc:'«Los Gemelos de Dios»: la unidad escindida en dos cabezas que se disputan el trono; dualidad en el origen.'},
2:{hebrew:'חכמה',meaning:'Sabiduría',astro:'Zodíaco · Urano',color:'Gris',archangel:'Raziel',order:'Auphanim (Ruedas)',experience:'Visión de Dios cara a cara',virtue:'Devoción',vice:'—',qliphot:'Ghogiel',qdesc:'«Los que impiden»: la fuerza creadora bloqueada, energía sin dirección que obstruye la emanación.'},
3:{hebrew:'בינה',meaning:'Entendimiento',astro:'Saturno ♄',color:'Negro',archangel:'Tzaphkiel',order:'Aralim (Tronos)',experience:'Visión de la tristeza',virtue:'Silencio',vice:'Avaricia',qliphot:'Satariel',qdesc:'«Los Ocultadores»: el entendimiento que vela y esconde la luz tras la forma muerta.'},
4:{hebrew:'חסד',meaning:'Misericordia',astro:'Júpiter ♃',color:'Azul',archangel:'Tzadkiel',order:'Chasmalim (Brillantes)',experience:'Visión del amor',virtue:'Obediencia / misericordia',vice:'Tiranía, fanatismo',qliphot:'Gha’agsheblah',qdesc:'«Los que golpean»: la misericordia degradada en dominio y destrucción disfrazada de orden.'},
5:{hebrew:'גבורה',meaning:'Severidad / Fuerza',astro:'Marte ♂',color:'Rojo',archangel:'Khamael',order:'Seraphim (Serpientes de Fuego)',experience:'Visión del poder',virtue:'Energía, coraje',vice:'Crueldad',qliphot:'Golachab',qdesc:'«Los Incendiarios»: la severidad convertida en fuego que arrasa sin discernimiento.'},
6:{hebrew:'תפארת',meaning:'Belleza',astro:'Sol ☉',color:'Dorado / amarillo rosa',archangel:'Raphael',order:'Malachim (Reyes)',experience:'Visión de la armonía de las cosas',virtue:'Devoción a la Gran Obra',vice:'Orgullo',qliphot:'Tagirion',qdesc:'«Los Disputadores»: el centro solar caído en disputa y falso mesianismo.'},
7:{hebrew:'נצח',meaning:'Victoria',astro:'Venus ♀',color:'Verde',archangel:'Haniel',order:'Elohim (Dioses)',experience:'Visión de la belleza triunfante',virtue:'Altruismo',vice:'Lujuria, impureza',qliphot:'Harab Serapel',qdesc:'«Cuervos de la muerte»: el deseo y el arte degradados en dispersión y decadencia.'},
8:{hebrew:'הוד',meaning:'Esplendor',astro:'Mercurio ☿',color:'Naranja',archangel:'Michael',order:'Beni Elohim (Hijos de los Dioses)',experience:'Visión del esplendor',virtue:'Veracidad',vice:'Falsedad',qliphot:'Samael',qdesc:'«El Veneno de Dios»: la mente y la magia vueltas engaño, acusación y falsa luz.'},
9:{hebrew:'יסוד',meaning:'Fundamento',astro:'Luna ☽',color:'Violeta / índigo',archangel:'Gabriel',order:'Kerubim (Querubines)',experience:'Visión de la maquinaria del universo',virtue:'Independencia',vice:'Pereza',qliphot:'Gamaliel',qdesc:'«Los Obscenos»: el fundamento astral corrompido, sueños e imágenes sin purificar.'},
10:{hebrew:'מלכות',meaning:'Reino',astro:'Tierra · cuatro elementos',color:'Citrino, oliva, rojizo y negro',archangel:'Sandalphon',order:'Ashim (Almas de Fuego)',experience:'Visión del Reino manifestado',virtue:'Discernimiento',vice:'Inercia',qliphot:'Lilith',qdesc:'«La Reina de la Noche»: la materia sin luz, el reino separado de su fuente.'}
};
const paths = [
{n:11,letter:'א',name:'Aleph',value:1,arcana:'0 · El Loco',astro:'Aire',from:1,to:2,mother:'Letra madre · Aire'},
{n:12,letter:'ב',name:'Beth',value:2,arcana:'I · El Mago',astro:'Mercurio ☿',from:1,to:3},
{n:13,letter:'ג',name:'Gimel',value:3,arcana:'II · La Sacerdotisa',astro:'Luna ☽',from:1,to:6},
{n:14,letter:'ד',name:'Daleth',value:4,arcana:'III · La Emperatriz',astro:'Venus ♀',from:2,to:3},
{n:15,letter:'ה',name:'He',value:5,arcana:'IV · El Emperador',astro:'Aries ♈',from:2,to:6,note:'En Thoth, He = La Estrella.'},
{n:16,letter:'ו',name:'Vau',value:6,arcana:'V · El Hierofante',astro:'Tauro ♉',from:2,to:4},
{n:17,letter:'ז',name:'Zayin',value:7,arcana:'VI · Los Enamorados',astro:'Géminis ♊',from:3,to:6},
{n:18,letter:'ח',name:'Cheth',value:8,arcana:'VII · El Carro',astro:'Cáncer ♋',from:3,to:5},
{n:19,letter:'ט',name:'Teth',value:9,arcana:'VIII · La Fuerza',astro:'Leo ♌',from:4,to:5},
{n:20,letter:'י',name:'Yod',value:10,arcana:'IX · El Ermitaño',astro:'Virgo ♍',from:4,to:6},
{n:21,letter:'כ',name:'Kaph',value:20,arcana:'X · La Rueda de la Fortuna',astro:'Júpiter ♃',from:4,to:7},
{n:22,letter:'ל',name:'Lamed',value:30,arcana:'XI · La Justicia',astro:'Libra ♎',from:5,to:6},
{n:23,letter:'מ',name:'Mem',value:40,arcana:'XII · El Colgado',astro:'Agua',from:5,to:8,mother:'Letra madre · Agua'},
{n:24,letter:'נ',name:'Nun',value:50,arcana:'XIII · La Muerte',astro:'Escorpio ♏',from:6,to:7},
{n:25,letter:'ס',name:'Samekh',value:60,arcana:'XIV · La Templanza / El Arte',astro:'Sagitario ♐',from:6,to:9},
{n:26,letter:'ע',name:'Ayin',value:70,arcana:'XV · El Diablo',astro:'Capricornio ♑',from:6,to:8},
{n:27,letter:'פ',name:'Pe',value:80,arcana:'XVI · La Torre',astro:'Marte ♂',from:7,to:8},
{n:28,letter:'צ',name:'Tzaddi',value:90,arcana:'XVII · La Estrella',astro:'Acuario ♒',from:7,to:9,note:'En Thoth, Tzaddi = El Emperador.'},
{n:29,letter:'ק',name:'Qoph',value:100,arcana:'XVIII · La Luna',astro:'Piscis ♓',from:7,to:10},
{n:30,letter:'ר',name:'Resh',value:200,arcana:'XIX · El Sol',astro:'Sol ☉',from:8,to:9},
{n:31,letter:'ש',name:'Shin',value:300,arcana:'XX · El Juicio / El Aeón',astro:'Fuego',from:8,to:10,mother:'Letra madre · Fuego'},
{n:32,letter:'ת',name:'Tau',value:400,arcana:'XXI · El Mundo / El Universo',astro:'Saturno ♄ · Tierra',from:9,to:10}
];
const nodeName = id => nodes[id-1].name;
function renderExtra(item){
  const d = sephData[item.id]; const box = document.getElementById('detail-extra'); if(!box||!d) return;
  const myPaths = paths.filter(p=>p.from===item.id||p.to===item.id)
    .map(p=>`<button class="path-chip" data-path="${p.n}" style="margin:3px;padding:7px 10px;background:transparent;border:1px solid rgba(198,169,107,.4);color:#e5d3a3;border-radius:20px;cursor:pointer">${p.n} · ${p.letter} ${p.name} · ${p.arcana}</button>`).join('');
  box.innerHTML = `<dl>
    <dt>Hebreo</dt><dd>${d.hebrew} · ${d.meaning}</dd>
    <dt>Astro</dt><dd>${d.astro}</dd><dt>Color</dt><dd><span class="swatch" style="background:${QUEEN[item.id-1].css}"></span>${QUEEN[item.id-1].label} · Escala de la Reina</dd>
    <dt>Arcángel</dt><dd>${d.archangel}</dd><dt>Orden</dt><dd>${d.order}</dd>
    <dt>Experiencia</dt><dd>${d.experience}</dd>
    <dt>Virtud</dt><dd>${d.virtue}</dd><dt>Vicio</dt><dd>${d.vice}</dd></dl>
    <h3>Qliphot · ${d.qliphot}</h3><div class="qliphot">${d.qdesc}</div>
    <h3>Senderos que la conectan</h3><div>${myPaths}</div>
    <p style="color:#777f8c;font-size:10px">Atribución Golden Dawn estándar. En Thoth se intercambian He/Tzaddi: He = La Estrella, Tzaddi = El Emperador.</p>`;
  box.querySelectorAll('[data-path]').forEach(b=>b.addEventListener('click',()=>showPath(+b.dataset.path,true)));
}
const _selectNode = selectNode;
selectNode = function(item){ _selectNode(item); renderExtra(item); };
// rebind pointer handler uses selectNode by name lookup at call time in module scope? function declaration is mutable binding, ok.

function showPath(n, scroll){
  const p = paths.find(x=>x.n===n); if(!p) return;
  document.querySelectorAll('.path-card').forEach(c=>c.classList.toggle('active',+c.dataset.path===n));
  const el = document.getElementById('path-detail');
  el.innerHTML = `<h3>Sendero ${p.n} · ${p.letter} ${p.name} (${p.value})</h3>
    <strong>Arcano Mayor:</strong> ${p.arcana}<br>
    <strong>Correspondencia:</strong> ${p.astro}${p.mother?` · <strong>${p.mother}</strong>`:''}<br>
    <strong>Une:</strong> ${nodeName(p.from)} ↔ ${nodeName(p.to)}${p.note?`<br><em>${p.note}</em>`:''}`;
  if(scroll) el.scrollIntoView({behavior:'smooth',block:'center'});
}
const grid = document.getElementById('path-grid');
if(grid){
  grid.innerHTML = paths.map(p=>`<button class="path-card" data-path="${p.n}"><span class="hebrew">${p.letter}</span><strong>${p.n} · ${p.name} · ${p.value}</strong><small>${p.arcana}<br>${p.astro}<br>${nodeName(p.from)} ↔ ${nodeName(p.to)}</small></button>`).join('');
  grid.querySelectorAll('[data-path]').forEach(b=>b.addEventListener('click',()=>showPath(+b.dataset.path,false)));
}
document.querySelectorAll('.mother-card').forEach(b=>b.addEventListener('click',()=>showPath(+b.dataset.path,true)));

// ===== Atlas v4: contenido educativo Kabbalah Soph IA =====
const TAROT_IMG={"0": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-0_d8d3178b.png", "1": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-1_4dfdf96a.png", "2": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-2_d2bc03bd.png", "3": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-3_9e03ca25.png", "4": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-4_26483338.png", "5": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-5_09d31b0c.png", "6": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-6_403b0ce0.png", "7": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-7_9a62393f.png", "8": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-8_1515f5a2.png", "9": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-9_4e98ba59.png", "10": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-10_7a39f66a.png", "11": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-11_6c90fff0.png", "12": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-12_3e2ac7be.png", "13": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-13_e3f003ec.png", "14": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-14_aea54e71.png", "15": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-15_3dc11075.png", "16": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-16_b7f57c07.png", "17": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-17_04c2bec4.png", "18": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-18_7bbd59ac.png", "19": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-19_d25e950f.png", "20": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-20_aa847b7e.png", "21": "https://d2xsxph8kpxj0f.cloudfront.net/310519663427730772/KCTXMFnqrRofRi2y9Q8Edp/arcano-21_8a5259e0.png"};
const EDU = window.EDU || {sephirot:[],qliphoth:[],arcanos:[],adam:[]};
const esc = s => String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function eduCards(gridId, items, label, onPick){
  const g=document.getElementById(gridId); if(!g) return;
  g.innerHTML=items.map((it,i)=>`<button class="edu-card" data-i="${i}">${label(it)}</button>`).join('');
  g.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>{
    g.querySelectorAll('.edu-card').forEach(c=>c.classList.toggle('active',c===b));
    onPick(items[+b.dataset.i]);
  }));
}
function showEdu(id, html){ const el=document.getElementById(id); if(el){el.innerHTML=html; el.scrollIntoView({behavior:'smooth',block:'start'});} }
eduCards('seph-grid', EDU.sephirot,
  s=>`<span class="edu-num">${s.number}</span> <span class="swatch" style="background:${QUEEN[s.number-1].css}"></span><strong>${esc(s.name)}</strong><small>${esc(s.hebrew)} · ${esc(s.translation)}<br>${esc(s.planetSymbol)} ${esc(s.planet)} · ${esc(s.color)}</small>`,
  s=>showEdu('seph-detail',`<h3><span class="swatch swatch-lg" style="background:${QUEEN[s.number-1].css}"></span>${s.number}. ${esc(s.name)} <span class="hebrew-inline">${esc(s.hebrew)}</span></h3>
    <p class="edu-sub">${esc(s.translation)} · ${esc(s.planetSymbol)} ${esc(s.planet)} · Color: ${QUEEN[s.number-1].label} (Escala de la Reina) · Arcángel: ${esc(s.archangel)}</p>
    <p><strong>Palabras clave:</strong> ${esc((s.keywords||[]).join(' · '))}</p>
    <h4>Significado espiritual</h4><p>${esc(s.spiritualMeaning)}</p>
    <h4>Significado psicológico</h4><p>${esc(s.psychologicalMeaning)}</p>
    <h4>Correspondencia corporal</h4><p>${esc(s.bodyCorrespondence)}</p>
    <h4>Aspecto del alma</h4><p>${esc(s.soulAspect)}</p>
    <h4>Virtud y vicio</h4><p>${esc(s.virtue)} · ${esc(s.vice)}</p>
    <h4>Desequilibrio</h4><p>${esc(s.imbalance)}</p>
    <h4>Meditación</h4><p>${esc(s.meditation)}</p>
    <h4>Práctica</h4><p>${esc(s.practice)}</p>`));
eduCards('qli-grid', EDU.qliphoth,
  q=>`<strong>${esc(q.name)}</strong><small>${esc(q.hebrew)} · ${esc(q.translation)}<br>Sombra de ${esc(q.sephirah)}</small>`,
  q=>showEdu('qli-detail',`<h3>${esc(q.name)} <span class="hebrew-inline">${esc(q.hebrew)}</span></h3>
    <p class="edu-sub">${esc(q.translation)} · Qliphah de ${esc(q.sephirah)}</p>
    <p>${esc(q.description)}</p>
    <h4>Aspecto psicológico</h4><p>${esc(q.psychologicalAspect)}</p>
    <h4>Transformación</h4><p>${esc(q.transformation)}</p>`));
eduCards('adam-grid', EDU.adam,
  z=>`<strong>${esc(z.name)}</strong><small>${esc(z.organ)}<br>${esc(z.zodiacSymbol)} ${esc(z.zodiacSign)} · ${esc(z.planetSymbol)} ${esc(z.planet)} · ${esc(z.sephirah)}</small>`,
  z=>showEdu('adam-detail',`<h3>${esc(z.name)}</h3>
    <p class="edu-sub">${esc(z.organ)} · ${esc(z.zodiacSymbol)} ${esc(z.zodiacSign)} · ${esc(z.planetSymbol)} ${esc(z.planet)} · Sephirah: ${esc(z.sephirah)}</p>
    <h4>Significado psicológico</h4><p>${esc(z.psychologicalMeaning)}</p>
    <h4>Significado espiritual</h4><p>${esc(z.spiritualMeaning)}</p>
    <h4>Práctica energética</h4><p>${esc(z.energeticPractice)}</p>
    <h4>Meditación</h4><p>${esc(z.meditation)}</p>`));
(function(){
  const g=document.getElementById('tarot-grid'); if(!g) return;
  g.innerHTML=EDU.arcanos.map((c,i)=>`<button class="tarot-card" data-i="${i}" aria-label="${esc(c.nombre)}">
    <img loading="lazy" src="${TAROT_IMG[c.numero]}" alt="Arcano ${esc(c.nombre)} del Tarot Abrakadab">
    <strong>${c.numero} · ${esc(c.nombre)}</strong><small>${esc(c.letraHebraica)} ${esc(c.correspondenciaHebraica)} · ${esc(c.senderoÁrbol)}</small></button>`).join('');
  g.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>{
    const c=EDU.arcanos[+b.dataset.i];
    showEdu('tarot-detail',`<div class="tarot-detail-flex">
      <img src="${TAROT_IMG[c.numero]}" alt="Arcano ${esc(c.nombre)}">
      <div><h3>${c.numero} · ${esc(c.nombre)} <span class="hebrew-inline">${esc(c.letraHebraica)}</span></h3>
      <p class="edu-sub">${esc(c.senderoÁrbol)} · Letra: ${esc(c.correspondenciaHebraica)} · Astro: ${esc(c.correspondenciaAstrológica)} · Planeta: ${esc(c.planeta)} · Elemento: ${esc(c.elemento)}</p>
      <p><strong>Relación con las Sephiroth:</strong> ${esc(c.relaciónSephirot)} · <strong>Anatomía:</strong> ${esc(c.anatomía)}</p>
      <h4>Significado simbólico</h4><p>${esc(c.significadoSimbólico)}</p>
      <h4>Interpretación espiritual</h4><p>${esc(c.interpretaciónEspiritual)}</p>
      <h4>Interpretación psicológica</h4><p>${esc(c.interpretaciónPsicológica)}</p></div></div>`);
  }));
})();


// ===== Tiradas Tarot Abrakadab 232 (v5) =====
(function(){
  const out=document.getElementById('tirada-out'); if(!out||!EDU.arcanos.length) return;
  function tcard(c,pos){
    return `<article class="tirada-card"><div class="tirada-pos">${pos}</div>
    <img src="${TAROT_IMG[c.numero]}" alt="Arcano ${esc(c.nombre)} del Tarot Abrakadab">
    <h3>${c.numero} · ${esc(c.nombre)} <span class="hebrew-inline">${esc(c.letraHebraica)}</span></h3>
    <p class="edu-sub">${esc(c.correspondenciaHebraica)} · ${esc(c.correspondenciaAstrológica)} · ${esc(c.senderoÁrbol)}</p>
    <p><strong>Simbólico:</strong> ${esc(c.significadoSimbólico)}</p>
    <p><strong>Espiritual:</strong> ${esc(c.interpretaciónEspiritual)}</p>
    <p><strong>Psicológico:</strong> ${esc(c.interpretaciónPsicológica)}</p>
    <p><strong>Anatomía oculta:</strong> ${esc(c.anatomía)}</p></article>`;
  }
  function dia(){
    const hoy=new Date(); const semilla=hoy.getFullYear()*10000+(hoy.getMonth()+1)*100+hoy.getDate();
    const c=EDU.arcanos[semilla%EDU.arcanos.length];
    out.innerHTML=tcard(c,'Carta del día · '+hoy.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}));
  }
  function tres(){
    const m=[...EDU.arcanos].sort(()=>Math.random()-.5).slice(0,3);
    const pos=['Raíz — de dónde viene','Presente — dónde estás','Consejo — hacia dónde mirar'];
    out.innerHTML=m.map((c,i)=>tcard(c,pos[i])).join('');
  }
  document.getElementById('btn-dia').addEventListener('click',dia);
  document.getElementById('btn-tres').addEventListener('click',tres);
  dia();
})();

// ===== Adam Kadmon 3D · Homo Signorum =====
(function(){
  const el=document.getElementById('adam-scene'); if(!el) return;
  const scene2=new THREE.Scene(); scene2.fog=new THREE.FogExp2(0x080d17,.028);
  const cam2=new THREE.PerspectiveCamera(40,1,.1,100); cam2.position.set(0,.2,11.5);
  const ren2=new THREE.WebGLRenderer({antialias:true,alpha:true});
  ren2.setPixelRatio(Math.min(window.devicePixelRatio,2)); ren2.setClearColor(0x000000,0);
  el.appendChild(ren2.domElement);
  const ctl2=new OrbitControls(cam2,ren2.domElement);
  ctl2.enableDamping=true; ctl2.dampingFactor=.06; ctl2.enablePan=false;
  ctl2.minDistance=6; ctl2.maxDistance=17; ctl2.autoRotate=true; ctl2.autoRotateSpeed=.7;
  ctl2.target.set(0,.1,0);
  scene2.add(new THREE.HemisphereLight(0xdfe8ff,0x2a1e14,.85));
  const pl=new THREE.PointLight(0xffe6c4,16,32); pl.position.set(3.5,4.5,7); scene2.add(pl);
  const pl2=new THREE.PointLight(0x9db8ff,9,28); pl2.position.set(-6,1,4); scene2.add(pl2);
  const rim=new THREE.PointLight(0xd9b45c,7,26); rim.position.set(0,2,-7); scene2.add(rim);
  const adam=new THREE.Group(); scene2.add(adam);
  // Figura humana realista y vestida: proporciones anatómicas con primitivas
  // refinadas (elipsoides, cápsulas y cilindros ahusados), túnica oscura con
  // ribetes dorados. Sin desnudo: la túnica cubre torso, cadera y piernas.
  const skinMat=new THREE.MeshPhysicalMaterial({color:0xe8c39a,roughness:.42,metalness:0,clearcoat:.25,clearcoatRoughness:.6,sheen:.6,sheenColor:new THREE.Color(0xffe2b0),emissive:0x6b4218,emissiveIntensity:.55,transparent:true,opacity:.96});
  const robeMat=new THREE.MeshPhysicalMaterial({color:0x232a5e,roughness:.62,metalness:.06,sheen:1,sheenRoughness:.45,sheenColor:new THREE.Color(0xb49ae0),emissive:0x1a1450,emissiveIntensity:.85,transparent:true,opacity:.94,side:THREE.DoubleSide});
  const robeMat2=new THREE.MeshPhysicalMaterial({color:0x35407e,roughness:.6,metalness:.06,sheen:1,sheenRoughness:.42,sheenColor:new THREE.Color(0xd8c2ff),emissive:0x241a66,emissiveIntensity:.8,transparent:true,opacity:.94,side:THREE.DoubleSide});
  const goldMat=new THREE.MeshPhysicalMaterial({color:0xd9b45c,roughness:.3,metalness:.88,emissive:0x5a3d08,emissiveIntensity:.45});
  const hairMat=new THREE.MeshPhysicalMaterial({color:0x2b1d16,roughness:.72,metalness:0,sheen:.7,sheenColor:new THREE.Color(0x7a5638)});
  const darkMat=new THREE.MeshStandardMaterial({color:0x241611,roughness:.5});
  function mesh(geo,mat,x,y,z,o={}){
    const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z);
    if(o.rz)m.rotation.z=o.rz; if(o.rx)m.rotation.x=o.rx; if(o.ry)m.rotation.y=o.ry;
    if(o.s)m.scale.set(...o.s); adam.add(m); return m;
  }
  const ell=(mat,x,y,z,sx,sy,sz,o={})=>mesh(new THREE.SphereGeometry(1,36,28),mat,x,y,z,{...o,s:[sx,sy,sz]});
  // Miembro ahusado entre dos puntos, con articulaciones redondeadas
  function limb(a,b,r1,r2,mat){
    const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);
    const d=B.clone().sub(A),len=d.length();
    const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,28,1),mat);
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
    adam.add(m);
    ell(mat,...a,r1,r1,r1); ell(mat,...b,r2,r2,r2);
    return m;
  }
  // Cabeza: cráneo, mandíbula, rasgos serenos y cabello largo
  ell(skinMat,0,3.12,0,.50,.62,.54);
  ell(skinMat,0,2.78,.10,.38,.34,.40);
  ell(skinMat,0,3.02,.52,.09,.16,.12);                 // nariz
  ell(skinMat,-.50,3.08,0,.09,.15,.07); ell(skinMat,.50,3.08,0,.09,.15,.07); // orejas
  [-1,1].forEach(sd=>{
    ell(darkMat,sd*.19,3.20,.50,.055,.035,.03);       // ojos
    mesh(new THREE.CapsuleGeometry(.022,.16,4,10),hairMat,sd*.20,3.34,.50,{rz:Math.PI/2+sd*.14}); // cejas
    ell(skinMat,sd*.30,2.96,.42,.13,.10,.08);         // pómulos
  });
  ell(new THREE.MeshPhysicalMaterial({color:0x9c5f52,roughness:.6}),0,2.76,.46,.13,.045,.05); // labios
  ell(hairMat,0,3.30,-.14,.56,.60,.56);               // cabellera
  ell(skinMat,0,3.10,.10,.48,.58,.48);                // rostro sobre el cabello
  ell(skinMat,0,3.02,.52,.09,.16,.12);
  [-1,1].forEach(sd=>{
    ell(darkMat,sd*.19,3.20,.55,.055,.035,.03);
    mesh(new THREE.CapsuleGeometry(.022,.16,4,10),hairMat,sd*.20,3.34,.55,{rz:Math.PI/2+sd*.14});
    limb([sd*.50,3.30,-.10],[sd*.58,2.30,-.18],.17,.12,hairMat); // mechones laterales
  });
  ell(new THREE.MeshPhysicalMaterial({color:0x9c5f52,roughness:.6}),0,2.76,.51,.13,.045,.05);
  mesh(new THREE.TorusGeometry(.72,.028,10,90),goldMat,0,3.18,-.30); // halo dorado
  // Cuello y trapecios
  limb([0,2.72,0],[0,2.38,0],.24,.28,skinMat);
  ell(skinMat,0,2.42,-.02,.62,.26,.38);
  // Túnica: perfil torneado (lathe) de hombros a tobillos, aplanado en z
  const profile=[[.30,2.52],[.72,2.34],[.94,2.08],[.90,1.55],[.76,.95],[.68,.48],[.78,-.10],[.86,-.90],[.94,-1.90],[1.02,-2.80],[1.06,-3.08]]
    .map(q=>new THREE.Vector2(q[0],q[1]));
  const robe=mesh(new THREE.LatheGeometry(profile,56),robeMat,0,0,0); robe.scale.set(1,1,.66);
  // Manto sobre los hombros y panel frontal
  ell(robeMat2,0,2.18,-.14,1.02,.42,.62);
  ell(robeMat2,0,.55,.34,.52,1.55,.30);
  // Ribetes dorados: cuello en V, franja central, cinturón y dobladillo
  limb([-.34,2.50,.40],[0,1.78,.56],.045,.045,goldMat);
  limb([ .34,2.50,.40],[0,1.78,.56],.045,.045,goldMat);
  limb([0,1.78,.62],[0,-2.95,.74],.035,.035,goldMat);
  const belt=mesh(new THREE.TorusGeometry(.70,.075,14,72),goldMat,0,.48,0,{rx:Math.PI/2}); belt.scale.set(1,.68,1);
  ell(goldMat,0,.48,.52,.17,.17,.09);
  const hem=mesh(new THREE.TorusGeometry(1.05,.045,12,80),goldMat,0,-3.06,0,{rx:Math.PI/2}); hem.scale.set(1,.66,1);
  const collar=mesh(new THREE.TorusGeometry(.36,.05,12,56),goldMat,0,2.50,.02,{rx:Math.PI/2.35}); collar.scale.set(1,.8,1);
  // Pliegues suaves de la falda de la túnica
  for(let i=-3;i<=3;i++){
    if(!i) continue;
    limb([i*.20,.30,.52-Math.abs(i)*.05],[i*.28,-2.95,.60-Math.abs(i)*.07],.028,.04,robeMat2);
  }
  // Brazos con mangas, puños dorados y manos con dedos
  [-1,1].forEach(sd=>{
    const sh=[sd*.88,2.08,0], el2=[sd*1.34,1.02,.06], wr=[sd*1.52,-.18,.16];
    limb(sh,el2,.35,.27,robeMat);                    // manga superior
    limb(el2,wr,.26,.20,robeMat2);                   // antebrazo con manga
    const cuff=mesh(new THREE.TorusGeometry(.23,.05,12,40),goldMat,...wr,{rz:sd*.18}); cuff.rotation.x=.35;
    ell(skinMat,sd*1.56,-.42,.20,.15,.24,.09,{rz:sd*.15}); // palma
    for(let f=0;f<4;f++){
      const fx=sd*1.56+(f-1.5)*.075;
      limb([fx,-.60,.22],[fx+(f-1.5)*.02,-.60-.30+Math.abs(f-1.5)*.05,.24],.034,.027,skinMat);
    }
    limb([sd*1.44,-.48,.24],[sd*1.34,-.72,.28],.04,.032,skinMat); // pulgar
  });
  // Piernas bajo la túnica (solo asoman tobillos), pies con sandalias doradas
  [-1,1].forEach(sd=>{
    limb([sd*.42,-2.55,.05],[sd*.46,-3.22,.10],.20,.15,skinMat);
    ell(skinMat,sd*.47,-3.38,.30,.17,.10,.34);       // pie
    for(let tI=0;tI<4;tI++) ell(skinMat,sd*.47+(tI-1.5)*.08,-3.42,.62,.045,.04,.07); // dedos
    ell(new THREE.MeshPhysicalMaterial({color:0x6b4a26,roughness:.7}),sd*.47,-3.50,.30,.22,.045,.42); // suela
    limb([sd*.36,-3.34,.18],[sd*.58,-3.30,.40],.028,.028,goldMat);
    limb([sd*.58,-3.34,.18],[sd*.36,-3.30,.40],.028,.028,goldMat);
  });

  // Fondo cósmico tipo lámina: geometría dorada, pilares y anillo zodiacal
  const cosmic=new THREE.Group(); cosmic.position.z=-1.35; adam.add(cosmic); adam.userData.cosmic=cosmic;
  [3.95,3.55,2.9].forEach((r,i)=>{
    const c=new THREE.Mesh(new THREE.TorusGeometry(r,.012+i*.004,8,160),
      new THREE.MeshBasicMaterial({color:0xd9b45c,transparent:true,opacity:.42-i*.09}));
    c.scale.set(.72,1,1); cosmic.add(c);
  });
  // Estrella de seis puntas tras el cuerpo (dos triángulos)
  [[0,4.05],[-2.45,-1.9],[2.45,-1.9],[0,4.05]].reduce((prev,pt)=>{
    if(prev){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(prev[0],prev[1],0),new THREE.Vector3(pt[0],pt[1],0)]);
      cosmic.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0xd9b45c,transparent:true,opacity:.30})));}
    return pt;},null);
  [[0,-4.05],[-2.45,1.9],[2.45,1.9],[0,-4.05]].reduce((prev,pt)=>{
    if(prev){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(prev[0],prev[1],0),new THREE.Vector3(pt[0],pt[1],0)]);
      cosmic.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0xd9b45c,transparent:true,opacity:.22})));}
    return pt;},null);
  // Pilares laterales (Misericordia a la derecha de la figura, Severidad a su izquierda)
  [-1,1].forEach(sd=>{
    const pil=new THREE.Mesh(new THREE.CylinderGeometry(.17,.20,6.9,24),
      new THREE.MeshPhysicalMaterial({color:sd<0?0x2a3263:0x1a1026,roughness:.45,metalness:.25,emissive:sd<0?0x141a4d:0x2a0d1d,emissiveIntensity:.7,transparent:true,opacity:.92}));
    pil.position.set(sd*2.62,-.1,-.55); adam.add(pil);
    [.0].forEach(()=>{});
    [3.42,-3.62].forEach(y=>{
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(.30,.30,.20,24),goldMat);
      cap.position.set(sd*2.62,y,-.55); adam.add(cap);
    });
    const band=new THREE.Mesh(new THREE.TorusGeometry(.20,.028,10,40),goldMat);
    band.position.set(sd*2.62,.9,-.55); band.rotation.x=Math.PI/2; adam.add(band);
  });
  // Columna de luz y aura
  const spine=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,6.7,12),
    new THREE.MeshBasicMaterial({color:0xf0d69b,transparent:true,opacity:.85}));
  spine.position.set(0,.05,-.08); adam.add(spine);
  const aura=new THREE.Mesh(new THREE.SphereGeometry(2.55,40,32),
    new THREE.MeshBasicMaterial({color:0x7fa8d8,transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.BackSide}));
  aura.scale.set(.92,1.45,.72); aura.position.y=.05; adam.add(aura);
  [2.15,2.75].forEach((r,i)=>{
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.012,8,140),
      new THREE.MeshBasicMaterial({color:0xc6a96b,transparent:true,opacity:.34-i*.1}));
    ring.rotation.x=Math.PI/2.25; ring.position.y=.1; ring.userData.spin=i?-.12:.16; adam.add(ring); adam.userData['ring'+i]=ring;
  });
  // Estrellas
  const sp=new Float32Array(700*3);
  for(let i=0;i<700;i++){sp[i*3]=(Math.random()-.5)*22;sp[i*3+1]=(Math.random()-.5)*18;sp[i*3+2]=(Math.random()-.5)*12-4;}
  const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
  scene2.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xb7c2d2,size:.025,transparent:true,opacity:.75})));
  function textSprite(txt,size=44,color='#e8c987'){
    const c=document.createElement('canvas'); c.width=c.height=128;
    const x=c.getContext('2d'); x.font=size+'px serif'; x.textAlign='center'; x.textBaseline='middle';
    x.shadowColor='rgba(232,201,135,.9)'; x.shadowBlur=14; x.fillStyle=color; x.fillText(txt,64,66);
    const t=new THREE.CanvasTexture(c);
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));
    s.scale.set(.62,.62,1); return s;
  }
  // Posiciones anatómicas correctas (figura de frente: su derecha = izquierda del espectador)
  // 1 coronilla · 2/3 hemisferios · 4/5 hombros-brazos · 6 corazón · 7/8 caderas · 9 pelvis · 10 pies
  const sephPos=[[0,3.98,.10],[-.40,3.28,.42],[.40,3.28,.42],[-.98,1.98,.34],[.98,1.98,.34],[0,1.28,.64],[-.56,-.34,.54],[.56,-.34,.54],[0,-.96,.58],[0,-3.34,.50]];
  const sephNames=['Kether','Chokmah','Binah','Chesed','Geburah','Tiphareth','Netzach','Hod','Yesod','Malkuth'];
  const clickables=[];
  sephPos.forEach((p,i)=>{
    const big=i===5;
    const q=QUEEN[i];
    const mesh=sephSphere(big?.30:.25, i, 1.55);
    mesh.position.set(...p); mesh.userData={kind:'seph',index:i};
    mesh.traverse(o=>{ o.userData={kind:'seph',index:i}; });
    adam.add(mesh); clickables.push(mesh);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(big?.46:.38,24,24),
      new THREE.MeshBasicMaterial({color:q.halo,transparent:true,opacity:.09,blending:THREE.AdditiveBlending,depthWrite:false}));
    halo.position.copy(mesh.position); halo.userData={kind:'seph',index:i,halo:true}; adam.add(halo); clickables.push(halo);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(big?.38:.31,.01,8,64),
      new THREE.MeshBasicMaterial({color:q.ring,transparent:true,opacity:.85}));
    ring.position.copy(mesh.position); ring.rotation.x=Math.PI/2; adam.add(ring);
    mesh.userData.ring=ring; mesh.userData.haloMesh=halo;
    const lab=textSprite(String(i+1),64,'#ffe9b0'); lab.scale.set(.34,.34,1);
    lab.position.set(p[0]+(p[0]<0?-.42:p[0]>0?.42:.44),p[1]+.30,p[2]+.18);
    lab.userData={kind:'seph',index:i}; adam.add(lab); clickables.push(lab);
  });
  // Senderos sobre el cuerpo
  const lm=new THREE.MeshBasicMaterial({color:0xf0d69b,transparent:true,opacity:.62,blending:THREE.AdditiveBlending,depthWrite:false});
  edges.forEach(([a,b])=>{
    const A=new THREE.Vector3(...sephPos[a-1]),B=new THREE.Vector3(...sephPos[b-1]);
    const curve=new THREE.QuadraticBezierCurve3(A,new THREE.Vector3((A.x+B.x)/2,(A.y+B.y)/2,Math.max(A.z,B.z)+.16),B);
    adam.add(new THREE.Mesh(new THREE.TubeGeometry(curve,28,.016,6),lm));
  });
  // Homo Signorum correcto, de la cabeza a los pies
  const zodiac=[
    ['♈','Aries','Cabeza y rostro',3.28],['♉','Tauro','Cuello y garganta',2.56],
    ['♊','Géminis','Hombros, brazos y manos',2.00],['♋','Cáncer','Pecho',1.56],
    ['♌','Leo','Corazón y espalda',1.14],['♍','Virgo','Abdomen e intestinos',.52],
    ['♎','Libra','Riñones, lomos y cadera',-.04],['♏','Escorpio','Genitales',-.74],
    ['♐','Sagitario','Muslos',-1.55],['♑','Capricornio','Rodillas',-2.25],
    ['♒','Acuario','Pantorrillas y tobillos',-2.88],['♓','Piscis','Pies',-3.42]];
  zodiac.forEach((z,i)=>{
    const side=i%2?1:-1;
    const spr=textSprite(z[0],58,'#a9c8ee'); spr.position.set(side*1.98,z[3],.25); spr.scale.set(.56,.56,1);
    spr.userData={kind:'zodiac',index:i}; adam.add(spr); clickables.push(spr);
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.07,16,16),
      new THREE.MeshBasicMaterial({color:0xa9c8ee,transparent:true,opacity:.9}));
    dot.position.set(side*1.62,z[3],.38); dot.userData={kind:'zodiac',index:i}; adam.add(dot); clickables.push(dot);
  });
  // Glifos zodiacales en el anillo cósmico trasero, en orden
  const ringGlyphs=new THREE.Group(); ringGlyphs.position.z=-1.28; adam.add(ringGlyphs); adam.userData.ringGlyphs=ringGlyphs;
  zodiac.forEach((z,i)=>{
    const ang=Math.PI/2 - i*(Math.PI*2/12);
    const g=textSprite(z[0],52,'#e8c987'); g.scale.set(.42,.42,1);
    g.position.set(Math.cos(ang)*2.55,Math.sin(ang)*3.78,0);
    g.userData={kind:'zodiac',index:i}; ringGlyphs.add(g); clickables.push(g);
  });
  const ray2=new THREE.Raycaster(), ptr2=new THREE.Vector2();
  let downAt=0;
  ren2.domElement.addEventListener('pointerdown',()=>{downAt=Date.now(); ctl2.autoRotate=false;});
  ren2.domElement.addEventListener('pointerup',e=>{
    if(Date.now()-downAt>350) return;
    const r=ren2.domElement.getBoundingClientRect();
    ptr2.x=((e.clientX-r.left)/r.width)*2-1; ptr2.y=-((e.clientY-r.top)/r.height)*2+1;
    ray2.setFromCamera(ptr2,cam2);
    const hits=ray2.intersectObjects(clickables,true);
    if(!hits.length) return;
    const u=hits[0].object.userData;
    if(u.kind==='seph'){
      const s=EDU.sephirot[u.index];
      if(s) showEdu('adam-detail',`<h3><span class="swatch swatch-lg" style="background:${QUEEN[s.number-1].css}"></span>${s.number}. ${esc(s.name)} <span class="hebrew-inline">${esc(s.hebrew)}</span></h3>
        <p class="edu-sub">${esc(s.translation)} · ${esc(s.planetSymbol)} ${esc(s.planet)} · Arcángel: ${esc(s.archangel)}</p>
        <h4>En el cuerpo</h4><p>${esc(s.bodyCorrespondence)}</p>
        <h4>Significado espiritual</h4><p>${esc(s.spiritualMeaning)}</p>
        <h4>Meditación</h4><p>${esc(s.meditation)}</p>
        <h4>Práctica</h4><p>${esc(s.practice)}</p>`);
    }else{
      const z=zodiac[u.index];
      const zone=EDU.adam.find(a=>a.zodiacSign===z[1]);
      showEdu('adam-detail',`<h3>${z[0]} ${esc(z[1])} · Homo Signorum</h3>
        <p class="edu-sub">Rige: ${esc(z[2])}${zone?` · Sephirah: ${esc(zone.sephirah)} · ${esc(zone.planetSymbol)} ${esc(zone.planet)}`:''}</p>
        ${zone?`<h4>Significado espiritual</h4><p>${esc(zone.spiritualMeaning)}</p>
        <h4>Significado psicológico</h4><p>${esc(zone.psychologicalMeaning)}</p>
        <h4>Práctica energética</h4><p>${esc(zone.energeticPractice)}</p>
        <h4>Meditación</h4><p>${esc(zone.meditation)}</p>`:'<p>Signo del cuerpo cósmico, de la cabeza a los pies.</p>'}`);
    }
  });
  function resize2(){const w=el.clientWidth,h=el.clientHeight;cam2.aspect=w/h;cam2.updateProjectionMatrix();ren2.setSize(w,h);}
  window.addEventListener('resize',resize2); resize2();
  const clock2=new THREE.Clock(); let visible=true;
  new IntersectionObserver(en=>{visible=en[0].isIntersecting;}).observe(el);
  (function anim2(){
    requestAnimationFrame(anim2);
    if(!visible) return;
    const t=clock2.getElapsedTime();
    const breath=1+Math.sin(t*1.15)*.018;
    adam.scale.set(breath,1+Math.sin(t*1.15)*.010,breath);
    adam.position.y=Math.sin(t*.8)*.07;
    aura.material.opacity=.045+Math.sin(t*1.15)*.018;
    spine.material.opacity=.65+Math.sin(t*2.2)*.25;
    if(adam.userData.ring0) adam.userData.ring0.rotation.z=t*.16;
    if(adam.userData.ring1) adam.userData.ring1.rotation.z=-t*.11;
    if(adam.userData.cosmic) adam.userData.cosmic.rotation.z=Math.sin(t*.22)*.035;
    if(adam.userData.ringGlyphs) adam.userData.ringGlyphs.rotation.z=Math.sin(t*.22)*.035;
    clickables.forEach(o=>{ if(o.userData.halo){const p=1+Math.sin(t*1.6+o.userData.index)*.10;o.scale.setScalar(p);} });
    ctl2.update(); ren2.render(scene2,cam2);
  })();
})();

// ===== Lección especial: cromática y planetas =====
(function(){
  const grid=document.getElementById('croma-grid'); if(!grid) return;
  const L=[
   ['Kether','Blanco brillante','Primum Mobile · Neptuno','Unidad y origen','Visualiza luz blanca sobre la coronilla antes de meditar: ordena todo el Árbol. En ritual abre y consagra; en lectura marca principio, potencial y lo aún no dividido.'],
   ['Chokmah','Gris','Zodíaco · Urano','Impulso creador','Gris perla en el hemisferio derecho: úsalo para soltar ideas y romper bloqueos. En lectura es chispa, inicio dinámico y fuerza sin forma.'],
   ['Binah','Negro','Saturno ♄','Forma y límite','Negro con borde claro en el hemisferio izquierdo: medita en silencio y estructura. En ritual da forma y cierre; en lectura, tiempo, límite y comprensión profunda.'],
   ['Chesed','Azul','Júpiter ♃','Misericordia y expansión','Azul profundo en el hombro/brazo derecho: visualízalo para generosidad, orden benévolo y crecimiento. En lectura, apoyo, ley justa y abundancia ordenada.'],
   ['Geburah','Rojo','Marte ♂','Severidad y coraje','Rojo vivo en el brazo izquierdo: úsalo para poner límites, cortar lo dañino y actuar con valor. En lectura, conflicto, defensa y discernimiento que duele pero sana.'],
   ['Tiphareth','Amarillo dorado','Sol ☉','Armonía y centro','Dorado en el corazón: la práctica central de equilibrio e identidad. En ritual armoniza opuestos; en lectura, centro, verdad personal y curación.'],
   ['Netzach','Verde','Venus ♀','Deseo y belleza','Verde en la cadera/pierna derecha: arte, placer, naturaleza y persistencia del deseo. En lectura, amor, creatividad y lo que te mueve de verdad.'],
   ['Hod','Naranja','Mercurio ☿','Mente y lenguaje','Naranja en la cadera/pierna izquierda: estudio, palabra, magia mental y análisis. En lectura, comunicación, estrategia y también engaño si está desequilibrado.'],
   ['Yesod','Violeta','Luna ☽','Fundamento astral','Violeta en el bajo vientre: sueños, imaginación y cuerpo astral. Medita antes de dormir; en lectura, lo inconsciente, hábitos y lo que se está gestando.'],
   ['Malkuth','Citrino, oliva, rojizo y negro','Tierra · cuatro elementos','Reino y manifestación','Cuatro colores en los pies: arraigo y resultado concreto. Cierra toda práctica aquí; en lectura, cuerpo, dinero, casa y lo que ya se manifestó.']
  ];
  const det=document.getElementById('croma-detail');
  L.forEach((r,i)=>{
    const b=document.createElement('button'); b.className='edu-card'; b.type='button';
    b.innerHTML=`<span class="edu-num">${i+1}</span> <span class="swatch" style="background:${QUEEN[i].css}"></span><strong>${r[0]}</strong><small>${r[1]} · ${r[2]}<br>${r[3]}</small>`;
    b.onclick=()=>{ det.innerHTML=`<h3><span class="swatch swatch-lg" style="background:${QUEEN[i].css}"></span>${i+1}. ${r[0]} — ${r[1]}</h3><p class="edu-sub">${r[2]} · ${r[3]}</p><p>${r[4]}</p>`; det.scrollIntoView({behavior:'smooth',block:'nearest'}); };
    grid.appendChild(b);
  });
})();

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const container = document.getElementById('scene');
const loading = document.getElementById('loading');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x080d17, 0.035);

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

scene.add(new THREE.AmbientLight(0x8b9bb7, 1.25));
const keyLight = new THREE.PointLight(0xd9bd82, 28, 30);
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
  const material = new THREE.MeshStandardMaterial({ color: i===5 ? 0xf0d69b : 0xc6a96b, emissive: i===5 ? 0x8c682f : 0x60451f, emissiveIntensity: 1.15, metalness:.42, roughness:.28 });
  const mesh = new THREE.Mesh(sphereGeo, material);
  mesh.position.copy(p);
  mesh.userData.node = n;
  tree.add(mesh);
  const halo = makeGlow(i===5 ? 0xe4bd72 : 0x9e875d, i===5 ? .16 : .105);
  halo.position.copy(p);
  halo.userData.baseScale = i===5 ? 1.2 : 1;
  tree.add(halo);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(i===5?.39:.32, .008, 8, 64), new THREE.MeshBasicMaterial({color:0xc6a96b,transparent:true,opacity:.58}));
  ring.position.copy(p);
  ring.rotation.x = Math.PI/2;
  tree.add(ring);
  nodeMeshes.push({mesh,halo,ring,node:n});
});

// Fine connector lines, gently luminous.
const lineMaterial = new THREE.LineBasicMaterial({color:0x8294aa,transparent:true,opacity:.39});
edges.forEach(([a,b]) => {
  const A = new THREE.Vector3(...nodes[a-1].pos);
  const B = new THREE.Vector3(...nodes[b-1].pos);
  const curve = new THREE.QuadraticBezierCurve3(A, new THREE.Vector3((A.x+B.x)/2, (A.y+B.y)/2, .13), B);
  tree.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(32)), lineMaterial));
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
    mesh.material.emissiveIntensity = active ? 2.2 : 1.15;
    halo.material.opacity = active ? .32 : (node.id===6?.16:.105);
    ring.material.opacity = active ? .95 : .58;
    ring.scale.setScalar(active ? 1.3 : 1);
  });
  document.getElementById('node-number').textContent = String(item.id).padStart(2,'0');
  document.getElementById('detail-symbol').textContent = item.symbol;
  document.getElementById('detail-kicker').textContent = `SEPHIRAH ${String(item.id).padStart(2,'0')}`;
  document.getElementById('detail-title').textContent = item.name;
  document.getElementById('detail-subtitle').textContent = item.title + ' · ' + item.subtitle;
  document.getElementById('detail-description').textContent = item.desc;
  document.getElementById('detail-position').textContent = `EJE ${item.pos[1] > 0 ? '+' : ''}${item.pos[1].toFixed(2)}`;
}
function resetSelection(){
  selected=null;
  nodeMeshes.forEach(({mesh,halo,ring,node})=>{mesh.scale.setScalar(1);mesh.material.emissiveIntensity=1.15;halo.material.opacity=node.id===6?.16:.105;ring.material.opacity=.58;ring.scale.setScalar(1);});
  document.getElementById('node-number').textContent='00';
  document.getElementById('detail-symbol').textContent='✧';
  document.getElementById('detail-kicker').textContent='UMBRAL DEL MAPA';
  document.getElementById('detail-title').innerHTML='Elige una<br>emanación';
  document.getElementById('detail-subtitle').textContent='Las diez esferas aguardan.';
  document.getElementById('detail-description').textContent='Selecciona cualquiera de los nodos luminosos para abrir su ficha simbólica. Puedes girar el mapa y acercarte para recorrer sus conexiones.';
  document.getElementById('detail-position').textContent='—';
}
renderer.domElement.addEventListener('pointerup', (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  raycaster.params.Points={threshold:.5}; const hits=raycaster.intersectObjects(nodeMeshes.flatMap(o=>[o.mesh,o.halo]));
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
    <dt>Astro</dt><dd>${d.astro}</dd><dt>Color</dt><dd>${d.color}</dd>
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
  s=>`<span class="edu-num">${s.number}</span><strong>${esc(s.name)}</strong><small>${esc(s.hebrew)} · ${esc(s.translation)}<br>${esc(s.planetSymbol)} ${esc(s.planet)} · ${esc(s.color)}</small>`,
  s=>showEdu('seph-detail',`<h3>${s.number}. ${esc(s.name)} <span class="hebrew-inline">${esc(s.hebrew)}</span></h3>
    <p class="edu-sub">${esc(s.translation)} · ${esc(s.planetSymbol)} ${esc(s.planet)} · Color: ${esc(s.color)} · Arcángel: ${esc(s.archangel)}</p>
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

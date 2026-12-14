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

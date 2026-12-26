# JAPH & UMBRA — Fase 01: El Despertar del Cosmos

**Stylized Low-Poly 3D · Third-Person Adventure RPG** · F.232

Primer prototipo jugable 3D. **v1.4 corrección A35/WebView**: reparada llamada canvas `ellipse()` que exigía 7 argumentos (error capturado en v1.3), marcador v1.4 visible, texturas canvas máx. 512 (antes 1024 duplicadas en bump), sombras 1024, pixelRatio máx. 1.35, anisotropía máx. 2, sin ACES/emissiveMap/backdrop-blur, pantalla de error visible si JS/WebGL falla. Mantiene rostro de Japh multi-ojo, Eth con dos ojos y contraste. Si al abrir no se ve v1.4, desinstalar la anterior e instalar esta. Japh y Umbra exploran el **Primer Umbral**: una plataforma circular flotante en el cosmos, con nebulosas, Árbol Cósmico, anillos planetarios, monolitos, cristales, runas y el Portal de geometría sagrada (cerrado en esta fase).

## Personajes (identidad oficial)

- **☥ Japh** — túnica verde/dorada, capucha, máscara multi-ojo, Ankh Dorado, espada y Eth (criatura verde con dos ojos en tallos) al hombro.
- **☾ Umbra** — niño de 13 años, cabello negro goth despeinado, ropa negra, pulseras de picos y cadena.

Modelos 3D estilizados construidos por geometría low-poly detallada con animación procedural (idle, caminar, correr, saltar, girar, interactuar, saludar). No son modelos GLB fotorrealistas.

## Modos

- **Solitario**: controla a Japh o a Umbra; el otro te sigue como compañero IA. `Tab` cambia de personaje.
- **Cooperativo local**: dos jugadores en la misma pantalla, cámara compartida que encuadra a ambos.

## Controles

| Acción | Jugador 1 | Jugador 2 (coop) |
|---|---|---|
| Moverse | WASD | Flechas |
| Cámara | Arrastrar ratón / rueda zoom | — |
| Saltar | Espacio | `/` |
| Correr | Shift | Shift derecho |
| Interactuar | E | `.` |
| Saludar | H | `,` |
| Cambiar personaje | Tab (solitario) | — |
| Pausa | Esc | Esc |

En celular: joystick virtual + botones saltar / acción / correr, arrastrar lado derecho para cámara.

## Objetivo Fase 01

«Explora el Primer Umbral» — descubre los 9 misterios: 4 monolitos, 3 cristales, el Altar del Ankh Dorado y el Portal Cerrado. Sin enemigos ni combate todavía: identidad, escenario y jugabilidad primero.

## Tecnología

- Three.js (WebGL) **inline** en `index.html` — un solo archivo, sin CDN, funciona offline.
- HUD con objetivo, tarjetas de personaje, energía, minimapa circular y prompt contextual.
- Colisiones con límite de plataforma y objetos; movimiento con aceleración suave.

## Ejecutar

Abre `index.html` en un navegador, o instala el APK `JAPH-UMBRA-FASE1-v1.4.apk` (Android, WebView).

F.232 — Dos protagonistas. Un universo desconocido. Infinitas posibilidades.

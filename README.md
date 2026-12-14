# SOPH IA — Árbol de la Vida

Experiencia 3D interactiva del Árbol de la Vida, construida con HTML, CSS, JavaScript y Three.js.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `arbol-vida-cosmico`.
2. Sube `index.html`, `style.css`, `script.js` y este `README.md` a la raíz del repositorio.
3. En el repositorio abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`, y pulsa **Save**.
6. Espera a que GitHub Pages publique el sitio. La dirección tendrá este formato:
   `https://TU-USUARIO.github.io/arbol-vida-cosmico/`

## Controles

- Arrastrar con mouse o dedo: orbitar el mapa.
- Rueda del mouse o gesto de pellizco: acercar y alejar.
- Seleccionar una esfera: mostrar su ficha simbólica.
- Botón «Restablecer perspectiva»: volver a la vista inicial.

## Tecnología y dependencias

Three.js y OrbitControls se cargan desde jsDelivr mediante módulos ES. Las tipografías se cargan desde Google Fonts. Para visualizar el sitio se necesita conexión a internet.

## Personalización

Los datos de las diez Sephiroth y sus coordenadas se encuentran al inicio de `script.js`, en el arreglo `nodes`. Las conexiones están en `edges`. Puedes modificar nombres, textos, posiciones, símbolos y enlaces sin cambiar la estructura de la escena.

## Nota

La visualización es una interpretación gráfica y educativa. No pretende imponer una única escuela de correspondencias cabalísticas.

## SOPH IA · Kabbalah

Integración educativa del proyecto Kabbalah Soph IA de Frater Abrakadab:
Árbol 3D, fichas completas de las diez Sephiroth (espiritual, psicológico,
corporal, alma, meditación y práctica), Qliphoth con transformación,
22 senderos con Arcanos Mayores y letras hebreas, 3 letras madres,
Tarot Abrakadab 232 (22 ilustraciones originales optimizadas a WebP) y
Adam Kadmon / anatomía oculta. Sitio estático para GitHub Pages.

## Cuentas gratuitas v15

Cliente Supabase preparado para Google/correo, perfil, sincronización de
progreso y diario, actividad, descargas y panel admin. Sin llaves públicas
funciona en modo local. Ver `CUENTAS-GRATIS.md` y `supabase-schema.sql`.

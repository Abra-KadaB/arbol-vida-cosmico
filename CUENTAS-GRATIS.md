# SOPH IA · cuentas gratuitas

## Decisión: Supabase Free

Se eligió **Supabase Free** frente a Firebase Spark porque SOPH IA necesita, en un solo proyecto gratuito:

- entrada con Google y correo/contraseña;
- base de datos para perfiles, progreso, actividad y descargas;
- panel de administrador con consultas por usuario;
- almacenamiento privado de PDFs con enlaces temporales;
- reglas de acceso por usuario y activación semanal manual.

Firebase Spark es muy bueno para Auth y Firestore y no pausa por inactividad, pero su almacenamiento de archivos ya no está disponible en Spark; para PDFs privados obligaría a otro servicio o a Blaze. Supabase sí incluye almacenamiento privado en Free.

Límites que importan al empezar: 50,000 usuarios activos mensuales, 500 MB de base de datos, 1 GB de archivos, 5 GB de salida y archivos de hasta 50 MB. El proyecto gratuito puede pausarse tras una semana de muy baja actividad y no tiene respaldos automáticos. El correo integrado de Supabase es muy limitado; Google debe ser la entrada principal y, si crece el registro por correo, habrá que conectar SMTP propio.

Los 15 PDFs actuales suman más de 100 MB, así que caben en 1 GB, pero dos superan 50 MB por archivo. Antes de subirlos hay que comprimirlos o dividirlos; no se deben publicar enlaces directos.

## Lo que ya quedó en el cliente

- Sección **Mi cuenta** con Google, correo/contraseña, perfil y cierre de sesión.
- Edad y género opcionales y declarados por el usuario.
- Sincronización de Diez Etapas, autoexámenes y diario local.
- Registro de sesiones, secciones, tiradas, respiración, meditación, diario, intentos y descargas.
- Biblioteca: solo genera enlace temporal de 5 minutos si el acceso semanal está activo.
- Panel visible solo para `role = admin`: usuarios, actividad, descargas y activación de 7 días por correo.
- Sin llaves, la app no se rompe: sigue guardando localmente y muestra que las cuentas están en preparación.

## Activación gratuita, paso exacto para Frater

1. Entrar a `https://supabase.com/dashboard` con **misteriosmaat@gmail.com** y crear una organización/proyecto gratuito llamado **SOPH IA**. Guardar la contraseña de base de datos en un lugar seguro; no pasarla por chat.
2. En **SQL Editor → New query**, pegar todo `supabase-schema.sql` y pulsar **Run**.
3. En **Authentication → URL Configuration**:
   - Site URL: `https://abra-kadab.github.io/arbol-vida-cosmico/`
   - Redirect URL: `https://abra-kadab.github.io/arbol-vida-cosmico/`
4. En **Authentication → Providers**, activar **Email**. Para Google, activar **Google** y pegar el Client ID y Client Secret creados en Google Cloud; esos secretos se pegan solo en Supabase, nunca en el repositorio ni por chat.
5. Entrar una vez a SOPH IA con misteriosmaat@gmail.com. Después, en SQL Editor, ejecutar la línea comentada al final de `supabase-schema.sql` para volver admin esa cuenta.
6. En **Project Settings → API**, copiar únicamente:
   - **Project URL**
   - **Publishable key** (o anon/public key si el panel usa ese nombre)
   
   Pasarme solo esos dos valores públicos para pegarlos en `accounts-config.js` y publicar la activación. Nunca pasar `service_role`, secret key ni contraseña de base de datos.
7. En **Storage → biblioteca**, subir los PDFs privados con estos nombres exactos:
   - `libro-de-thoth.pdf`
   - `arbol-de-la-vida-regardie.pdf`
   - `jardin-de-granadas-regardie.pdf`
   - `72-genios-de-la-cabala.pdf`
   - `cabala-i.pdf`
   - `corpus-hermeticum.pdf`
   - `ensenanzas-secretas.pdf`
   - `libro-de-la-ley.pdf`
   - `aprendiz-thelemita.pdf`
   - `libro-de-maat.pdf`
   - `maat-magick-nema.pdf`
   - `tarot-para-principiantes.pdf`
   - `aurora-dorada-ii-regardie.pdf`
   - `iniciacion-humana-y-solar.pdf`
   - `pilar-medio-regardie.pdf`

## Flujo de donativo

1. La persona entra a su cuenta SOPH IA.
2. Dona por GoFundMe.
3. Llega el correo y Frater lo verifica.
4. Frater entra como admin, escribe el correo del usuario en el panel y activa 7 días.
5. La persona descarga con enlaces temporales; cada descarga queda registrada.
6. Al vencer la semana, Storage vuelve a negar el acceso automáticamente.

La cuenta y el progreso no confieren iniciaciones, admisión ni etapas.

## Libro gratis al registrarse

Al crear su cuenta, cada usuario puede elegir **un libro** de la Biblioteca y descargarlo gratis; sin registro no hay descarga y la elección no se puede cambiar (un solo libro por cuenta). El resto de la Biblioteca sigue abriéndose una semana con donativo verificado.

Para activarlo, ejecutar una vez `supabase-libro-gratis.sql` en **SQL Editor → New query → Run** (crea la tabla `free_book_claims` y amplía la política de lectura del bucket `biblioteca` solo al PDF elegido por cada usuario). Sin ese SQL, la app guarda la elección en el progreso del usuario y avisa que la descarga aún no está habilitada. La descarga también requiere que el PDF elegido ya esté subido al bucket `biblioteca` con su nombre exacto.

## Vista previa de 5 páginas

Todos pueden leer gratis las primeras 5 páginas de cada libro. Tras la página 5, continuar y descargar requiere donativo a la Escuela por GoFundMe (registro en «Mi cuenta» con el mismo correo; acceso completo 7 días al verificarse), salvo el libro elegido como gratis al registrarse.

Las vistas previas viven en `biblioteca-previews.js` (carga bajo demanda) y hoy incluyen solo los libros cuyos PDF están disponibles localmente: **El Libro de MAAT** y **Maat Magick — Nema**. Para los demás libros falta el PDF: al subir cada PDF al bucket `biblioteca` (nombres exactos de arriba) hay que generar sus 5 páginas de vista previa y agregarlas a `biblioteca-previews.js` y a `PREVIEWS_DISPONIBLES` en `accounts.js`. Mientras tanto esos libros muestran «Vista previa muy pronto».

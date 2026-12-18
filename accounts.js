/* SOPH IA v15 · cuentas gratuitas con Supabase.
   Sin llaves públicas la app sigue funcionando localmente y esta capa queda en espera. */
(function () {
  'use strict';
  const cfg = window.SOPHIA_SUPABASE || {};
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url || '') &&
    typeof cfg.publishableKey === 'string' && cfg.publishableKey.length > 30 &&
    !/PEGA|TU_|XXXX/i.test(cfg.publishableKey);
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const PDFS = [
    ['libro-de-thoth.pdf','Libro de Thoth'],
    ['arbol-de-la-vida-regardie.pdf','El Árbol de la Vida — Israel Regardie'],
    ['jardin-de-granadas-regardie.pdf','Jardín de Granadas — Israel Regardie'],
    ['72-genios-de-la-cabala.pdf','Los 72 Genios de la Cábala'],
    ['cabala-i.pdf','Cábala I'],
    ['corpus-hermeticum.pdf','Corpus Hermeticum'],
    ['ensenanzas-secretas.pdf','Las enseñanzas secretas de todos los tiempos'],
    ['libro-de-la-ley.pdf','El Libro de la Ley'],
    ['aprendiz-thelemita.pdf','Para el Aprendiz Thelemita'],
    ['libro-de-maat.pdf','El Libro de MAAT'],
    ['maat-magick-nema.pdf','Maat Magick — Nema'],
    ['tarot-para-principiantes.pdf','Tarot para Principiantes'],
    ['aurora-dorada-ii-regardie.pdf','La Orden de la Aurora Dorada II — Regardie'],
    ['iniciacion-humana-y-solar.pdf','Iniciación Humana y Solar'],
    ['pilar-medio-regardie.pdf','El Pilar Medio — Israel Regardie']
  ];
  let client = null, user = null, profile = null, access = null, syncTimer = null;
  let libroGratis = null; // slug elegido: un solo libro gratis por cuenta registrada

  function status(message, isError) {
    const el = $('account-status');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('error', !!isError);
  }
  function localGet(key, fallback) {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  }
  function localSet(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} }
  function snapshot() {
    const checks = {};
    for (let i = 0; i < 10; i++) checks[i] = localGet('atlas-etapa-checks-' + i, [false,false,false]);
    return {
      etapas: localGet('atlas-etapas', {}),
      etapa_checks: checks,
      diario: localGet('atlas-diario', []),
      libro_gratis: libroGratis || localGet('atlas-libro-gratis', null),
      updated_from: navigator.userAgent.slice(0, 160)
    };
  }
  function mergeProgress(remote) {
    if (!remote || typeof remote !== 'object') return;
    const local = snapshot();
    const etapas = Object.assign({}, remote.etapas || {});
    Object.keys(local.etapas || {}).forEach(k => { etapas[k] = !!(etapas[k] || local.etapas[k]); });
    const checks = Object.assign({}, remote.etapa_checks || {});
    Object.keys(local.etapa_checks).forEach(k => {
      const a = Array.isArray(checks[k]) ? checks[k] : [];
      checks[k] = [0,1,2].map(i => !!(a[i] || local.etapa_checks[k][i]));
      if (checks[k].every(Boolean)) etapas[k] = true;
    });
    const seen = new Set(), diario = [];
    [...(local.diario || []), ...(remote.diario || [])].forEach(entry => {
      const key = JSON.stringify(entry);
      if (!seen.has(key)) { seen.add(key); diario.push(entry); }
    });
    localSet('atlas-etapas', etapas);
    Object.keys(checks).forEach(k => localSet('atlas-etapa-checks-' + k, checks[k]));
    localSet('atlas-diario', diario.slice(0, 500));
    if (!libroGratis && remote.libro_gratis) { libroGratis = remote.libro_gratis; localSet('atlas-libro-gratis', libroGratis); }
  }
  async function logActivity(eventType, detail) {
    if (!client || !user) return;
    try {
      await client.from('activity_events').insert({
        user_id: user.id,
        event_type: String(eventType).slice(0, 80),
        detail: detail || {},
        page_path: location.pathname + location.hash
      });
    } catch (_) { /* el registro nunca debe romper la práctica */ }
  }
  async function syncProgress() {
    if (!client || !user) return;
    const { error } = await client.from('user_progress').upsert({
      user_id: user.id, progress: snapshot(), updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
    if (!error) status('Sesión activa. Tu avance, tus prácticas y tu diario están guardados en tu cuenta.');
  }
  function queueSync(eventType, detail) {
    logActivity(eventType, detail);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncProgress, 900);
  }
  function accessText() {
    return 'Descarga gratuita para todos';
    if (!access) return 'Sin acceso semanal activo';
    const until = new Date(access.expires_at);
    return until > new Date() ? 'Activo hasta ' + until.toLocaleString('es-MX') : 'Venció el ' + until.toLocaleString('es-MX');
  }
  function render() {
    const signed = !!user;
    $('account-signed-out')?.toggleAttribute('hidden', signed);
    $('account-signed-in')?.toggleAttribute('hidden', !signed);
    $('admin-panel')?.toggleAttribute('hidden', !(signed && profile?.role === 'admin'));
    if (!configured) {
      status('El acceso con cuenta aún no está disponible; tu avance y tu diario permanecen guardados.');
      return;
    }
    if (!signed) {
      pintarLibroGratis();
      status('Entra con Google o correo para guardar tu avance, prácticas y diario en tu cuenta. Todos los libros de la Biblioteca se descargan gratis, con o sin cuenta.');
      return;
    }
    $('profile-email').textContent = user.email || 'Cuenta SOPH IA';
    $('profile-name').value = profile?.display_name || user.user_metadata?.full_name || '';
    $('profile-age').value = profile?.age_range || '';
    $('profile-gender').value = profile?.gender || '';
    $('profile-access').textContent = accessText();
    const fb = $('profile-free-book'); if (fb) fb.textContent = 'Todos los libros, descarga gratuita';
    pintarLibroGratis();
    $('profile-role').textContent = profile?.role === 'admin' ? 'Administrador' : 'Estudiante';
  }
  async function loadAccountData() {
    if (!user) { profile = null; access = null; libroGratis = null; render(); return; }
    await client.from('profiles').upsert({
      id: user.id,
      email: user.email || '',
      display_name: user.user_metadata?.full_name || user.user_metadata?.name || null,
      last_seen_at: new Date().toISOString()
    }, { onConflict: 'id', ignoreDuplicates: true });
    const [{ data: p }, { data: a }, { data: progress }] = await Promise.all([
      client.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      client.from('library_access').select('*').eq('user_id', user.id).maybeSingle(),
      client.from('user_progress').select('progress').eq('user_id', user.id).maybeSingle()
    ]);
    profile = p || null; access = a || null;
    try {
      const { data: claim } = await client.from('free_book_claims').select('pdf_slug').eq('user_id', user.id).maybeSingle();
      if (claim?.pdf_slug) { libroGratis = claim.pdf_slug; localSet('atlas-libro-gratis', libroGratis); }
    } catch (_) { /* si la tabla aún no existe, manda el respaldo en progreso */ }
    mergeProgress(progress?.progress);
    render();
    await syncProgress();
    await logActivity('session_started', { provider: user.app_metadata?.provider || 'email' });
    if (profile?.role === 'admin') loadAdmin();
  }
  async function loadAdmin() {
    if (!client || profile?.role !== 'admin') return;
    const [users, activity, downloads] = await Promise.all([
      client.from('profiles').select('id,email,display_name,age_range,gender,role,created_at,last_seen_at').order('created_at', { ascending: false }).limit(100),
      client.from('activity_events').select('user_id,event_type,detail,created_at').order('created_at', { ascending: false }).limit(100),
      client.from('download_events').select('user_id,pdf_slug,pdf_title,created_at').order('created_at', { ascending: false }).limit(100)
    ]);
    const emailById = {};
    (users.data || []).forEach(u => { emailById[u.id] = u.email; });
    $('admin-users').innerHTML = (users.data || []).map(u =>
      `<div class="admin-row"><b>${esc(u.display_name || u.email)}</b><br>${esc(u.email)} · ${esc(u.role)}` +
      `${u.age_range ? '<br>Edad declarada: ' + esc(u.age_range) : ''}${u.gender ? ' · ' + esc(u.gender) : ''}` +
      `<br><small>Registro: ${esc(new Date(u.created_at).toLocaleString('es-MX'))}</small></div>`).join('') || '<div class="admin-row">Aún no hay usuarios.</div>';
    $('admin-activity').innerHTML = (activity.data || []).map(e =>
      `<div class="admin-row"><b>${esc(e.event_type)}</b> · ${esc(emailById[e.user_id] || e.user_id)}<br><small>${esc(new Date(e.created_at).toLocaleString('es-MX'))}</small></div>`).join('') || '<div class="admin-row">Sin actividad todavía.</div>';
    $('admin-downloads').innerHTML = (downloads.data || []).map(d =>
      `<div class="admin-row"><b>${esc(d.pdf_title)}</b><br>${esc(emailById[d.user_id] || d.user_id)}<br><small>${esc(new Date(d.created_at).toLocaleString('es-MX'))}</small></div>`).join('') || '<div class="admin-row">Sin descargas todavía.</div>';
  }

  function pintarLibroGratis() {
    document.querySelectorAll('.free-book-btn').forEach((btn, index) => {
      const [slug] = PDFS[index] || [];
      const card = btn.closest('.lock-card');
      if (libroGratis && slug === libroGratis) {
        btn.textContent = '🎁 Tu libro gratis · Descargar';
        btn.disabled = false; btn.classList.add('chosen');
        card?.classList.add('free-chosen');
      } else if (libroGratis) {
        btn.textContent = 'Ya elegiste tu libro gratis';
        btn.disabled = true; btn.classList.remove('chosen');
        card?.classList.remove('free-chosen');
      } else {
        btn.textContent = user ? 'Elegir como mi libro gratis' : '🎁 Gratis al registrarte';
        btn.disabled = false; btn.classList.remove('chosen');
        card?.classList.remove('free-chosen');
      }
    });
  }
  // Biblioteca gratuita (orden de Frater, 18 dic 2026): todos los libros
  // se descargan gratis, con o sin cuenta. Al descargar se abre una
  // ventana recordatorio: el donativo voluntario es un gran aporte para
  // la Escuela de Misterios de MAAT, sus investigaciones, su desarrollo
  // y la generación de material. Donar nunca es requisito para descargar.
  let donateEl = null;
  function cerrarRecordatorio() {
    if (!donateEl) return;
    donateEl.hidden = true; donateEl.innerHTML = '';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }
  function mostrarRecordatorioDonativo(slug, title, button) {
    if (!donateEl) {
      donateEl = document.createElement('div');
      donateEl.className = 'donate-reminder'; donateEl.hidden = true;
      donateEl.setAttribute('role', 'dialog'); donateEl.setAttribute('aria-modal', 'true');
      donateEl.setAttribute('aria-labelledby', 'donate-reminder-title');
      document.body.appendChild(donateEl);
      donateEl.addEventListener('click', e => { if (e.target === donateEl) cerrarRecordatorio(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && donateEl && !donateEl.hidden) cerrarRecordatorio(); });
    }
    donateEl.innerHTML =
      '<div class="donate-reminder-card">' +
      '<button type="button" class="reader-close donate-reminder-close" id="donate-reminder-close" aria-label="Cerrar recordatorio">✕</button>' +
      '<div class="donate-reminder-icon">💛</div>' +
      '<h3 id="donate-reminder-title">Tu descarga es gratuita</h3>' +
      '<p>Estás por descargar «' + esc(title) + '» sin costo. Antes de seguir, un recordatorio con gratitud:</p>' +
      '<p><b>Tu donativo voluntario es de gran aporte para la Escuela de Misterios de MAAT</b>, para sus investigaciones, su desarrollo y la generación de material de estudio para todos.</p>' +
      '<p>Donar no es requisito: puedes descargar el libro completo ahora mismo, dones o no.</p>' +
      '<div class="donate-reminder-actions">' +
      '<a href="https://www.gofundme.com/u/f232editorial" target="_blank" rel="noopener noreferrer">💛 Donar por GoFundMe</a>' +
      '<button type="button" id="donate-reminder-download">Descargar gratis</button>' +
      '</div>' +
      '<button type="button" class="donate-reminder-cancel" id="donate-reminder-cancel">Ahora no</button>' +
      '</div>';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    donateEl.hidden = false;
    $('donate-reminder-close').addEventListener('click', cerrarRecordatorio);
    $('donate-reminder-cancel').addEventListener('click', cerrarRecordatorio);
    $('donate-reminder-download').addEventListener('click', async ev => {
      cerrarRecordatorio();
      await descargarPdfDirecto(slug, title, button || ev.currentTarget);
    });
    $('donate-reminder-download').focus();
    logActivity('donate_reminder_shown', { slug, title });
  }
  async function descargarPdfDirecto(slug, title, button) {
    if (!client) { status('La descarga no está disponible en este momento. Revisa tu conexión e inténtalo de nuevo.', true); return false; }
    if (button) button.disabled = true;
    const { data, error } = await client.storage.from(cfg.libraryBucket || 'biblioteca')
      .createSignedUrl(slug, 300, { download: slug });
    if (button) button.disabled = false;
    if (error || !data?.signedUrl) {
      status('Este PDF aún no está disponible en la biblioteca. Avisa a Frater para revisar el archivo.', true);
      await logActivity('download_failed', { slug, title, gratis: true });
      return false;
    }
    if (user) { try { await client.from('download_events').insert({ user_id: user.id, pdf_slug: slug, pdf_title: title }); } catch (_) {} }
    await logActivity('download_completed', { slug, title, gratis: true });
    status('📖 Descargando «' + title + '» gratis. Gracias por estudiar con SOPH IA.');
    location.href = data.signedUrl;
    return true;
  }
  async function descargarPdf(slug, title, button) {
    mostrarRecordatorioDonativo(slug, title, button);
    return true;
  }

  // Vista previa: primeras 5 páginas de cada libro, gratis para todos.
  // Tras la página 5: descarga gratuita del libro completo, con la
  // ventana recordatorio de donativo voluntario (nunca requisito).
  const PREVIEWS_DISPONIBLES = ['libro-de-thoth.pdf', 'arbol-de-la-vida-regardie.pdf', 'jardin-de-granadas-regardie.pdf', '72-genios-de-la-cabala.pdf', 'cabala-i.pdf', 'corpus-hermeticum.pdf', 'ensenanzas-secretas.pdf', 'libro-de-la-ley.pdf', 'aprendiz-thelemita.pdf', 'libro-de-maat.pdf', 'maat-magick-nema.pdf', 'tarot-para-principiantes.pdf', 'aurora-dorada-ii-regardie.pdf', 'iniciacion-humana-y-solar.pdf', 'pilar-medio-regardie.pdf'];
  let previewEl = null, previewIndex = null, previewPagina = 0;
  function cargarPreviews(slug, cb) {
    if (window.SOPH_PREVIEWS && window.SOPH_PREVIEWS[slug]) return cb(true);
    const sc = document.createElement('script');
    sc.src = 'previews/' + slug.replace(/\.pdf$/, '.js') + '?v=64';
    sc.onload = () => cb(!!(window.SOPH_PREVIEWS && window.SOPH_PREVIEWS[slug]));
    sc.onerror = () => cb(false);
    document.body.appendChild(sc);
  }
  function cerrarPreview() {
    if (!previewEl) return;
    previewEl.hidden = true; previewEl.innerHTML = '';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    previewIndex = null;
  }
  function abrirPreview(index) {
    const [slug, title] = PDFS[index] || [];
    if (!slug) return;
    if (!PREVIEWS_DISPONIBLES.includes(slug)) {
      status('La vista previa de «' + title + '» estará disponible muy pronto. Mientras tanto, puedes descargarlo gratis desde la Biblioteca.', true);
      return;
    }
    cargarPreviews(slug, ok => {
      const paginas = ok && window.SOPH_PREVIEWS[slug];
      if (!paginas || !paginas.length) { status('No se pudo abrir la vista previa. Revisa tu conexión e inténtalo de nuevo.', true); return; }
      if (!previewEl) {
        previewEl = document.createElement('div');
        previewEl.className = 'preview-reader'; previewEl.hidden = true;
        previewEl.setAttribute('role', 'dialog'); previewEl.setAttribute('aria-modal', 'true');
        document.body.appendChild(previewEl);
        previewEl.addEventListener('touchmove', e => { if (!e.target.closest('.preview-wall')) e.preventDefault(); }, { passive: false });
        previewEl.addEventListener('wheel', e => { if (!e.target.closest('.preview-wall')) e.preventDefault(); }, { passive: false });
      }
      previewIndex = index; previewPagina = 0;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      previewEl.hidden = false;
      pintarPreview();
      logActivity('preview_opened', { slug, title });
    });
  }
  function pintarPreview() {
    const [slug, title] = PDFS[previewIndex] || [];
    const paginas = (window.SOPH_PREVIEWS || {})[slug] || [];
    const cab = '<div class="reader-head"><h3>' + esc(title) + ' · Vista previa</h3>' +
      '<button type="button" class="reader-close" id="preview-close" aria-label="Cerrar vista previa">✕</button></div>';
    if (previewPagina >= paginas.length) {
      previewEl.innerHTML = cab + '<div class="preview-wall"><div class="wall-lock">📖</div>' +
        '<h4>Hasta aquí llega la vista previa</h4>' +
        '<p>Leíste las primeras 5 páginas de «' + esc(title) + '». El libro completo se descarga <b>gratis</b>, con o sin cuenta.</p>' +
        '<p>Si este material te sirve, tu donativo voluntario es de gran aporte para la <b>Escuela de Misterios de MAAT</b>, sus investigaciones, su desarrollo y la generación de material. Donar nunca es requisito para descargar.</p>' +
        '<div class="wall-actions"><button type="button" id="preview-download">Descargar libro completo gratis</button>' +
        '<a href="https://www.gofundme.com/u/f232editorial" target="_blank" rel="noopener noreferrer">💛 Donar por GoFundMe</a></div>' +
        '<div class="wall-actions"><button type="button" class="wall-alt" id="preview-back">← Volver a la página 5</button></div></div>';
      $('preview-close').addEventListener('click', cerrarPreview);
      $('preview-back').addEventListener('click', () => { previewPagina = paginas.length - 1; pintarPreview(); });
      $('preview-download').addEventListener('click', ev => descargarPdf(slug, title, ev.currentTarget));
      return;
    }
    previewEl.innerHTML = cab +
      '<div class="preview-stage"><img class="preview-page" alt="Página ' + (previewPagina + 1) + ' de ' + esc(title) + '"></div>' +
      '<div class="reader-nav"><button type="button" id="preview-prev">← Anterior</button>' +
      '<span class="reader-count">Página ' + (previewPagina + 1) + ' de ' + paginas.length + ' · Vista previa</span>' +
      '<button type="button" id="preview-next">' + (previewPagina === paginas.length - 1 ? 'Continuar →' : 'Siguiente →') + '</button></div>';
    previewEl.querySelector('.preview-page').src = paginas[previewPagina];
    $('preview-close').addEventListener('click', cerrarPreview);
    const prev = $('preview-prev'); prev.disabled = previewPagina === 0;
    prev.addEventListener('click', () => { if (previewPagina > 0) { previewPagina--; pintarPreview(); } });
    $('preview-next').addEventListener('click', () => { previewPagina++; pintarPreview(); });
  }
  function bindUi() {
    $('btn-google-login')?.addEventListener('click', async () => {
      if (!client) return status('El acceso con cuenta aún no está disponible.', true);
      const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: location.origin + location.pathname + '#cuenta' }
      });
      if (error) status('No se pudo entrar con Google: ' + error.message, true);
    });
    $('account-email-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      if (!client) return status('El acceso con cuenta aún no está disponible.', true);
      const email = $('account-email').value.trim();
      const password = $('account-password').value;
      const mode = event.submitter?.dataset.mode || 'login';
      const result = mode === 'signup'
        ? await client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname + '#cuenta' } })
        : await client.auth.signInWithPassword({ email, password });
      if (result.error) return status(result.error.message, true);
      status(mode === 'signup'
        ? 'Cuenta creada. Si Supabase pide confirmación, revisa tu correo y vuelve a entrar.'
        : 'Bienvenido a SOPH IA. Guardando tu avance…');
    });
    $('btn-account-logout')?.addEventListener('click', async () => {
      await logActivity('session_closed', {});
      await client?.auth.signOut();
      user = null; profile = null; access = null; libroGratis = null; render();
    });
    $('profile-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      if (!client || !user) return;
      const patch = {
        display_name: $('profile-name').value.trim() || null,
        age_range: $('profile-age').value || null,
        gender: $('profile-gender').value || null,
        updated_at: new Date().toISOString()
      };
      const { data, error } = await client.from('profiles').update(patch).eq('id', user.id).select('*').single();
      if (error) return status('No se pudo guardar el perfil: ' + error.message, true);
      profile = data; render(); status('Perfil guardado.');
      logActivity('profile_updated', {});
    });
    $('admin-grant-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const email = $('admin-grant-email').value.trim();
      const note = $('admin-grant-note').value.trim();
      const { data, error } = await client.rpc('grant_library_access_by_email', {
        target_email: email, days: 7, note: note || 'Donativo GoFundMe verificado por correo'
      });
      if (error) return status('No se pudo activar el acceso: ' + error.message, true);
      status('Acceso semanal activado para ' + email + ' hasta ' + new Date(data).toLocaleString('es-MX') + '.');
      $('admin-grant-form').reset(); loadAdmin();
    });
    $('btn-admin-refresh')?.addEventListener('click', loadAdmin);

    document.querySelectorAll('[data-lock]').forEach((lockButton, index) => {
      lockButton.textContent = '📥 Descargar gratis';
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button'; prevBtn.className = 'preview-btn';
      const disponible = PREVIEWS_DISPONIBLES.includes((PDFS[index] || [])[0]);
      prevBtn.textContent = disponible ? '📖 Leer primeras 5 páginas' : '📖 Vista previa muy pronto';
      prevBtn.disabled = !disponible;
      prevBtn.addEventListener('click', () => abrirPreview(index));
      lockButton.insertAdjacentElement('afterend', prevBtn);
    });
    pintarLibroGratis();
    document.querySelectorAll('[data-lock]').forEach((button, index) => {
      button.addEventListener('click', async event => {
        const [slug, title] = PDFS[index] || ['documento.pdf', 'Documento'];
        event.preventDefault(); event.stopImmediatePropagation();
        await logActivity('download_attempt', { slug, title });
        await descargarPdf(slug, title, button);
      }, true);
    });

    document.addEventListener('keydown', event => {
      if (!previewEl || previewEl.hidden) return;
      if (event.key === 'Escape') cerrarPreview();
      if (event.key === 'ArrowRight' && previewIndex !== null) { previewPagina++; pintarPreview(); }
      if (event.key === 'ArrowLeft' && previewPagina > 0) { previewPagina--; pintarPreview(); }
    });
    document.addEventListener('click', event => {
      const target = event.target.closest('a[href^="#"],button');
      if (!target || target.closest('#cuenta')) return;
      const label = target.id || target.getAttribute('href') || target.textContent.trim().slice(0, 60);
      if (/btn-dia|btn-tres|btn-celtic/.test(label)) queueSync('tarot_reading', { action: label });
      else if (/btn-breath/.test(label)) queueSync('breathing_practice', { action: label });
      else if (label === 'btn-diary-save') setTimeout(() => queueSync('diary_saved', {}), 50);
      else if (label.startsWith('#')) logActivity('section_viewed', { section: label });
    }, true);
    document.addEventListener('change', event => {
      if (event.target.matches('.etapa-check input')) setTimeout(() => queueSync('stage_exam_updated', {}), 50);
      if (event.target.id === 'practica-seph') queueSync('meditation_selected', { value: event.target.value });
    }, true);
    document.addEventListener('visibilitychange', () => { if (document.hidden) syncProgress(); });
  }

  async function init() {
    bindUi(); render();
    if (!configured) return;
    try {
      const module = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.47.10/+esm');
      client = module.createClient(cfg.url.replace(/\/$/, ''), cfg.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      const { data } = await client.auth.getSession();
      user = data.session?.user || null;
      render();
      if (user) await loadAccountData();
      client.auth.onAuthStateChange(async (_event, session) => {
        const next = session?.user || null;
        if (next?.id !== user?.id) { user = next; await loadAccountData(); }
      });
    } catch (error) {
      status('No se pudo cargar el acceso con cuenta. Tu estudio y tu diario permanecen guardados.', true);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

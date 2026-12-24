/* TIPS & TUTORIALS — friendly pop-ups that explain each screen.
   A tip shows the first time a screen is opened in a session, until the user
   ticks "Don't show again". All tips can be reopened from Settings › Help &
   tutorials or the ? button at the top. Each tip has English and Spanish text; Korean is in ko-ui.js (KO_TIPS).
   To add a tip: add an entry below; the key is the screen ("today", "plan", …)
   or "m/<module>" for a practice area. */
const TIPS = {
  start: {icon: '👋', en: {t: 'Welcome to Dad English', s: [
      'Your <b>Today</b> page shows what to study today. Tap an activity to begin.',
      'Tap any <b>🔊</b> button to hear English. Highlight any text to have it read to you.',
      'Long-press or highlight a word and tap <b>📖</b> to look it up in the dictionary.',
      'After you practice something, mark it: <b>🔁 Again</b> (tomorrow), <b>📌 Need more practice</b> (in 2 days), <b>💪 Confident</b> (goes to the quiz) or <b>✅ Completed</b> (won\u2019t show again). The app then shows you new material instead of repeating yesterday\u2019s.',
      'Each area has a <b>🏁 Quiz</b> of the things you reviewed, and a <b>📋 List</b> of everything, sorted by your marks.',
      'Everything is saved on this phone and works without internet.',
      'Tap <b>?</b> at the top of any screen to see its guide again.']},
    es: {t: 'Bienvenido a Dad English', s: [
      'La página <b>Hoy</b> muestra qué estudiar hoy. Toca una actividad para empezar.',
      'Toca cualquier botón <b>🔊</b> para escuchar inglés. Resalta cualquier texto para que lo lea en voz alta.',
      'Mantén presionada o resalta una palabra y toca <b>📖</b> para buscarla en el diccionario.',
      'Después de practicar algo, márcalo: <b>🔁 Otra vez</b> (mañana), <b>📌 Necesito más práctica</b> (en 2 días), <b>💪 Seguro</b> (va a la prueba) o <b>✅ Terminado</b> (no vuelve a aparecer). Así la app te muestra material nuevo en lugar de repetir el de ayer.',
      'Cada área tiene una <b>🏁 Prueba</b> con lo que repasaste y una <b>📋 Lista</b> de todo, ordenada por tus marcas.',
      'Todo se guarda en este teléfono y funciona sin internet.',
      'Toca <b>?</b> arriba en cualquier pantalla para ver su guía otra vez.']}},
  today: {icon: '🏠', en: {t: 'Your day at a glance', s: [
      'The list shows today\'s activities from <b>My plan</b>. A ✓ appears when one is done.',
      'The ring shows minutes studied against your daily goal.',
      'Your <b>streak</b> grows each study day. Rest days you turned off don\'t break it.',
      'Tap the <b>word of the day</b> to hear it.']},
    es: {t: 'Tu día de un vistazo', s: [
      'La lista muestra las actividades de hoy de <b>Mi plan</b>. Aparece un ✓ cuando terminas una.',
      'El círculo muestra los minutos estudiados frente a tu meta diaria.',
      'Tu <b>racha</b> crece cada día de estudio. Los días de descanso que desactivaste no la rompen.',
      'Toca la <b>palabra del día</b> para escucharla.']}},
  practice: {icon: '📚', en: {t: 'Practice anything', s: [
      'Choose any of the eight areas, even if it is not in today\'s plan.',
      'Each area has <b>Beginner / Intermediate / Fluent</b> tabs at the top, so you can try easier or harder work.',
      'Practice shows what is <b>due again</b> first, then <b>new</b> material. Things you marked are skipped until their day comes.',
      'Time you spend here counts toward your daily goal.']},
    es: {t: 'Practica lo que quieras', s: [
      'Elige cualquiera de las ocho áreas, aunque no esté en el plan de hoy.',
      'Cada área tiene pestañas <b>Principiante / Intermedio / Avanzado</b> arriba, para probar algo más fácil o más difícil.',
      'La práctica muestra primero lo que <b>toca repasar</b> y luego material <b>nuevo</b>. Lo que marcaste no aparece hasta que llegue su día.',
      'El tiempo que pasas aquí cuenta para tu meta diaria.']}},
  plan: {icon: '🗓️', en: {t: 'Make the plan yours', s: [
      'Pick a ready-made plan, or build your own below.',
      'Turn days on or off. Days that are off are rest days.',
      'Use <b>− / +</b> to change how much of each activity, <b>▲ ▼</b> to change the order, and <b>✕</b> to remove one.',
      'Tap a day (Sun, Mon…) to give that day a different list.']},
    es: {t: 'Haz tu propio plan', s: [
      'Elige un plan listo, o crea el tuyo abajo.',
      'Activa o desactiva días. Los días desactivados son de descanso.',
      'Usa <b>− / +</b> para cambiar la cantidad de cada actividad, <b>▲ ▼</b> para cambiar el orden y <b>✕</b> para quitarla.',
      'Toca un día (Dom, Lun…) para darle una lista distinta.']}},
  progress: {icon: '📈', en: {t: 'See how you are doing', s: [
      'The calendar shows the days you studied.',
      '<b>By area</b> shows how much you have marked ✅ Completed, 💪 Confident or 📌 practicing. Tap an area to see its full list.',
      'Your saved writing is in the <b>journal</b>.']},
    es: {t: 'Mira cómo vas', s: [
      'El calendario muestra los días que estudiaste.',
      '<b>Por área</b> muestra cuánto has marcado ✅ Terminado, 💪 Seguro o 📌 en práctica. Toca un área para ver su lista completa.',
      'Tus escritos guardados están en el <b>diario</b>.']}},
  settings: {icon: '⚙️', en: {t: 'Settings', s: [
      'Change your name, level, colors, background and text size.',
      'Choose a voice and speaking speed for listening.',
      'Pick how speech is checked: the phone\'s built-in recognizer, or the on-phone checker that works offline.',
      '<b>Writing checker</b>: turn the free online grammar check (LanguageTool) on or off.',
      '<b>Back up</b> your progress to a file now and then, so you can restore it on a new phone.']},
    es: {t: 'Ajustes', s: [
      'Cambia tu nombre, nivel, colores, fondo y tamaño del texto.',
      'Elige una voz y la velocidad para escuchar.',
      'Elige cómo se revisa tu voz: el reconocedor del teléfono o el revisor en el teléfono que funciona sin internet.',
      '<b>Revisor de escritura</b>: activa o desactiva la revisión gramatical gratuita en línea (LanguageTool).',
      '<b>Haz una copia</b> de tu progreso en un archivo de vez en cuando, para recuperarla en un teléfono nuevo.']}},
  'm/roots': {icon: '🌱', en: {t: 'Root words', s: [
      'Many English words are built from parts: <b>un + happy</b>, <b>tele + phone</b>.',
      '<b>📘 Learn</b> shows one part at a time with its meaning and example words. Tap 🔊 to hear them, then mark it.',
      '<b>🏁 Quiz</b> asks about the parts you marked. A right answer marks it ✅ Completed.']},
    es: {t: 'Raíces de palabras', s: [
      'Muchas palabras en inglés se forman con partes: <b>un + happy</b>, <b>tele + phone</b>.',
      '<b>📘 Aprender</b> muestra una parte a la vez con su significado y ejemplos. Toca 🔊 para escucharlos y luego márcala.',
      '<b>🏁 Prueba</b> pregunta sobre las partes que marcaste. Una respuesta correcta la marca ✅ Terminado.']}},
  'm/vocab': {icon: '🗂️', en: {t: 'Vocabulary flashcards', s: [
      'Look at the word, try to remember it, then tap the card to turn it over.',
      'Then mark it: <b>🔁 Again</b> if you forgot (tomorrow), <b>📌 Need more practice</b> (in 2 days), <b>💪 Confident</b> (goes to the quiz) or <b>✅ Completed</b>.',
      '<b>🏁 Quiz</b> checks your Confident words. A right answer marks the word ✅ Completed.',
      'Choose a deck (Everyday, Business, Church…) at the top. Add your own words in <b>📝 My words</b>.']},
    es: {t: 'Tarjetas de vocabulario', s: [
      'Mira la palabra, intenta recordarla y toca <b>Ver significado</b>.',
      'Luego márcala: <b>🔁 Otra vez</b> si la olvidaste (mañana), <b>📌 Necesito más práctica</b> (en 2 días), <b>💪 Seguro</b> (va a la prueba) o <b>✅ Terminado</b>.',
      '<b>🏁 Prueba</b> revisa tus palabras marcadas Seguro. Una respuesta correcta la marca ✅ Terminado.',
      'Elige un grupo (Cotidiano, Negocios, Iglesia…) arriba. Agrega tus propias palabras en <b>📝 Mis palabras</b>.']}},
  'm/phrasal': {icon: '🧗', en: {t: 'Phrasal verbs', s: [
      'A phrasal verb is a verb + a small word, with its own meaning: <b>give up</b> = stop trying, <b>look after</b> = take care of.',
      'See the verb, try to remember the meaning, then tap the card to turn it over.',
      'Mark it: <b>🔁 Again</b>, <b>📌 Need more practice</b>, <b>💪 Confident</b> or <b>✅ Completed</b>. The <b>🏁 Quiz</b> checks the ones you know.',
      'Add phrasal verbs you meet in <b>📝 My phrasal verbs</b>. They stay here, apart from your vocabulary.']},
    es: {t: 'Verbos frasales', s: [
      'Un verbo frasal es un verbo + una palabra corta, con un significado propio: <b>give up</b> = rendirse, <b>look after</b> = cuidar.',
      'Mira el verbo, intenta recordar el significado y toca la tarjeta para darle la vuelta.',
      'Márcalo: <b>🔁 Otra vez</b>, <b>📌 Necesito más práctica</b>, <b>💪 Seguro</b> o <b>✅ Terminado</b>. La <b>🏁 Prueba</b> revisa los que sabes.',
      'Agrega los verbos frasales que encuentres en <b>📝 Mis verbos frasales</b>. Se quedan aquí, separados de tu vocabulario.']}},
  'm/grammar': {icon: '🧩', en: {t: 'Grammar lessons', s: [
      'Each lesson has 5 short parts: Learn, Examples & tips, Practice, Use it and a Quiz. Do one or two parts a day.',
      'Tap <b>🔊</b> to hear the examples.',
      'Score high on the final <b>Quiz</b> and the lesson is marked ✅ Completed.']},
    es: {t: 'Lecciones de gramática', s: [
      'Cada lección tiene 5 partes cortas: Aprender, Ejemplos y consejos, Práctica, Úsalo y una Prueba. Haz una o dos partes al día.',
      'Toca <b>🔊</b> para escuchar los ejemplos.',
      'Si sacas un buen puntaje en la <b>Prueba</b> final, la lección se marca como ✅ Terminada.']}},
  'm/reading': {icon: '📖', en: {t: 'Reading', s: [
      'Read the story, or tap <b>▶ Read aloud</b> to listen while you follow the highlighted words.',
      'Turn on <b>👆 Tap a word</b>, then tap any word to see its meaning.',
      'Answer the questions at the end to check your understanding.']},
    es: {t: 'Lectura', s: [
      'Lee la historia, o toca <b>▶ Leer en voz alta</b> para escuchar mientras sigues las palabras resaltadas.',
      'Activa <b>👆 Tocar una palabra</b> y toca cualquier palabra para ver su significado.',
      'Responde las preguntas al final para revisar tu comprensión.']}},
  'm/daily': {icon: '📰', en: {t: 'Daily reading', s: [
      'There is a new short reading every day at each level.',
      'Tap <b>▶ Read aloud</b> to listen while you read. Turn on <b>👆 Tap a word</b> to see what a word means.',
      'Then choose the missing words. You can go back to the readings from the last two weeks.']},
    es: {t: 'Lectura diaria', s: [
      'Cada día hay una lectura corta nueva en cada nivel.',
      'Toca <b>▶ Leer en voz alta</b> para escuchar mientras lees. Activa <b>👆 Tocar una palabra</b> para ver qué significa.',
      'Luego elige las palabras que faltan. Puedes volver a las lecturas de las últimas dos semanas.']}},
  'm/writing': {icon: '✍️', en: {t: 'Writing', s: [
      'Pick a prompt. Beginners write one sentence; higher levels write paragraphs.',
      'Tap <b>✔ Check grammar</b> to see suggestions (with internet, LanguageTool checks too). Tap a suggestion to fix it, or <b>✨ Fix all</b>. Fixes you accept go into the 🏁 Quiz.',
      'Tap <b>🔊</b> to hear what you wrote, then <b>💾 Save to journal</b> to keep it.']},
    es: {t: 'Escritura', s: [
      'Elige un tema. Los principiantes escriben una oración; los niveles más altos escriben párrafos.',
      'Toca <b>✔ Revisar gramática</b> para ver sugerencias (con internet, también revisa LanguageTool). Toca una para corregirla, o <b>✨ Corregir todo</b>. Las correcciones que aceptas van a la 🏁 Prueba.',
      'Toca <b>🔊</b> para escuchar lo que escribiste y luego <b>💾 Guardar en el diario</b>.']}},
  'm/speaking': {icon: '🗣️', en: {t: 'Speaking', s: [
      'In <b>🔁 Repeat</b>, hear a phrase, tap the mic and say it. A score of 85% or more passes and counts toward today.',
      'The app shows which words it heard. Green words were clear.',
      'The first time, your phone will ask to use the microphone. Tap <b>Allow</b>.',
      'If the app does not hear you, try a quiet place or turn on the on-phone checker in Settings.']},
    es: {t: 'Hablar', s: [
      'En <b>🔁 Repetir</b>, escucha una frase, toca el micrófono y dila. Con 85% o más apruebas y cuenta para hoy.',
      'La app muestra las palabras que escuchó. Las verdes se entendieron bien.',
      'La primera vez, el teléfono pedirá usar el micrófono. Toca <b>Permitir</b>.',
      'Si la app no te escucha, busca un lugar tranquilo o activa el revisor en el teléfono en Ajustes.']}},
  'm/smalltalk': {icon: '💬', en: {t: 'Small talk', s: [
      'Pick a situation, like meeting a neighbor or talking at church.',
      '<b>✅ Choose the reply</b>: pick the most natural answer.',
      '<b>🎭 Role-play</b>: answer out loud as if you were in the conversation.',
      '<b>📋 Phrases</b> lists useful sentences to learn.']},
    es: {t: 'Charla casual', s: [
      'Elige una situación, como saludar a un vecino o hablar en la iglesia.',
      '<b>✅ Elegir la respuesta</b>: escoge la respuesta más natural.',
      '<b>🎭 Juego de roles</b>: responde en voz alta como si estuvieras en la conversación.',
      '<b>📋 Frases</b> muestra oraciones útiles para aprender.']}},
  'm/listening': {icon: '🎧', en: {t: 'Listening', s: [
      '<b>⌨️ Dictation</b>: listen and type what you hear. Tap <b>🐢 Slowly</b> to hear it slower.',
      '<b>💬 Talks</b>: listen to conversations and announcements and answer questions. Mark each one when you finish.',
      'You can play the audio as many times as you like.']},
    es: {t: 'Escuchar', s: [
      '<b>⌨️ Dictado</b>: escucha y escribe lo que oyes. Toca <b>🐢 Despacio</b> para oírlo más lento.',
      '<b>💬 Diálogos</b>: escucha conversaciones y anuncios y responde preguntas. Marca cada uno al terminar.',
      'Puedes reproducir el audio todas las veces que quieras.']}}
};
const TIP_ORDER = ['start', 'today', 'practice', 'plan', 'progress', 'settings', 'm/roots', 'm/vocab', 'm/phrasal', 'm/grammar', 'm/reading', 'm/daily', 'm/writing', 'm/speaking', 'm/smalltalk', 'm/listening'];
const tipsShown = {}; // tips already shown in this session

function tipText(id) { const t = TIPS[id]; return t && ((KO() && window.KO_TIPS && KO_TIPS[id]) || (ES() && t.es) || t.en); }
const TIPW = {es: {close: 'Cerrar', hide: 'No volver a mostrar', prev: 'Anterior', ok: 'Entendido', next: 'Siguiente', off: 'Desactivar todos los consejos'}, ko: {close: '닫기', hide: '다시 보지 않기', prev: '이전', ok: '알겠어요', next: '다음', off: '도움말 모두 끄기'}, en: {close: 'Close', hide: 'Don’t show again', prev: 'Previous', ok: 'Got it', next: 'Next', off: 'Turn off all tips'}};
const tw = k => (TIPW[HL()] || TIPW.en)[k];
function tipKeyFor(r) {
  if (r[0] === 'welcome' || r[0] === 'placement') return '';
  if (r[0] === 'm') return TIPS['m/' + r[1]] ? 'm/' + r[1] : '';
  return TIPS[r[0] || 'today'] ? (r[0] || 'today') : '';
}
function tipsState() {
  if (!state.tips || typeof state.tips !== 'object') state.tips = {hide: {}, off: false};
  if (!state.tips.hide) state.tips.hide = {};
  if (state.tips.v !== 2) { state.tips.hide = {}; state.tips.v = 2; } // the guides changed in 1.6, so show them once more
  return state.tips;
}

// Called after each screen is drawn: shows the screen's tip once per session until hidden.
function maybeTip() {
  if (navigator.webdriver && !window.__TIPS_TEST) return; // keep automated tests quiet
  if (!state.profile.setup || document.getElementById('tip') || document.getElementById('dict')?.childElementCount) return;
  const ts = tipsState(); if (ts.off) return;
  const r = route();
  // The welcome tip comes first, before the Today tip.
  let id = !ts.hide.start && !tipsShown.start ? 'start' : tipKeyFor(r);
  if (!id || ts.hide[id] || tipsShown[id]) return;
  setTimeout(() => { if (!document.getElementById('tip') && tipKeyFor(route()) === tipKeyFor(r)) showTip(id); }, 450);
}

function showTip(id, fromHelp) {
  const tx = tipText(id); if (!tx) return;
  tipsShown[id] = true;
  closeTip(true);
  const ts = tipsState(), i = TIP_ORDER.indexOf(id);
  const el = document.createElement('div'); el.id = 'tip'; el.className = 'tip-overlay'; el.dataset.id = id;
  el.innerHTML = `<div class="tip-sheet" role="dialog" aria-modal="true" aria-labelledby="tipT">
    <div class="tip-head"><span class="tip-ic" aria-hidden="true">${TIPS[id].icon}</span><h2 id="tipT">${tx.t}</h2>
      <button class="small icon notr" data-act="tipClose" aria-label="${tw('close')}">✕</button></div>
    <ol class="tip-steps">${tx.s.map(s => `<li>${s}</li>`).join('')}</ol>
    <label class="tip-check notr"><input type="checkbox" id="tipHide" ${ts.hide[id] || fromHelp ? 'checked' : ''}> ${tw('hide')}</label>
    <div class="row tip-btns notr">
      ${fromHelp && i > 0 ? `<button data-act="tipGo" data-id="${TIP_ORDER[i - 1]}">‹ ${tw('prev')}</button>` : ''}
      <button class="primary grow" data-act="tipClose">${tw('ok')}</button>
      ${fromHelp && i < TIP_ORDER.length - 1 ? `<button data-act="tipGo" data-id="${TIP_ORDER[i + 1]}">${tw('next')} ›</button>` : ''}
    </div>
    ${fromHelp ? '' : `<button class="linkbtn notr" data-act="tipsOff">${tw('off')}</button>`}
  </div>`;
  el.addEventListener('click', e => { if (e.target === el) ACT.tipClose(); });
  document.body.appendChild(el);
  // Open at the top: focus the button without scrolling to it, then make sure the sheet starts at its title.
  const sh = el.querySelector('.tip-sheet'); if (sh) sh.scrollTop = 0;
  setTimeout(() => { el.querySelector('.primary')?.focus({preventScroll: true}); if (sh) sh.scrollTop = 0; }, 50);
}
function closeTip(silent) {
  const el = document.getElementById('tip'); if (!el) return;
  const box = document.getElementById('tipHide'), ts = tipsState(), id = el.dataset.id;
  if (box) { if (box.checked) ts.hide[id] = true; else delete ts.hide[id]; save(); }
  el.remove();
  if (!silent && id === 'start') maybeTip(); // after the welcome tip, show this screen's tip
}
ACT.tipClose = () => closeTip();
ACT.tipGo = b => { closeTip(true); showTip(b.dataset.id, true); };
ACT.tipsOff = () => { const ts = tipsState(); closeTip(true); ts.off = true; save(); toast('Tips are off. Turn them on in Settings › Help & tutorials.'); };
ACT.tipHere = () => { const id = tipKeyFor(route()) || 'start'; showTip(id, true); };
ACT.tipOpen = b => showTip(b.dataset.id, true);
ACT.tipsReset = () => { state.tips = {hide: {}, off: false}; for (const k in tipsShown) delete tipsShown[k]; save(); toast('Tips will show again.'); render(); maybeTip(); };
ACT.tipsToggle = () => { const ts = tipsState(); ts.off = !ts.off; save(); render(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('tip')) closeTip(); });

// Settings panel
function tipsPanelHtml() {
  const ts = tipsState();
  return `<div class="panel" id="helpPanel"><h2>❓ Help &amp; tutorials</h2>
    <p class="small muted">Short guides for every screen. Tap one to read it.</p>
    <div class="item"><div class="grow"><b>Show tips when I open a screen</b><div class="small muted">A guide pops up the first time you visit each screen.</div></div>
      <button class="small ${ts.off ? '' : 'primary'}" data-act="tipsToggle" aria-pressed="${!ts.off}">${ts.off ? 'Off' : 'On'}</button></div>
    <div class="tip-list">${TIP_ORDER.map(id => `<button class="tip-link" data-act="tipOpen" data-id="${id}"><span aria-hidden="true">${TIPS[id].icon}</span> <span class="notr">${tipText(id).t}</span></button>`).join('')}</div>
    <button style="width:100%;margin-top:10px" data-act="tipsReset">↺ Show all tips again</button></div>`;
}

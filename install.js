/* Dad English — "Install app".
   Android / Chrome / Edge: one tap (the browser's own install window).
   iPhone / iPad: shows the Safari steps (Share › Add to Home Screen).
   Hidden when the app is already installed. */
'use strict';
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (typeof render === 'function' && ['today', 'settings'].includes(route()[0])) render(); });
window.addEventListener('appinstalled', () => { installEvt = null; state.installed = true; save(); toast('🎉 Dad English is installed. Open it from your home screen.', 4000); render(); });
const isInstalled = () => STANDALONE || state.installed;
const ANDROID = /Android/i.test(navigator.userAgent), IOS_SAFARI = IOS && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
function installSteps() {
  if (IOS) return `<ol class="steps"><li>${IOS_SAFARI ? 'In Safari, tap' : 'Open this page in <b>Safari</b>, then tap'} <b>Share</b> <span aria-hidden="true">⬆</span> (on iOS 26: tap <b>•••</b> first, then <b>Share</b>).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Keep <b>Open as Web App</b> on and tap <b>Add</b>.</li></ol>`;
  if (ANDROID) return `<ol class="steps"><li>In Chrome, tap the <b>⋮</b> menu (top right).</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Choose <b>Install</b>.</li></ol>`;
  return `<ol class="steps"><li>In Chrome or Edge, click the install icon <b>⊞</b> at the right end of the address bar.</li><li>Or open the browser menu and choose <b>Install Dad English</b> (Edge: <b>Apps › Install this site as an app</b>).</li><li>Click <b>Install</b>.</li></ol>`;
}
// Banner on Today (can be hidden), panel in Settings (always while not installed)
function installBanner() {
  if (isInstalled() || state.installHide) return '';
  return `<div class="panel install"><div class="row" style="gap:12px;align-items:center"><img src="icon-192.png" alt="" width="52" height="52" style="border-radius:14px"><div class="grow"><b>Install Dad English</b><div class="small muted">Open it from your home screen like a regular app. It works offline and it's free.</div></div></div>
    <div class="grid2" style="margin-top:10px"><button class="primary" data-act="installApp">📲 Install app</button><button class="ghost" data-act="installHide">Not now</button></div></div>`;
}
function installPanel() {
  if (isInstalled()) return `<div class="panel"><h2>📲 App</h2><p class="small muted">✅ Dad English is installed on this device.</p></div>`;
  return `<div class="panel"><h2>📲 Install the app</h2><p class="small muted">Put Dad English on your home screen. It opens full-screen, works offline, and needs no app store.</p>
    <button class="primary" style="width:100%;margin-top:8px" data-act="installApp">📲 Install app</button></div>`;
}
ACT.installApp = async () => {
  if (installEvt) { installEvt.prompt(); try { const r = await installEvt.userChoice; if (r.outcome === 'accepted') { state.installed = true; save(); } } catch (e) {} installEvt = null; render(); return; }
  S.installHelp = true; render();
};
ACT.installHide = () => { state.installHide = true; save(); toast('You can install it any time from Settings.'); render(); };
ACT.installClose = () => { S.installHelp = false; render(); };
function installSheet() {
  if (!S.installHelp) return '';
  return `<div class="sheet-bg" data-act="installClose"></div><div class="sheet" role="dialog" aria-label="How to install"><div class="row between"><h2>📲 Install Dad English</h2><button class="small ghost" data-act="installClose" aria-label="Close">✕</button></div>${installSteps()}
    <p class="small muted" style="margin-top:8px">After that, open Dad English from its icon on your home screen.</p><button class="primary" style="width:100%;margin-top:10px" data-act="installClose">Got it</button></div>`;
}

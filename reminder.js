/* Dad English — daily practice reminder (so the streak doesn't break).
   A web app can't wake a phone on its own, so there are two ways:
   1. Calendar reminder (works on every phone): adds a daily event with an alert at the chosen time,
      to Google Calendar or (with an .ics file) to Apple Calendar / Outlook / Samsung Calendar.
   2. App notification (Android, when the app is installed): the phone checks a few times a day and
      shows "Keep your streak!" only if today's practice isn't done yet. Android decides exactly when
      it checks, so it can arrive late; the calendar reminder is the dependable one.
   The app writes a tiny status note (date of last completed day, streak, reminder time) that the
   service worker reads. Nothing leaves the phone. */
'use strict';
function remState() { return state.remind || (state.remind = {time: '19:00', push: false}); }
const APP_URL = () => location.href.split('#')[0].replace(/index\.html$/, '');
const pad2 = n => String(n).padStart(2, '0');
function remIcs() {
  const [h, m] = remState().time.split(':'), d = new Date(), ymd = `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
  const st = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dad English//Reminder//EN', 'BEGIN:VEVENT', `UID:dad-english-daily-${ymd}@dad-english`, `DTSTAMP:${st}`,
    `DTSTART:${ymd}T${h}${m}00`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', 'SUMMARY:🔥 Dad English: practice to keep your streak',
    `DESCRIPTION:A few minutes of English today keeps your streak going. Open the app: ${APP_URL()}`, `URL:${APP_URL()}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for English practice!', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
ACT.remIcs = () => {
  remState().cal = true; save();
  const url = URL.createObjectURL(new Blob([remIcs()], {type: 'text/calendar'})), a = document.createElement('a');
  a.href = url; a.download = 'dad-english-reminder.ics'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast('Open the downloaded file and tap “Add” to save the daily reminder.', 6000);
};
ACT.remGoogle = () => {
  remState().cal = true; save();
  const [h, m] = remState().time.split(':'), d = new Date(), ymd = `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +h, +m + 15);
  const p = new URLSearchParams({action: 'TEMPLATE', text: '🔥 Dad English: practice to keep your streak', details: 'A few minutes of English today keeps your streak going.\n' + APP_URL(),
    dates: `${ymd}T${h}${m}00/${end.getFullYear()}${pad2(end.getMonth() + 1)}${pad2(end.getDate())}T${pad2(end.getHours())}${pad2(end.getMinutes())}00`, recur: 'RRULE:FREQ=DAILY'});
  window.open('https://calendar.google.com/calendar/render?' + p.toString(), '_blank', 'noopener');
};
INP.remTime = el => { remState().time = el.value || '19:00'; save(); remSync(); };
const remPushOK = () => 'Notification' in window && 'serviceWorker' in navigator;
ACT.remPush = async () => {
  const R = remState();
  if (R.push) { R.push = false; save(); remSync(); render(); toast('App notifications are off.'); return; }
  if (!remPushOK()) { toast('This phone or browser can\'t show app notifications. Use the calendar reminder instead.', 6000); return; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast('Notifications were not allowed. You can allow them in your phone\'s settings, or use the calendar reminder.', 7000); return; }
  R.push = true; save(); remSync();
  let periodic = false;
  try {
    const reg = await navigator.serviceWorker.ready;
    if ('periodicSync' in reg) { await reg.periodicSync.register('streak', {minInterval: 3 * 3600 * 1000}); periodic = true; }
  } catch (e) { periodic = false; }
  R.periodic = periodic; save(); render();
  toast(periodic ? '🔔 Notifications are on. You\'ll get a reminder only on days you haven\'t practiced yet.' : '🔔 Notifications are allowed, but this phone may not check in the background. Add the calendar reminder too.', 7000);
};
// Status note for the service worker
function remSync() {
  if (!('caches' in window)) return;
  const R = remState(), k = today();
  const s = {on: !!R.push, time: R.time, done: activeDay(k) ? k : '', streak: streak(), url: APP_URL()};
  caches.open('english-steps-status').then(async c => {
    const old = await c.match('./__status').then(r => r && r.json()).catch(() => null);
    if (old && old.told) s.told = old.told;   // keep "already reminded today"
    await c.put('./__status', new Response(JSON.stringify(s), {headers: {'Content-Type': 'application/json'}}));
  }).catch(() => {});
}
let remT = 0;
function remSyncSoon() { clearTimeout(remT); remT = setTimeout(remSync, 1500); }
function reminderPanel() {
  const R = remState();
  return `<div class="panel" id="reminder"><h2>⏰ Daily reminder</h2><p class="small muted">Get a reminder so your streak doesn't break.</p>
    <label class="row between" for="remT" style="margin-top:10px"><b>Remind me at</b><input id="remT" type="time" value="${esc(R.time)}" data-inp="remTime" style="max-width:9rem"></label>
    <div class="grid2" style="margin-top:12px"><button data-act="remGoogle">📅 Google Calendar</button><button data-act="remIcs">📅 Apple / other calendar</button></div>
    <p class="small muted" style="margin-top:6px">A calendar reminder works on every phone. It comes every day at this time.</p>
    <button style="width:100%;margin-top:10px" class="${R.push ? 'primary' : ''}" data-act="remPush">${R.push ? '🔔 App notifications: on (tap to turn off)' : '🔔 Turn on app notifications (Android)'}</button>
    <p class="small muted" style="margin-top:6px">App notifications come only on days you haven't practiced yet. They need the app installed on an Android phone, and the phone decides when to check, so they can be late.</p></div>`;
}

remSyncSoon();

const fs = require('fs');
const path = require('path');

const loadEnv = () => {
  const file = path.join(__dirname, '.env');
  if (!fs.existsSync(file)) return;
  for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    const i = line.indexOf('=');
    if (!line || line.startsWith('#') || i < 1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (/^(".*"|'.*')$/.test(val)) val = val.slice(1, -1);
    if (!(key in process.env)) process.env[key] = val;
  }
};

loadEnv();

const env = (k, d = '') => String(process.env[k] ?? d).trim();
const BASE = env('SUPABASE_URL').replace(/\/+$/, '');
const KEY = env('SUPABASE_SECRET_KEY');
const TOKEN = env('TELEGRAM_BOT_TOKEN');
const CHATS = env('TELEGRAM_CHAT_IDS').split(',').map((s) => s.trim()).filter(Boolean);
const METHOD = env('LOGIN_METHOD', 'Email + sandi');
const POLL = Math.max(3, Number(env('POLL_SECONDS', '10')) || 10);
const STATE = path.join(__dirname, '.state');

const log = (m) => console.log(`[${new Date().toISOString()}] ${m}`);
const enc = encodeURIComponent;
const esc = (v) => String(v ?? '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const missing = [
  ['SUPABASE_URL', BASE],
  ['SUPABASE_SECRET_KEY', KEY],
  ['TELEGRAM_BOT_TOKEN', TOKEN],
  ['TELEGRAM_CHAT_IDS', CHATS.join(',')],
].filter(([, v]) => !v || v.startsWith('isi_'));

if (missing.length) {
  log(`Isi dulu di alert-login/.env: ${missing.map(([k]) => k).join(', ')}`);
  process.exit(1);
}

const readState = () => {
  try {
    return JSON.parse(fs.readFileSync(STATE, 'utf8'));
  } catch {
    return null;
  }
};

const writeState = (s) => fs.writeFileSync(STATE, JSON.stringify(s), { mode: 0o600 });

const send = async (chat, text) => {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });
  if (!r.ok) throw new Error(`telegram ${r.status}`);
};

const broadcast = async (text) => {
  const res = await Promise.allSettled(CHATS.map((c) => send(c, text)));
  res.forEach((x, i) => {
    if (x.status === 'rejected') log(`gagal kirim ke ${CHATS[i]}: ${x.reason.message}`);
  });
  return res.some((x) => x.status === 'fulfilled');
};

const rows = async (since) => {
  const cols = 'id,created_at,email,ip,city,region,country,isp,browser,os,device_model';
  const url =
    `${BASE}/rest/v1/login_log?select=${cols}&status=eq.ok&method=eq.${enc(METHOD)}` +
    `&created_at=gt.${enc(since)}&order=created_at.asc&limit=20`;
  const r = await fetch(url, { headers: { apikey: KEY, Accept: 'application/json' } });
  if (r.status === 401 || r.status === 403) throw new Error(`supabase menolak kunci (${r.status}), cek SUPABASE_SECRET_KEY`);
  if (!r.ok) throw new Error(`supabase ${r.status}`);
  return r.json();
};

const format = (r) => {
  const lokasi = [r.city, r.region, r.country].filter(Boolean).join(', ') || '-';
  const perangkat = [r.device_model, r.browser, r.os].filter(Boolean).join(' / ') || '-';
  const waktu = new Date(r.created_at).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    dateStyle: 'medium',
    timeStyle: 'medium',
  });
  return [
    '<b>Login dashboard owner</b>',
    `Akun: ${esc(r.email)}`,
    `Waktu: ${esc(waktu)} WIB`,
    `IP: <code>${esc(r.ip)}</code>`,
    `Lokasi: ${esc(lokasi)}`,
    `ISP: ${esc(r.isp)}`,
    `Perangkat: ${esc(perangkat)}`,
    'Kalau ini bukan kamu, buka Pengaturan dashboard lalu akhiri sesi dan ganti sandi.',
  ].join('\n');
};

let state = readState();

const tick = async () => {
  for (const r of await rows(state.since)) {
    if (!(await broadcast(format(r)))) return;
    state.since = r.created_at;
    writeState(state);
  }
};

const loop = async () => {
  try {
    await tick();
  } catch (e) {
    log(`error: ${e.message}`);
  }
  setTimeout(loop, POLL * 1000);
};

const start = async () => {
  if (!state) {
    state = { since: new Date().toISOString() };
    writeState(state);
    await broadcast('Alert login dashboard aktif. Notifikasi akan masuk ke sini setiap ada login owner.');
  }
  log(`alert-login jalan, cek tiap ${POLL} detik, kirim ke ${CHATS.length} chat`);
  loop();
};

start();

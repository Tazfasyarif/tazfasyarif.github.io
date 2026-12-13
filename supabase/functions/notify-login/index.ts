const TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN') ?? '';
const CHAT = Deno.env.get('TELEGRAM_CHAT_ID') ?? '';
const SECRET = Deno.env.get('WEBHOOK_SECRET') ?? '';
const METHOD = Deno.env.get('LOGIN_METHOD') ?? 'Email + sandi';

const esc = (v: unknown) =>
  String(v ?? '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const same = (a: string, b: string) => {
  if (!a || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method !== 'POST') return reply(405, { error: 'method' });
  if (!TOKEN || !CHAT || !SECRET) return reply(500, { error: 'env belum diisi' });
  if (!same(req.headers.get('x-webhook-secret') ?? '', SECRET)) return reply(401, { error: 'ditolak' });

  let payload: { type?: string; record?: Record<string, any> } = {};
  try {
    payload = await req.json();
  } catch {
    return reply(400, { error: 'body' });
  }

  const r = payload.record;
  if (payload.type !== 'INSERT' || !r) return reply(200, { skipped: 'bukan insert' });
  if (r.status !== 'ok' || r.method !== METHOD) return reply(200, { skipped: 'bukan login baru' });

  const lokasi = [r.city, r.region, r.country].filter(Boolean).join(', ') || '-';
  const perangkat = [r.device_model, r.browser, r.os].filter(Boolean).join(' / ') || '-';
  const waktu = new Date(r.created_at ?? Date.now()).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    dateStyle: 'medium',
    timeStyle: 'medium',
  });

  const text = [
    '<b>Login dashboard owner</b>',
    `Akun: ${esc(r.email)}`,
    `Waktu: ${esc(waktu)} WIB`,
    `IP: <code>${esc(r.ip)}</code>`,
    `Lokasi: ${esc(lokasi)}`,
    `ISP: ${esc(r.isp)}`,
    `Perangkat: ${esc(perangkat)}`,
    'Kalau ini bukan kamu, buka Pengaturan dashboard lalu akhiri sesi dan ganti sandi.',
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: CHAT,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) return reply(502, { error: 'telegram', status: res.status });
  return reply(200, { sent: true });
});

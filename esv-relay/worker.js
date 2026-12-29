// Relay for the Bible Study Desk (a Cloudflare Worker).
// 1) ESV: Crossway's ESV service can't be called straight from a web page, so this relay
//    adds your private ESV key and passes the passage back to your desk only.
//    Your key is saved in Cloudflare as a secret named ESV_KEY, never in this code.
// 2) Sync: keeps one locked copy of your notes, highlights, reading plan and settings so your
//    phone, iPad and computer match. The desk locks it with your sync code before sending,
//    so this relay (and Cloudflare) only ever store scrambled data.
//    Needs a KV namespace bound to this worker with the variable name SYNC.
const ALLOWED_SITE = 'https://wakecares.github.io';
const MAX_SYNC_BYTES = 2_000_000;

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_SITE,
      'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.headers.get('Origin') !== ALLOWED_SITE) {
      return new Response('This relay only answers the Bible Study Desk.', { status: 403, headers: cors });
    }
    const url = new URL(request.url);
    if (url.pathname.startsWith('/sync/')) return sync(request, env, url, cors);
    if (request.method !== 'GET') return new Response('Not allowed.', { status: 405, headers: cors });

    if (!env.ESV_KEY) {
      return new Response('Add your ESV key as a secret named ESV_KEY.', { status: 401, headers: cors });
    }
    const q = (url.searchParams.get('q') || '').trim();
    // one chapter at a time, e.g. "John 3" or "Song of Solomon 2"
    if (!/^[1-3]?\s?[A-Za-z][A-Za-z ]{1,30}\s\d{1,3}$/.test(q)) {
      return new Response('Ask for one chapter, like "John 3".', { status: 400, headers: cors });
    }
    const params = new URLSearchParams({
      q,
      'include-passage-references': 'false',
      'include-verse-numbers': 'true',
      'include-first-verse-numbers': 'true',
      'include-footnotes': 'false',
      'include-headings': 'false',
      'include-short-copyright': 'false',
      'indent-paragraphs': '0',
      'indent-poetry': 'false',
    });
    const answer = await fetch('https://api.esv.org/v3/passage/text/?' + params, {
      headers: { Authorization: 'Token ' + env.ESV_KEY },
    });
    return new Response(await answer.text(), {
      status: answer.status,
      headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  },
};

async function sync(request, env, url, cors) {
  const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
    status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
  if (!env.SYNC) return json({ error: 'storage-missing' }, 501);
  const id = url.pathname.slice('/sync/'.length);
  if (!/^[a-f0-9]{64}$/.test(id)) return json({ error: 'bad-id' }, 400);
  if (request.method === 'GET') {
    const v = await env.SYNC.get('d:' + id);
    return v === null ? json({ error: 'none' }, 404) : new Response(v, {
      headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
  if (request.method === 'PUT') {
    const body = await request.text();
    if (body.length > MAX_SYNC_BYTES) return json({ error: 'too-big' }, 413);
    let d;
    try { d = JSON.parse(body); } catch (e) { return json({ error: 'bad-body' }, 400); }
    if (!d || d.v !== 1 || typeof d.iv !== 'string' || typeof d.ct !== 'string') return json({ error: 'bad-body' }, 400);
    await env.SYNC.put('d:' + id, body);
    return json({ ok: true });
  }
  return json({ error: 'not-allowed' }, 405);
}

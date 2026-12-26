// ESV relay for the Bible Study Desk (a Cloudflare Worker).
// Crossway's ESV service can't be called straight from a web page, so this small relay
// adds your private ESV key and passes the passage back to your desk only.
// Your key is saved in Cloudflare as a secret named ESV_KEY, never in this code.
const ALLOWED_SITE = 'https://wakecares.github.io';

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_SITE,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.headers.get('Origin') !== ALLOWED_SITE) {
      return new Response('This relay only answers the Bible Study Desk.', { status: 403, headers: cors });
    }
    if (!env.ESV_KEY) {
      return new Response('Add your ESV key as a secret named ESV_KEY.', { status: 401, headers: cors });
    }
    const q = (new URL(request.url).searchParams.get('q') || '').trim();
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

// Runs only for /vid/* (see run_worker_first in wrangler.jsonc). Static assets don't answer byte-range
// requests, and Safari won't play a video without them, so this serves the asked-for slice with a 206.

/** Parses one "bytes=a-b" range against a file size: {start, end} (inclusive), null (no usable range) or "bad" (416). */
export function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((header || '').trim());
  if (!m || (m[1] === '' && m[2] === '')) return null;   // missing, multi-range or malformed: send the whole file
  let start, end;
  if (m[1] === '') {                                      // "bytes=-500": the last 500 bytes
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start >= size || start > end ? 'bad' : { start, end };
}

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    if (res.status !== 200 || request.method !== 'GET') return new Response(res.body, { status: res.status, headers });

    const body = await res.arrayBuffer();
    const range = parseRange(request.headers.get('Range'), body.byteLength);
    if (range === null) return new Response(body, { status: 200, headers });
    if (range === 'bad') {
      headers.set('Content-Range', `bytes */${body.byteLength}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', `bytes ${range.start}-${range.end}/${body.byteLength}`);
    headers.set('Content-Length', String(range.end - range.start + 1));
    return new Response(body.slice(range.start, range.end + 1), { status: 206, headers });
  },
};

// A stand-in for the course's own server inside the page, for suites that run the app from plain files (tests/run.sh
// serves them with python's http.server): the page gets nginx's <meta name="italiano-backend" content="api/">, and the
// page's fetch answers the api/ requests the app makes, as the real server does (server/src/*.js); everything else goes
// to the network as usual. The real server, with tests/mock-services.js behind it, is tested in tests/stack.e2e.js.
//
// await fakeBackend(page, opts) before page.goto. opts:
//   tutor: true (default) every task served, false the tutor off ({ on: false }), or a list of the tasks served
//   tutorAfter: ms before GET api/tutor/config answers (the tutor arriving after the first paint)
//   speech: the answer to GET api/speech/config (default: none, a 404)
//   me: the signed-in learner (default { email: "learner@example.test", role: "learner" })
// In the page, POST api/tutor/ask calls window.__tutor(input, { kind, signal, onText }) for the text tasks and
// window.__tutor.json(input, { kind, signal }) for the structured ones (hint, feedback, story), as server/src/tutor.js
// KINDS has them. A text reply's onText({ text }) calls are streamed as "text" events, then "done". A function that
// throws { code } ends the stream with an error event (as the server does); window.__tutorStatus = 404 (or another
// status) answers every call with that status instead. window.__asks lists the calls: { kind, input, signal }.
const JSON_KINDS = ['hint', 'feedback', 'story'];
const ALL = ['chat', 'hint', 'explain', 'more', 'ask', 'feedback', 'story'];
module.exports = async function fakeBackend(page, opts) {
  opts = Object.assign({ tutor: true, tutorAfter: 0, speech: null, me: { email: 'learner@example.test', role: 'learner' } }, opts || {});
  await page.route(/\/index\.html(\?[^#]*)?$/, async (route) => {
    const r = await route.fetch(), text = await r.text();
    route.fulfill({ response: r, body: text.replace('<head>', '<head><meta name="italiano-backend" content="api/">') });
  });
  await page.addInitScript(([o, JSON_KINDS, ALL]) => {
    // the learner already owns this browser's progress (no wipe on sign-in) and has been in step with the account
    try { localStorage.setItem('italiano.owner.v1', o.me.email); localStorage.setItem('italiano.based.v1', o.me.email); } catch (e) { /* storage off */ }
    window.__asks = [];
    const real = window.fetch.bind(window);
    const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
    const aborted = () => new DOMException('The operation was aborted.', 'AbortError');
    window.fetch = async (url, init) => {
      const u = new URL(String(url), location.href);
      const at = u.origin === location.origin ? u.pathname.indexOf('/api/') : -1;
      if (at < 0) return real(url, init);
      init = init || {};
      const path = u.pathname.slice(at + 5), method = (init.method || 'GET').toUpperCase(), signal = init.signal;
      if (signal && signal.aborted) throw aborted();
      if (path === 'me') return json(200, o.me);
      if (path === 'progress' && method === 'GET') return json(200, { state: null, srs: null });
      if (/^progress\/(state|srs)$/.test(path) && method === 'PUT') return json(200, { ok: true });
      if (path === 'speech/config') return o.speech ? json(200, o.speech) : json(404, { error: 'not_found' });
      if (path === 'tutor/config') {
        if (o.tutorAfter) await new Promise((r) => setTimeout(r, o.tutorAfter));
        return json(200, o.tutor === false ? { on: false, kinds: [] } : { on: true, kinds: Array.isArray(o.tutor) ? o.tutor : ALL });
      }
      if (path === 'tutor/ask' && method === 'POST') {
        const body = JSON.parse(init.body), kind = body.kind;
        window.__asks.push({ kind, input: body.input, signal: !!signal, keys: Object.keys(body).sort() });
        if (window.__tutorStatus) return json(window.__tutorStatus, { error: '' });
        const enc = new TextEncoder();
        const stream = new ReadableStream({
          start(ctl) {
            let done = false, sent = '';
            const put = (ev) => { if (!done) ctl.enqueue(enc.encode('data: ' + JSON.stringify(ev) + '\n\n')); };
            const end = (ev) => { if (done) return; put(ev); done = true; ctl.close(); };
            if (signal) signal.addEventListener('abort', () => { if (!done) { done = true; ctl.error(aborted()); } }, { once: true });
            ctl.enqueue(enc.encode(': ok\n\n'));
            const fn = window.__tutor, structured = JSON_KINDS.includes(kind);
            const onText = ({ text }) => { if (text.startsWith(sent) && text.length > sent.length) { put({ t: 'text', d: text.slice(sent.length) }); sent = text; } };
            Promise.resolve().then(() => (structured ? fn.json(body.input, { kind, signal }) : fn(body.input, { kind, signal, onText })))
              .then((v) => end(structured ? { t: 'done', json: v } : (onText({ text: v.text }), { t: 'done', text: v.text })),
                (e) => end({ t: 'error', code: (e && e.code) || 'upstream_error' }));
          },
        });
        return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return json(404, { error: 'not_found' });
    };
  }, [opts, JSON_KINDS, ALL]);
};

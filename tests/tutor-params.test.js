// The tutor's requests to the Claude API (server/src/tutor.js), built for every model it accepts and every task: each
// must be valid on Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5 (shared/model-migration.md). No browser, no database and
// no SDK: params() only builds the request.
const make = (env) => require('../server/src/tutor.js')(Object.assign({ env, LOCAL: false, q: null, need: null, send: null, Fail: class extends Error { constructor(s, c) { super(c); this.status = s; this.code = c; } } }));
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];
const KINDS = ['chat', 'hint', 'explain', 'more', 'ask', 'feedback', 'story'];
const chat = [{ role: 'user', content: 'rules' }, { role: 'assistant', content: 'Ciao!' }, { role: 'user', content: 'Bene' }];
// A schema is closed when every object in it, however deep (in arrays too), allows no other keys and requires all of its own.
const closed = (s) => (s.type !== 'object' || (s.additionalProperties === false && JSON.stringify(Object.keys(s.properties).sort()) === JSON.stringify(s.required.slice().sort()) && Object.values(s.properties).every(closed)))
  && (s.type !== 'array' || closed(s.items));
{ // the check itself: an open object inside an array, or one that leaves a key optional, must fail
  const str = { type: 'string' }, open = { type: 'object', properties: { it: str }, required: ['it'] }, opt = { type: 'object', properties: { it: str, tr: str }, required: ['it'], additionalProperties: false };
  const top = (inner) => ({ type: 'object', properties: { replies: { type: 'array', items: inner } }, required: ['replies'], additionalProperties: false });
  ok(!closed(top(open)) && !closed(top(opt)) && closed(top(Object.assign({}, open, { additionalProperties: false }))), 'closed() must look inside arrays');
}

let pairs = 0;
for (const fallbacks of ['', '0']) for (const model of MODELS) {
  const t = make({ ANTHROPIC_API_KEY: 'test', TUTOR_MODEL: model, TUTOR_MODEL_QUICK: model, TUTOR_FALLBACKS: fallbacks });
  ok(t.on, model + ' should turn the tutor on');
  for (const kind of KINDS) {
    const k = t.KINDS[kind], { p, beta } = t.params(kind, kind === 'chat' ? chat : [{ role: 'user', content: 'x' }]), at = model + ' ' + kind + (fallbacks ? ' (fallbacks off)' : '') + ': ';
    if (!fallbacks) pairs++;
    ok(k && p.model === model && p.max_tokens === k.max && p.system === t.SYSTEM && Array.isArray(p.messages), at + 'model, max_tokens, system and messages');
    for (const f of ['thinking', 'temperature', 'top_p', 'top_k', 'tools', 'tool_choice', 'metadata', 'cache_control', 'stream'])
      ok(!(f in p), at + f + ' must not be sent');
    ok(p.messages[p.messages.length - 1].role === 'user', at + 'ends with the learner (no prefill)');
    ok(p.output_config && ['low', 'medium'].includes(p.output_config.effort), at + 'effort is always sent: ' + JSON.stringify(p.output_config));
    ok(!!p.output_config.format === !!k.schema && (!k.schema || (p.output_config.format.type === 'json_schema' && closed(p.output_config.format.schema))), at + 'a JSON task, and only that, has a closed schema');
    const want = !fallbacks && model !== 'claude-haiku-5-5';
    ok(beta === want && (want ? p.fallbacks === 'default' && JSON.stringify(p.betas) === '["server-side-fallback-2026-07-01"]' : !('fallbacks' in p) && !('betas' in p)),
      at + (want ? 'fallbacks "default" with the beta' : 'no fallbacks and no beta') + ': ' + JSON.stringify({ beta, fallbacks: p.fallbacks, betas: p.betas }));
  }
}
ok(pairs === 21, 'all 21 model and task pairs are built, got ' + pairs);

// The tiers: chat, hint and explain on the quick model, the rest on the main one. Both default to Sonnet 5.5.
{
  const t = make({ ANTHROPIC_API_KEY: 'test', TUTOR_MODEL: 'claude-sonnet-5-5', TUTOR_MODEL_QUICK: 'claude-haiku-5-5' });
  const tiers = KINDS.map((k) => k + ':' + t.params(k, [{ role: 'user', content: 'x' }]).p.model.split('-')[1]).join(' ');
  ok(tiers === 'chat:haiku hint:haiku explain:haiku more:sonnet ask:sonnet feedback:sonnet story:sonnet', 'tiers: ' + tiers);
  const d = make({ ANTHROPIC_API_KEY: 'test' });
  ok(d.models.join() === 'claude-sonnet-5-5,claude-sonnet-5-5', 'both settings default to claude-sonnet-5-5: ' + d.models);
  ok(JSON.stringify(t.SERVED.slice().sort()) === JSON.stringify(KINDS.slice().sort()), 'this server answers every task: ' + JSON.stringify(t.SERVED));
}
// An unknown model name, or no key, leaves the tutor off (logged, never sent).
{
  const log = console.error; let said = ''; console.error = (...a) => { said += a.join(' '); };
  ok(!make({ ANTHROPIC_API_KEY: 'test', TUTOR_MODEL: 'claude-opus-5-5-20260101' }).on && /TUTOR_MODEL/.test(said), 'a date-suffixed or unknown model turns the tutor off with a logged error');
  ok(!make({ ANTHROPIC_API_KEY: 'test', TUTOR_MODEL_QUICK: 'gpt-5' }).on, 'an unknown quick model turns the tutor off');
  console.error = log;
  ok(!make({}).on && !make({ ANTHROPIC_API_KEY: '' }).on, 'no key, no tutor');
  const say = console.log; console.log = () => {};
  ok(!make({ ANTHROPIC_API_KEY: 'test', TUTOR_DAILY_USD: '0' }).on && !make({ ANTHROPIC_API_KEY: 'test', TUTOR_MONTHLY_USD: '0' }).on, '0 in either limit switches the tutor off');
  console.log = say;
}
// The input checks: a conversation alternates, starts and ends with the learner, and stays within its caps.
{
  const t = make({ ANTHROPIC_API_KEY: 'test' }), k = t.KINDS.chat;
  const code = (input, kind) => { try { t.shape(t.KINDS[kind || 'chat'], input); return 'ok'; } catch (e) { return e.status + ' ' + e.code; } };
  ok(code(chat) === 'ok', 'a normal conversation passes');
  ok(code(chat.concat([{ role: 'assistant', content: 'prefill' }])) === '400 bad_input', 'a final assistant turn is refused');
  ok(code([{ role: 'assistant', content: 'x' }, { role: 'user', content: 'y' }]) === '400 bad_input', 'a conversation starts with the learner');
  ok(code([{ role: 'user', content: 'a' }, { role: 'user', content: 'b' }]) === '400 bad_input', 'turns alternate');
  ok(code([{ role: 'user', content: 5 }]) === '400 bad_input' && code('text') === '400 bad_input' && code([]) === '400 bad_input', 'content must be text, in a list');
  ok(code([{ role: 'user', content: 'x'.repeat(k.first + 1) }]) === '413 too_long', 'an oversize first message is refused');
  ok(code(Array.from({ length: k.turns + 2 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'x' })).slice(0, k.turns + 1)) === '413 too_long', 'too many turns are refused');
  const longOnes = [{ role: 'user', content: 'r' }].concat(Array.from({ length: 12 }, () => [{ role: 'assistant', content: 'a'.repeat(3500) }, { role: 'user', content: 'u'.repeat(1000) }]).flat());
  ok(code(longOnes) === '413 too_long', 'the total is capped');
  ok(code('Una domanda', 'ask') === 'ok' && code('x'.repeat(2501), 'ask') === '413 too_long' && code(['x'], 'ask') === '400 bad_input', 'a one-prompt task takes one string within its cap');
}
// A parsed reply must make sense before it goes to the browser.
{
  const t = make({ ANTHROPIC_API_KEY: 'test' });
  const fb = { corrected: 'Sono andata.', fixes: ['x'], strengths: 'Good.', score: 14 };
  ok(t.fits('feedback', fb), 'a whole feedback reply fits');
  for (const [bad, why] of [[{ score: 25 }, 'a mark over 20'], [{ score: -1 }, 'a negative mark'], [{ score: '14' }, 'a mark as text'], [{ score: undefined }, 'no mark'], [{ fixes: 'x' }, 'fixes not a list'], [{ corrected: null }, 'no corrected text']])
    ok(!t.fits('feedback', Object.assign({}, fb, bad)), 'feedback with ' + why + ' is refused');
  const pair = { it: 'Ciao.', tr: 'Hi.' };
  ok(t.fits('hint', { replies: [pair] }) && !t.fits('hint', { replies: [] }) && !t.fits('hint', { replies: [{ it: '', tr: 'x' }] }) && !t.fits('hint', [pair]), 'hint: at least one reply with Italian in it, in the object');
  const st = { title: 'T', sentences: [pair], questions: [{ q: 'Q?', options: ['a', 'b', 'c'], a: 2 }] };
  ok(t.fits('story', st), 'a whole story fits');
  ok(!t.fits('story', Object.assign({}, st, { questions: [{ q: 'Q?', options: ['a', 'b'], a: 2 }] })) && !t.fits('story', Object.assign({}, st, { sentences: [] })) && !t.fits('story', Object.assign({}, st, { questions: [{ q: 'Q?', options: ['a'], a: 0 }] })),
    'a story whose key is not an option, with no sentences, or with one option is refused');
}
console.log('ERRORS ' + JSON.stringify(errs));

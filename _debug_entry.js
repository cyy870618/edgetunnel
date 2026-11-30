import worker from './_worker.js';

export default {
  async fetch(request, env, ctx) {
    try {
      return await worker.fetch(request, env, ctx);
    } catch (e) {
      return new Response('DEBUG ERROR: ' + (e && (e.stack || e.message) || String(e)), { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  }
};

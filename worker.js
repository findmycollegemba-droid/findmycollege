/**
 * Cloudflare Workers Entrypoint (Static Assets + API & Redirects)
 * Handles /api/* endpoints directly so POST requests never hit static assets (405),
 * and delegates non-asset fallback routes to the Pages Middleware handler.
 */

import { onRequestPost as scanCatPost, onRequestOptions as scanCatOptions } from './functions/api/scan-cat-response.js';
import { onRequest as pagesMiddleware } from './functions/[[path]].js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const normalizedPath = url.pathname.toLowerCase().replace(/\/+$/, '') || '/';

    if (normalizedPath === '/api/scan-cat-response') {
      if (request.method === 'OPTIONS') {
        return scanCatOptions({ request, env, ctx });
      }
      if (request.method === 'POST') {
        return scanCatPost({ request, env, ctx });
      }
      return new Response(
        JSON.stringify({
          success: false,
          error: `Method ${request.method} not allowed. Use POST.`
        }),
        {
          status: 405,
          headers: {
            'Content-Type': 'application/json',
            'Allow': 'POST, OPTIONS',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
          }
        }
      );
    }

    return pagesMiddleware({
      request,
      env,
      ctx,
      next: () => (env && env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not Found', { status: 404 }))
    });
  }
};

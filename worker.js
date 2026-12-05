/**
 * Cloudflare Workers Entrypoint (Static Assets + API & Redirects)
 * Handles /api/* endpoints directly so POST requests never hit static assets (405),
 * and delegates non-asset fallback routes to the Pages Middleware handler.
 */

import { onRequestPost as scanCatPost, onRequestOptions as scanCatOptions } from './functions/api/scan-cat-response.js';
import { onRequestPost as scanXatPost, onRequestOptions as scanXatOptions } from './functions/api/scan-xat-response.js';
import { onRequestPost as scanCmatPost, onRequestOptions as scanCmatOptions } from './functions/api/scan-cmat-response.js';
import { onRequest as pagesMiddleware } from './functions/[[path]].js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const normalizedPath = url.pathname.toLowerCase().replace(/\/+$/, '') || '/';

    if (
      normalizedPath === '/api/scan-cat-response' ||
      normalizedPath === '/api/scan-xat-response' ||
      normalizedPath === '/api/scan-cmat-response'
    ) {
      const handleOptions = normalizedPath === '/api/scan-xat-response'
        ? scanXatOptions
        : (normalizedPath === '/api/scan-cmat-response' ? scanCmatOptions : scanCatOptions);
      const handlePost = normalizedPath === '/api/scan-xat-response'
        ? scanXatPost
        : (normalizedPath === '/api/scan-cmat-response' ? scanCmatPost : scanCatPost);
      if (request.method === 'OPTIONS') {
        return handleOptions({ request, env, ctx });
      }
      if (request.method === 'POST') {
        return handlePost({ request, env, ctx });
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

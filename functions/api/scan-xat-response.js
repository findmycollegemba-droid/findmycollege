/**
 * Cloudflare Pages Function: /api/scan-xat-response
 * Fetches and parses official XAT candidate response sheets from cdn.digialm.com / xatonline.in
 * Bypasses client-side browser CORS limitations.
 */

import { parseXATResponseSheetHTML } from '../../src/utils/calculators.js';

export async function onRequestPost(context) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  try {
    const body = await context.request.json().catch(() => ({}));
    const rawUrl = (body.url || '').trim();

    if (!rawUrl) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Missing URL parameter. Please provide a valid XAT response sheet URL.'
      }), { status: 400, headers });
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid URL format. Please paste the full response sheet link copied from cdn.digialm.com or xatonline.in.'
      }), { status: 400, headers });
    }

    const allowedHosts = [
      'cdn.digialm.com',
      'xatonline.in',
      'www.xatonline.in',
      'g01.digialm.com',
      'g06.digialm.com',
      'g21.digialm.com',
      'digialm.com',
      'tcsion.com',
      'www.tcsion.com'
    ];

    const isAllowedHost = allowedHosts.some(host =>
      parsedUrl.hostname === host || parsedUrl.hostname.endsWith('.' + host)
    );

    if (!isAllowedHost) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Security Warning: Only official XAT response sheet links from cdn.digialm.com or xatonline.in are supported.'
      }), { status: 400, headers });
    }

    const response = await fetch(rawUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });

    if (!response.ok) {
      return new Response(JSON.stringify({
        success: false,
        error: `Could not retrieve XAT response sheet (HTTP ${response.status}). Please check your link or upload/paste the raw HTML source code directly.`
      }), { status: 502, headers });
    }

    const htmlContent = await response.text();
    if (!htmlContent || htmlContent.length < 500) {
      return new Response(JSON.stringify({
        success: false,
        error: 'The retrieved XAT response sheet was empty or incomplete. Please paste the page source code directly.'
      }), { status: 422, headers });
    }

    const parsed = parseXATResponseSheetHTML(htmlContent);

    if (parsed.totalParsedQuestions === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'No XAT questions could be detected in this link. Ensure the response sheet URL has not expired or upload the saved HTML file directly.'
      }), { status: 422, headers });
    }

    if (!parsed.hasAnswerKey) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Questions were detected, but the official XAT answer key (rightAns) is not present in this response sheet yet.'
      }), { status: 422, headers });
    }

    return new Response(JSON.stringify({
      success: true,
      candidateName: parsed.candidateName,
      rollNumber: parsed.rollNumber,
      testDate: parsed.testDate,
      valr: parsed.valr,
      dm: parsed.dm,
      qadi: parsed.qadi,
      gk: parsed.gk,
      questions: parsed.questions,
      totalParsedQuestions: parsed.totalParsedQuestions,
      hasAnswerKey: true
    }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({
      success: false,
      error: `Internal parsing error: ${err.message}`
    }), { status: 500, headers });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

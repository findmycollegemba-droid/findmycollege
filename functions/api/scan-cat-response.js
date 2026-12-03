/**
 * Cloudflare Pages Function: /api/scan-cat-response
 * Fetches and parses official CAT candidate response sheets from cdn.digialm.com / iimcat.ac.in
 * Bypasses client-side browser CORS limitations.
 */

import { parseResponseSheetHTML } from '../../src/utils/calculators.js';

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
        error: 'Missing URL parameter. Please provide a valid response sheet URL.'
      }), { status: 400, headers });
    }

    // SSRF Security Protection: Only allow trusted Digialm & IIM CAT assessment domains
    let parsedUrl;
    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid URL format. Please paste the full link copied from cdn.digialm.com.'
      }), { status: 400, headers });
    }

    const allowedHosts = [
      'cdn.digialm.com',
      'iimcat.ac.in',
      'www.iimcat.ac.in',
      'g01.digialm.com',
      'g06.digialm.com',
      'g21.digialm.com',
      'tcsion.com',
      'www.tcsion.com'
    ];

    const isAllowedHost = allowedHosts.some(host => 
      parsedUrl.hostname === host || parsedUrl.hostname.endsWith('.' + host)
    );

    if (!isAllowedHost) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Security Warning: Only official response sheet links from cdn.digialm.com or iimcat.ac.in are supported.'
      }), { status: 400, headers });
    }

    // Fetch response sheet from Digialm CDN
    const response = await fetch(rawUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });

    if (!response.ok) {
      return new Response(JSON.stringify({
        success: false,
        error: `Could not retrieve response sheet (HTTP ${response.status}). Please check your URL or paste the raw HTML source code directly.`
      }), { status: 502, headers });
    }

    const htmlContent = await response.text();

    if (!htmlContent || htmlContent.length < 500) {
      return new Response(JSON.stringify({
        success: false,
        error: 'The retrieved response sheet was empty or incomplete. Please paste the page source code directly.'
      }), { status: 422, headers });
    }

    const parsed = parseResponseSheetHTML(htmlContent);

    if (parsed.totalParsedQuestions === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'No CAT questions could be detected in this link. Ensure the response sheet URL has not expired or upload/paste the raw HTML source directly.'
      }), { status: 422, headers });
    }

    if (!parsed.hasAnswerKey) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Questions were detected, but the official answer key (rightAns) is not present in this response sheet yet.'
      }), { status: 422, headers });
    }

    // Calculate Scores with Official +3 / -1 / 0 Marking Scheme
    const varcRaw = (parsed.varc.correctMcq * 3) - (parsed.varc.wrongMcq * 1) + (parsed.varc.correctTita * 3);
    const dilrRaw = (parsed.dilr.correctMcq * 3) - (parsed.dilr.wrongMcq * 1) + (parsed.dilr.correctTita * 3);
    const qaRaw = (parsed.qa.correctMcq * 3) - (parsed.qa.wrongMcq * 1) + (parsed.qa.correctTita * 3);
    const totalRaw = varcRaw + dilrRaw + qaRaw;

    return new Response(JSON.stringify({
      success: true,
      candidateName: parsed.candidateName,
      rollNumber: parsed.rollNumber,
      testDate: parsed.testDate,
      testTime: parsed.testTime,
      slot: parsed.slot,
      varc: parsed.varc,
      dilr: parsed.dilr,
      qa: parsed.qa,
      questions: parsed.questions,
      varcRaw,
      dilrRaw,
      qaRaw,
      totalRaw,
      totalParsedQuestions: parsed.totalParsedQuestions,
      hasAnswerKey: true,
      unknownTitaCount: parsed.unknownTitaCount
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

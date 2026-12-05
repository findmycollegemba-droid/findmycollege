/**
 * Cloudflare Pages Function: /api/scan-cmat-response
 * Fetches and parses official NTA CMAT 2027 candidate response sheets
 * from exams.nta.ac.in, cmat.nta.nic.in, ntaonline.in, or digialm.com.
 */

import { parseCMATResponseSheetHTML } from '../../src/utils/calculators.js';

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
    const rawHtml = typeof body.html === 'string' ? body.html.trim() : '';

    let htmlContent = rawHtml;

    if (!htmlContent) {
      if (!rawUrl) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Please paste your CMAT 2027 response sheet URL first.'
        }), { status: 400, headers });
      }

      let parsedUrl;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        return new Response(JSON.stringify({
          success: false,
          error: "That doesn't look like a valid URL. Make sure it starts with https:// and comes from nta.ac.in, cmat.nta.nic.in, or digialm.com."
        }), { status: 400, headers });
      }

      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return new Response(JSON.stringify({
          success: false,
          error: 'Please enter a valid web link starting with https:// or http://.'
        }), { status: 400, headers });
      }

      const allowedHosts = [
        'nta.ac.in',
        'nta.nic.in',
        'ntaonline.in',
        'digialm.com',
        'tcsion.com'
      ];

      const hostLower = parsedUrl.hostname.toLowerCase();
      const isAllowedHost = allowedHosts.some(host =>
        hostLower === host || hostLower.endsWith('.' + host)
      );

      if (!isAllowedHost) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Only official NTA CMAT response sheet links from nta.ac.in, cmat.nta.nic.in, ntaonline.in, or digialm.com are supported.'
        }), { status: 400, headers });
      }

      const response = await fetch(parsedUrl.toString(), {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        }
      });

      if (!response.ok) {
        return new Response(JSON.stringify({
          success: false,
          suggestHtmlFallback: true,
          error: `Could not fetch your NTA response sheet directly (HTTP ${response.status}). Try "Upload / Paste HTML" below.`
        }), { status: 502, headers });
      }

      htmlContent = await response.text();
    }

    if (!htmlContent || htmlContent.length < 80) {
      return new Response(JSON.stringify({
        success: false,
        suggestHtmlFallback: true,
        error: 'The retrieved CMAT response sheet was empty or incomplete. Please paste the HTML source code directly.'
      }), { status: 422, headers });
    }

    let parsed;
    try {
      parsed = parseCMATResponseSheetHTML(htmlContent);
    } catch (parseErr) {
      return new Response(JSON.stringify({
        success: false,
        suggestHtmlFallback: true,
        error: parseErr.message
      }), { status: 422, headers });
    }

    if (parsed.totalParsedQuestions === 0) {
      return new Response(JSON.stringify({
        success: false,
        suggestHtmlFallback: true,
        error: 'No CMAT questions could be detected in this link. Ensure the URL has not expired or upload/paste the HTML source.'
      }), { status: 422, headers });
    }

    if (!parsed.hasAnswerKey) {
      return new Response(JSON.stringify({
        success: false,
        suggestHtmlFallback: false,
        error: "This response sheet doesn't include the official NTA answer key yet, so correct/wrong answers cannot be auto-checked. You can enter your marks manually below."
      }), { status: 422, headers });
    }

    return new Response(JSON.stringify({
      success: true,
      candidateName: parsed.candidateName,
      rollNumber: parsed.rollNumber,
      testDate: parsed.testDate,
      detectedShift: parsed.detectedShift,
      sections: parsed.sections,
      qt: parsed.qt,
      lr: parsed.lr,
      lc: parsed.lc,
      ga: parsed.ga,
      ie: parsed.ie,
      questions: parsed.questions,
      totalParsedQuestions: parsed.totalParsedQuestions,
      answeredCount: parsed.answeredCount,
      hasAnswerKey: true
    }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({
      success: false,
      suggestHtmlFallback: true,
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

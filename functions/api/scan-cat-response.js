/**
 * Cloudflare Pages Function: /api/scan-cat-response
 * Fetches and parses official CAT candidate response sheets from cdn.digialm.com / iimcat.ac.in
 * Bypasses client-side browser CORS limitations.
 */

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

    // Parse Candidate Details & Response Sheet Questions using TCS iON / Digialm Parser
    function extractDigialmField(block, labelPattern) {
      const tdRegex = new RegExp(
        labelPattern + '\\s*:?\\s*(?:<\\/[^>]+>\\s*)*<td[^>]*>([\\s\\S]*?)<\\/td>',
        'i'
      );
      const tdMatch = block.match(tdRegex);
      if (tdMatch) {
        return tdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
      }

      const spanRegex = new RegExp(
        labelPattern + '\\s*:?\\s*(?:<\\/[^>]+>\\s*)*<span[^>]*>([\\s\\S]*?)<\\/span>',
        'i'
      );
      const spanMatch = block.match(spanRegex);
      if (spanMatch) {
        return spanMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
      }

      const plainRegex = new RegExp(labelPattern + '\\s*:\\s*([^<\\n\\r]+)', 'i');
      const plainMatch = block.match(plainRegex);
      if (plainMatch) {
        return plainMatch[1].replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
      }

      return '';
    }

    function normalizeMcqOption(raw = '') {
      const cleaned = String(raw).trim().toUpperCase();
      if (/^[1-4]$/.test(cleaned)) return cleaned;
      const map = { A: '1', B: '2', C: '3', D: '4' };
      if (map[cleaned]) return map[cleaned];
      const leading = cleaned.match(/^(?:OPTION\s*)?([1-4A-D])\b/);
      if (leading) return map[leading[1]] || leading[1];
      return '';
    }

    function extractCorrectMcqOption(block) {
      const rightTdMatch = block.match(/<td[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/td>/i);
      if (rightTdMatch) {
        const text = rightTdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
        const numMatch = text.match(/^(?:Ans\.?\s*)?([1-4A-D])(?:\s*[\.\):]|\s|$)/i);
        if (numMatch) return normalizeMcqOption(numMatch[1]);
      }

      const rightTrMatch = block.match(/<tr[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/tr>/i);
      if (rightTrMatch) {
        const text = rightTrMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
        const numMatch = text.match(/\b([1-4A-D])\s*[\.\)]/);
        if (numMatch) return normalizeMcqOption(numMatch[1]);
      }

      const tickTdMatch = block.match(/<td[^>]*>(?:(?!<\/td>)[\s\S])*(?:tick\.png|correct\.png|&#10004;)(?:(?!<\/td>)[\s\S])*<\/td>/i);
      if (tickTdMatch) {
        const text = tickTdMatch[0].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
        const numMatch = text.match(/^(?:Ans\.?\s*)?([1-4A-D])(?:\s*[\.\):]|\s|$)/i);
        if (numMatch) return normalizeMcqOption(numMatch[1]);
      }

      const explicit = extractDigialmField(block, '(?:Correct|Right)\\s*(?:Option|Answer)');
      return normalizeMcqOption(explicit);
    }

    function extractCorrectTitaAnswer(block) {
      const explicit = extractDigialmField(block, '(?:Possible|Correct|Right)\\s*Answer');
      if (explicit) return explicit;

      const rightTdMatch = block.match(/<td[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/td>/i);
      if (rightTdMatch) {
        return rightTdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
      }
      return '';
    }

    function matchesTitaAnswer(givenRaw, expectedRaw) {
      const given = String(givenRaw || '').trim();
      const expected = String(expectedRaw || '').trim();
      if (!given || !expected || /^n\/?a$/i.test(expected) || expected === '--') return null;

      const candidates = expected
        .split(/\s*(?:,|\/|;|\bor\b)\s*/i)
        .map(c => c.trim())
        .filter(Boolean);

      const givenNum = Number(given);
      const isGivenNum = given !== '' && !Number.isNaN(givenNum) && Number.isFinite(givenNum);

      for (const cand of candidates) {
        if (cand.toLowerCase() === given.toLowerCase()) return true;
        const candNum = Number(cand);
        if (isGivenNum && cand !== '' && !Number.isNaN(candNum) && Number.isFinite(candNum)) {
          if (Math.abs(givenNum - candNum) < 1e-6) return true;
        }
      }
      return false;
    }

    function detectSectionFromText(text = '') {
      if (/\bVARC\b|Verbal Ability|Reading Comprehension/i.test(text)) return 'varc';
      if (/\bDILR\b|\bLRDI\b|Data Interpretation|Logical Reasoning/i.test(text)) return 'dilr';
      if (/\bQA\b|Quantitative\s*(?:Aptitude|Ability)/i.test(text)) return 'qa';
      return null;
    }

    let candidateName = 'CAT Aspirant';
    let rollNumber = 'CAT2026';
    let testDate = 'CAT 2026';
    let testTime = '';
    let slot = '1';

    const extractedName = extractDigialmField(htmlContent, 'Candidate\\s*Name');
    if (extractedName) candidateName = extractedName;

    const extractedRoll = extractDigialmField(htmlContent, '(?:Roll|Application|Registration)\\s*(?:Number|No|ID)');
    if (extractedRoll) rollNumber = extractedRoll;

    const extractedDate = extractDigialmField(htmlContent, 'Test\\s*Date');
    if (extractedDate) testDate = extractedDate;

    const extractedTime = extractDigialmField(htmlContent, 'Test\\s*Time');
    if (extractedTime) {
      testTime = extractedTime;
      const timeText = extractedTime.toLowerCase();
      if (timeText.includes('8:30') || timeText.includes('morning') || timeText.includes('slot 1')) slot = '1';
      else if (timeText.includes('12:30') || timeText.includes('afternoon') || timeText.includes('slot 2')) slot = '2';
      else if (timeText.includes('4:30') || timeText.includes('16:30') || timeText.includes('evening') || timeText.includes('slot 3')) slot = '3';
    }

    const sectionsData = {
      varc: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
      dilr: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
      qa:   { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 }
    };

    const hasQuestionPnl = /class="[^"]*question-pnl[^"]*"/i.test(htmlContent);
    const splitPattern = hasQuestionPnl
      ? /(?=<div[^>]*class="[^"]*(?:section-lbl|question-pnl)[^"]*")/i
      : /(?=<div[^>]*class="[^"]*section-lbl[^"]*"|<table[^>]*class="[^"]*questionRowTbl[^"]*")/i;

    const rawBlocks = htmlContent.split(splitPattern);
    let currentSection = 'varc';
    let totalParsedQuestions = 0;
    let answerKeysDetected = 0;
    let unknownTitaCount = 0;

    for (const block of rawBlocks) {
      const secLblMatch = block.match(/<div[^>]*class="[^"]*section-lbl[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
      if (secLblMatch) {
        const detected = detectSectionFromText(secLblMatch[1].replace(/<[^>]+>/g, ' '));
        if (detected) currentSection = detected;
      } else if (/Section\s*:/i.test(block.slice(0, 250))) {
        const detected = detectSectionFromText(block.slice(0, 300).replace(/<[^>]+>/g, ' '));
        if (detected) currentSection = detected;
      }

      if (hasQuestionPnl) {
        const pnlMatches = block.match(/class="[^"]*question-pnl[^"]*"/gi);
        if (pnlMatches && pnlMatches.length > 1) continue;
      }

      const hasQuestionData =
        /Question\s*ID/i.test(block) ||
        /Question\s*Type/i.test(block) ||
        /Chosen\s*Option/i.test(block) ||
        /Given\s*Answer/i.test(block);
      if (!hasQuestionData) continue;

      totalParsedQuestions++;
      sectionsData[currentSection].totalQuestions++;

      const questionType = extractDigialmField(block, 'Question\\s*Type');
      const status = extractDigialmField(block, 'Status');
      const chosenOption = extractDigialmField(block, 'Chosen\\s*Option');
      const givenAnswer = extractDigialmField(block, 'Given\\s*Answer');

      const isTita =
        /^(?:SA|TITA|Non-MCQ|NAT)/i.test(questionType) ||
        (!chosenOption && Boolean(givenAnswer));

      const candidateAns = isTita ? (givenAnswer || chosenOption) : (chosenOption || givenAnswer);
      const isUnattempted =
        !candidateAns ||
        candidateAns === '--' ||
        candidateAns === '-' ||
        /^n\/?a$/i.test(candidateAns) ||
        /^not\s*(?:answered|attempted)/i.test(status);

      if (isUnattempted) {
        if (!isTita && extractCorrectMcqOption(block)) answerKeysDetected++;
        else if (isTita && extractCorrectTitaAnswer(block) && !/^n\/?a$/i.test(extractCorrectTitaAnswer(block))) answerKeysDetected++;
        sectionsData[currentSection].unattempted++;
        continue;
      }

      if (isTita) {
        const expectedTita = extractCorrectTitaAnswer(block);
        const titaResult = matchesTitaAnswer(candidateAns, expectedTita);
        if (titaResult === null) {
          unknownTitaCount++;
          sectionsData[currentSection].wrongTita++;
        } else {
          answerKeysDetected++;
          if (titaResult) sectionsData[currentSection].correctTita++;
          else sectionsData[currentSection].wrongTita++;
        }
      } else {
        const correctOpt = extractCorrectMcqOption(block);
        const chosenOpt = normalizeMcqOption(candidateAns);
        if (correctOpt) answerKeysDetected++;

        if (correctOpt && chosenOpt && chosenOpt === correctOpt) {
          sectionsData[currentSection].correctMcq++;
        } else if (correctOpt && chosenOpt) {
          sectionsData[currentSection].wrongMcq++;
        } else {
          sectionsData[currentSection].unattempted++;
        }
      }
    }

    if (totalParsedQuestions === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'No CAT questions could be detected in this link. Ensure the response sheet URL has not expired or paste the raw HTML source directly.'
      }), { status: 422, headers });
    }

    if (answerKeysDetected === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Questions were detected, but the official answer key (rightAns) is not present in this response sheet yet.'
      }), { status: 422, headers });
    }

    // Calculate Scores with Official +3 / -1 / 0 Marking Scheme
    const varcRaw = (sectionsData.varc.correctMcq * 3) - (sectionsData.varc.wrongMcq * 1) + (sectionsData.varc.correctTita * 3);
    const dilrRaw = (sectionsData.dilr.correctMcq * 3) - (sectionsData.dilr.wrongMcq * 1) + (sectionsData.dilr.correctTita * 3);
    const qaRaw = (sectionsData.qa.correctMcq * 3) - (sectionsData.qa.wrongMcq * 1) + (sectionsData.qa.correctTita * 3);
    const totalRaw = varcRaw + dilrRaw + qaRaw;

    return new Response(JSON.stringify({
      success: true,
      candidateName,
      rollNumber,
      testDate,
      testTime,
      slot,
      varc: sectionsData.varc,
      dilr: sectionsData.dilr,
      qa: sectionsData.qa,
      varcRaw,
      dilrRaw,
      qaRaw,
      totalRaw,
      totalParsedQuestions,
      hasAnswerKey: true,
      unknownTitaCount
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

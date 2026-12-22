// Keep It Local USA — Origin Check (scan.html). Static, no tracking, no network calls except the shared alternatives data.
// GS1 prefix table transcribed from https://www.gs1.org/prefixes (checked 2026-12-21).
// GS1: "GS1 Prefixes do not identify the country of origin for a given product."
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // [from, to, label, kind]  kind: mo = GS1 member organisation (licensing office), restricted, special
  const PREFIXES = [
    [0, 0, 'Restricted circulation numbers within a company', 'restricted'],
    [1, 139, 'GS1 US', 'mo'],
    [200, 299, 'Restricted circulation numbers within a geographic region', 'restricted'],
    [300, 379, 'GS1 France', 'mo'], [380, 380, 'GS1 Bulgaria', 'mo'], [383, 383, 'GS1 Slovenija', 'mo'],
    [385, 385, 'GS1 Croatia', 'mo'], [387, 387, 'GS1 BIH (Bosnia-Herzegovina)', 'mo'], [389, 389, 'GS1 Montenegro', 'mo'],
    [400, 440, 'GS1 Germany', 'mo'], [450, 459, 'GS1 Japan', 'mo'], [460, 469, 'GS1 Russia', 'mo'],
    [470, 470, 'GS1 Kyrgyzstan', 'mo'], [471, 471, 'GS1 Chinese Taipei', 'mo'], [474, 474, 'GS1 Estonia', 'mo'],
    [475, 475, 'GS1 Latvia', 'mo'], [476, 476, 'GS1 Azerbaijan', 'mo'], [477, 477, 'GS1 Lithuania', 'mo'],
    [478, 478, 'GS1 Uzbekistan', 'mo'], [479, 479, 'GS1 Sri Lanka', 'mo'], [480, 480, 'GS1 Philippines', 'mo'],
    [481, 481, 'GS1 Belarus', 'mo'], [482, 482, 'GS1 Ukraine', 'mo'], [483, 483, 'GS1 Turkmenistan', 'mo'],
    [484, 484, 'GS1 Moldova', 'mo'], [485, 485, 'GS1 Armenia', 'mo'], [486, 486, 'GS1 Georgia', 'mo'],
    [487, 487, 'GS1 Kazakstan', 'mo'], [488, 488, 'GS1 Tajikistan', 'mo'], [489, 489, 'GS1 Hong Kong, China', 'mo'],
    [490, 499, 'GS1 Japan', 'mo'], [500, 509, 'GS1 UK', 'mo'], [520, 521, 'GS1 Association Greece', 'mo'],
    [528, 528, 'GS1 Lebanon', 'mo'], [529, 529, 'GS1 Cyprus', 'mo'], [530, 530, 'GS1 Albania', 'mo'],
    [531, 531, 'GS1 Macedonia', 'mo'], [535, 535, 'GS1 Malta', 'mo'], [539, 539, 'GS1 Ireland', 'mo'],
    [540, 549, 'GS1 Belgium & Luxembourg', 'mo'], [560, 560, 'GS1 Portugal', 'mo'], [569, 569, 'GS1 Iceland', 'mo'],
    [570, 579, 'GS1 Denmark', 'mo'], [590, 590, 'GS1 Poland', 'mo'], [594, 594, 'GS1 Romania', 'mo'], [599, 599, 'GS1 Hungary', 'mo'],
    [600, 601, 'GS1 South Africa', 'mo'], [603, 603, 'GS1 Ghana', 'mo'], [604, 604, 'GS1 Senegal', 'mo'],
    [605, 605, 'GS1 Uganda', 'mo'], [606, 606, 'GS1 Angola', 'mo'], [607, 607, 'GS1 Oman', 'mo'],
    [608, 608, 'GS1 Bahrain', 'mo'], [609, 609, 'GS1 Mauritius', 'mo'], [611, 611, 'GS1 Morocco', 'mo'],
    [613, 613, 'GS1 Algeria', 'mo'], [615, 615, 'GS1 Nigeria', 'mo'], [616, 616, 'GS1 Kenya', 'mo'],
    [617, 617, 'GS1 Cameroon', 'mo'], [618, 618, "GS1 Côte d'Ivoire", 'mo'], [619, 619, 'GS1 Tunisia', 'mo'],
    [620, 620, 'GS1 Tanzania', 'mo'], [621, 621, 'GS1 Syria', 'mo'], [622, 622, 'GS1 Egypt', 'mo'],
    [624, 624, 'GS1 Libya', 'mo'], [625, 625, 'GS1 Jordan', 'mo'], [626, 626, 'GS1 Iran', 'mo'],
    [627, 627, 'GS1 Kuwait', 'mo'], [628, 628, 'GS1 Saudi Arabia', 'mo'], [629, 629, 'GS1 Emirates', 'mo'],
    [630, 630, 'GS1 Qatar', 'mo'], [631, 631, 'GS1 Namibia', 'mo'], [632, 632, 'GS1 Rwanda', 'mo'],
    [640, 649, 'GS1 Finland', 'mo'], [680, 681, 'GS1 China', 'mo'], [690, 699, 'GS1 China', 'mo'],
    [700, 709, 'GS1 Norway', 'mo'], [729, 729, 'GS1 Israel', 'mo'], [730, 739, 'GS1 Sweden', 'mo'],
    [740, 740, 'GS1 Guatemala', 'mo'], [741, 741, 'GS1 El Salvador', 'mo'], [742, 742, 'GS1 Honduras', 'mo'],
    [743, 743, 'GS1 Nicaragua', 'mo'], [744, 744, 'GS1 Costa Rica', 'mo'], [745, 745, 'GS1 Panama', 'mo'],
    [746, 746, 'GS1 Republica Dominicana', 'mo'], [750, 750, 'GS1 Mexico', 'mo'], [754, 755, 'GS1 Canada', 'mo'],
    [759, 759, 'GS1 Venezuela', 'mo'], [760, 769, 'GS1 Switzerland', 'mo'], [770, 771, 'GS1 Colombia', 'mo'],
    [773, 773, 'GS1 Uruguay', 'mo'], [775, 775, 'GS1 Peru', 'mo'], [777, 777, 'GS1 Bolivia', 'mo'],
    [778, 779, 'GS1 Argentina', 'mo'], [780, 780, 'GS1 Chile', 'mo'], [784, 784, 'GS1 Paraguay', 'mo'],
    [786, 786, 'GS1 Ecuador', 'mo'], [789, 790, 'GS1 Brasil', 'mo'], [800, 839, 'GS1 Italy', 'mo'],
    [840, 849, 'GS1 Spain', 'mo'], [850, 850, 'GS1 Cuba', 'mo'], [858, 858, 'GS1 Slovakia', 'mo'],
    [859, 859, 'GS1 Czech', 'mo'], [860, 860, 'GS1 Serbia', 'mo'], [865, 865, 'GS1 Mongolia', 'mo'],
    [867, 867, 'GS1 North Korea', 'mo'], [868, 869, 'GS1 Türkiye', 'mo'], [870, 879, 'GS1 Netherlands', 'mo'],
    [880, 881, 'GS1 South Korea', 'mo'], [883, 883, 'GS1 Myanmar', 'mo'], [884, 884, 'GS1 Cambodia', 'mo'],
    [885, 885, 'GS1 Thailand', 'mo'], [887, 887, 'GS1 Laos', 'mo'], [888, 888, 'GS1 Singapore', 'mo'],
    [890, 890, 'GS1 India', 'mo'], [893, 893, 'GS1 Vietnam', 'mo'], [896, 896, 'GS1 Pakistan', 'mo'],
    [899, 899, 'GS1 Indonesia', 'mo'], [900, 919, 'GS1 Austria', 'mo'], [930, 939, 'GS1 Australia', 'mo'],
    [940, 949, 'GS1 New Zealand', 'mo'], [950, 950, 'GS1 Global Office', 'special'],
    [951, 951, 'GS1 Global Office (General Manager Number)', 'special'],
    [952, 952, 'Demonstrations and examples of the GS1 system', 'special'],
    [955, 955, 'GS1 Malaysia', 'mo'], [958, 958, 'GS1 Macau, China', 'mo'],
    [960, 969, 'GS1 Global Office (GTIN-8 allocations)', 'special'],
    [977, 977, 'Serial publications (ISSN)', 'special'], [978, 979, 'Books (ISBN, "Bookland")', 'special'],
    [980, 980, 'Refund receipts', 'special'], [981, 983, 'GS1 coupon identification', 'special'],
    [990, 999, 'GS1 coupon identification', 'special']
  ];
  // 050–059 is "GS1 US reserved for future use": still GS1 US, covered by 1–139 above.

  function checkDigitOK(d) {
    const body = d.slice(0, -1), check = +d.slice(-1);
    let sum = 0;
    for (let i = 0; i < body.length; i++) {
      const fromRight = body.length - 1 - i; // 0 = rightmost body digit, weighted 3
      sum += (+body[i]) * (fromRight % 2 === 0 ? 3 : 1);
    }
    return (10 - (sum % 10)) % 10 === check;
  }

  function decode(raw) {
    const digits = String(raw || '').replace(/[\s-]/g, '');
    if (!digits) return { ok: false, msg: 'Enter the digits printed under the barcode.' };
    if (!/^\d+$/.test(digits)) return { ok: false, msg: 'Use digits only (spaces and hyphens are fine).' };
    if (![8, 12, 13, 14].includes(digits.length)) return { ok: false, msg: 'A barcode number has 8, 12 (UPC-A), 13 (EAN-13) or 14 digits. You entered ' + digits.length + '.' };
    let gtin14 = digits.padStart(14, '0');
    let note = '';
    if (digits.length === 8) {
      // GTIN-8: the prefix is read from the zero-padded 13-digit form.
      note = 'This is an 8-digit (GTIN-8) barcode.';
    } else if (digits.length === 12) {
      note = 'This is a 12-digit UPC-A barcode, which GS1 reads with an implied leading zero.';
    } else if (digits.length === 14) {
      note = 'This is a 14-digit GTIN. The first digit is a packaging indicator, so the prefix is read from the next three digits.';
    }
    const prefix = gtin14.slice(1, 4);
    const p = +prefix;
    const hit = PREFIXES.find(([a, b]) => p >= a && p <= b);
    return { ok: true, digits, prefix, note, hit, checkOK: checkDigitOK(digits), isUS: !!(hit && hit[2] === 'GS1 US') };
  }

  const TRUTH = '<p class="truth-callout"><strong>Read this first:</strong> a barcode prefix only shows which GS1 office licensed the barcode block to the brand. It does <em>not</em> show where the item was manufactured. GS1 says its prefixes "do not identify the country of origin for a given product." Check the printed label instead (see the decoder below). <a href="https://www.gs1.org/prefixes" rel="noopener" target="_blank">GS1 prefix list<span class="visually-hidden"> (opens in new tab)</span></a></p>';

  function showResult(raw) {
    const out = $('#scan-result');
    const r = decode(raw);
    if (!r.ok) { out.innerHTML = '<p class="scan-error">' + esc(r.msg) + '</p>'; return; }
    let who;
    if (r.hit) {
      const [a, b, label, kind] = r.hit;
      who = kind === 'mo' ? 'licensed by <strong>' + esc(label) + '</strong>' : 'in a range GS1 lists as: <strong>' + esc(label) + '</strong>';
    } else {
      who = 'in a range GS1 lists as reserved for future use';
    }
    out.innerHTML = TRUTH +
      '<p>Barcode <strong>' + esc(r.digits) + '</strong>: GS1 prefix <strong>' + esc(r.prefix) + '</strong>, ' + who + '.</p>' +
      (r.note ? '<p class="small">' + esc(r.note) + '</p>' : '') +
      (r.checkOK ? '<p class="small">Check digit: valid.</p>' : '<p class="small scan-error">Check digit: does not match. The number may have been mistyped, so re-check the digits.</p>');
  }

  function setupScanner() {
    const form = $('#scan-form');
    form.addEventListener('submit', (e) => { e.preventDefault(); showResult($('#upc').value); });
    $('#upc').addEventListener('input', () => { if (!$('#upc').value.trim()) $('#scan-result').innerHTML = ''; });

    const camBtn = $('#scan-camera');
    const camNote = $('#camera-note');
    if (!('BarcodeDetector' in window) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      camBtn.hidden = true;
      camNote.textContent = 'Camera scanning is not supported in this browser. Type the digits printed under the barcode instead.';
      return;
    }
    camBtn.hidden = false;
    let stream = null, timer = null;
    const video = $('#scan-video');
    const stop = () => {
      if (timer) { clearInterval(timer); timer = null; }
      if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
      video.hidden = true; video.srcObject = null;
      camBtn.textContent = 'Scan with camera';
    };
    camBtn.addEventListener('click', async () => {
      if (stream) { stop(); return; }
      try {
        const detector = new window.BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'ean_8'] });
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = stream; video.hidden = false; await video.play();
        camBtn.textContent = 'Stop camera';
        camNote.textContent = 'Point the camera at the barcode.';
        timer = setInterval(async () => {
          try {
            const codes = await detector.detect(video);
            if (codes && codes.length) {
              $('#upc').value = codes[0].rawValue;
              showResult(codes[0].rawValue);
              stop();
              camNote.textContent = 'Barcode read.';
            }
          } catch (err) { /* keep trying */ }
        }, 400);
      } catch (err) {
        stop();
        camNote.textContent = 'The camera could not be started. Type the digits printed under the barcode instead.';
      }
    });
    window.addEventListener('pagehide', stop);
  }

  /* ---------- Alternatives search over the shared data ---------- */
  const state = { alternatives: [], categories: [] };
  const approved = (x) => x.review_status === 'approved' && !!x.source_url;
  const catLabel = (id) => (state.categories.find((c) => c.id === id) || { label: id }).label;

  function renderAlts() {
    const q = $('#alt-q').value.trim().toLowerCase();
    const cat = $('#scan-alt-category').value;
    const list = state.alternatives.filter((a) => {
      if (cat && a.category !== cat) return false;
      if (!q) return true;
      return [a.name, a.product_service, a.support_claim, a.support_location, catLabel(a.category)].join(' ').toLowerCase().includes(q);
    });
    $('#scan-alt-count').textContent = list.length + ' ' + (list.length === 1 ? 'company' : 'companies') + ' with U.S.-based support listed';
    const ul = $('#scan-alt-list');
    if (!list.length) { ul.innerHTML = '<li class="empty">No listed company matches. Try a different word or category.</li>'; return; }
    ul.innerHTML = list.map((a) => '<li><article class="alt-card">' +
      '<p class="card-meta">' + esc(catLabel(a.category)) + '</p>' +
      '<h3>' + esc(a.name) + '</h3>' +
      '<p class="alt-service">' + esc(a.product_service) + '</p>' +
      '<p>' + esc(a.support_claim) + '</p>' +
      (a.availability_note ? '<p class="alt-meta">' + esc(a.availability_note) + '</p>' : '') +
      '<p class="alt-meta"><a href="' + esc(a.source_url) + '" rel="noopener" target="_blank">Provider\'s own statement<span class="visually-hidden"> about ' + esc(a.name) + ' (opens in new tab)</span></a></p>' +
      '</article></li>').join('');
  }

  async function loadAlts() {
    try {
      const res = await fetch('./data/alternatives.json');
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      state.categories = data.categories || [];
      state.alternatives = (data.alternatives || []).filter(approved);
      state.categories.forEach((c) => $('#scan-alt-category').add(new Option(c.label, c.id)));
      renderAlts();
    } catch (err) {
      $('#scan-alt-count').textContent = 'Could not load the directory. If you opened this file directly, serve the folder with a local web server.';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupScanner();
    let t;
    $('#alt-q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(renderAlts, 120); });
    $('#scan-alt-category').addEventListener('change', renderAlts);
    loadAlts();
  });

  window.OriginCheck = { decode }; // used by the local review checks
})();

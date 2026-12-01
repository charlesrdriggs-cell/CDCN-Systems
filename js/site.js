/* CDCN FieldOps Systems site script.
   Settings: fill these in when the accounts exist. Leave blank to fall back to email. */
const CDCN = {
  email: 'Charlie.Driggs@CDCN-Systems.com',
  // Calendly event links. When set, every "Schedule a Call" / "free 15-minute call" button opens callUrl,
  // and every "Book a Discovery Session" button opens sessionUrl, in a Calendly popup on the page.
  // Example: 'https://calendly.com/your-name/15min'. Leave blank to keep sending people to the Discovery page.
  callUrl: 'https://calendly.com/charlie-driggs-cdcn-systems/30min',
  sessionUrl: 'https://calendly.com/charlie-driggs-cdcn-systems/90-minute-discovery-call',
  // (older setting, unused)
  bookingUrl: '',
  // Payment link for the $300 session (Stripe Payment Link, Square, QuickBooks). Shows a "Pay $300" button when set.
  paymentUrl: '',
  // Form endpoint (Formspree, Basin, Getform). When set, the form posts here instead of opening an email.
  formEndpoint: '',
  // Newsletter signup URL (Buttondown, Mailchimp or ConvertKit form action). Blank: the Subscribe form emails Charlie instead.
  subscribeUrl: '',
  // HubSpot. hubspotPortalId (your Hub ID) turns on the tracking code. With a form ID set, that form's
  // submissions go straight into HubSpot as contacts. Form fields used: email, firstname, lastname, company, phone, city, message.
  hubspotPortalId: '248216662',
  hubspotRegion: 'na2',          // match your tracking code: js.hs-scripts.com = 'na1', js-na2... = 'na2', js-eu1... = 'eu1'
  hubspotFormId: 'c5488d35-8059-4153-a2a4-8342840b4e67',             // Discovery / call request form
  hubspotSubscribeFormId: '63e68aeb-31be-4d59-9dd0-d6d9d8e17f0b'     // Case Studies subscribe form (email only)
};

/* HubSpot: tracking code and form submissions */
CDCN.hubspotSubmit = async (formId, fields) => {
  const hutk = (document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/) || [])[1];
  const body = { fields: Object.entries(fields).filter(([, v]) => v).map(([name, value]) => ({ name, value: String(value) })),
    context: { pageUri: location.href, pageName: document.title, ...(hutk ? { hutk } : {}) } };
  const rg = CDCN.hubspotRegion || 'na1';
  const hosts = rg === 'na1' ? ['api.hsforms.com'] : [`api-${rg}.hsforms.com`, 'api.hsforms.com'];
  let last;
  for (const host of hosts) {
    try {
      const r = await fetch(`https://${host}/submissions/v3/integration/submit/${CDCN.hubspotPortalId}/${formId}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (r.ok) return;
      last = new Error('HubSpot ' + r.status + ' ' + (await r.text()).slice(0, 300)); console.warn(last.message);
      if (r.status === 400) break;
    } catch (err) { last = err; }
  }
  throw last;
};
if (CDCN.hubspotPortalId) {
  const s = document.createElement('script'); s.id = 'hs-script-loader'; s.async = true; s.defer = true;
  const rg = CDCN.hubspotRegion || 'na1';
  s.src = `https://js${rg === 'na1' ? '' : '-' + rg}.hs-scripts.com/${CDCN.hubspotPortalId}.js`;
  document.head.appendChild(s);
}

{
  /* label stacked table cells for phones */
  for (const c of document.querySelectorAll('.stack td')) {
    let i = 0, p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    const h = c.closest('table').rows[0].cells[i];
    if (h) c.dataset.l = h.textContent;
  }

  for (const y of document.querySelectorAll('[data-year]')) y.textContent = new Date().getFullYear();

  /* hero dispatch board: illustration only */
  const board = document.getElementById('board');
  if (board) {
    const svg = board.querySelector('svg');
    const rows = [
      // [start hour, end hour, type] types: j job, d drive, g open hour, r return visit, rx return visit the fix removes
      ['Truck 1', [[7.5, 9.5, 'j'], [9.5, 10.5, 'd'], [10.5, 12, 'rx'], [12, 13.5, 'g'], [13.5, 15.5, 'j'], [15.5, 17, 'g']]],
      ['Truck 2', [[7.5, 8.5, 'd'], [8.5, 11, 'j'], [11, 12, 'd'], [12, 14.5, 'r'], [14.5, 16.5, 'g']]],
      ['Truck 3', [[7.5, 10, 'g'], [10, 13, 'j'], [13, 14, 'd'], [14, 16.5, 'j']]],
      ['Truck 4', [[7.5, 9, 'j'], [9, 10.5, 'd'], [10.5, 12, 'rx'], [12, 13.5, 'g'], [13.5, 16, 'j']]],
      ['Truck 5', [[7.5, 12.5, 'j'], [12.5, 13.5, 'd'], [13.5, 15, 'g'], [15, 16.5, 'r']]]
    ];
    const W = 640, L = 78, R = 22, top = 26, rh = 46, x0 = 7.5, x1 = 17;
    const X = h => L + (h - x0) / (x1 - x0) * (W - L - R);
    const H = top + rows.length * rh + 6;
    let s = '<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#C9D4E3"/><rect width="3" height="8" fill="#9fb0c6"/></pattern></defs>';
    for (let h = 8; h <= 17; h++) {
      const x = X(h);
      s += `<line x1="${x}" y1="${top - 4}" x2="${x}" y2="${H - 6}" stroke="rgba(255,255,255,.1)"/>`;
      if (h % 2 === 0 || h === 17) s += `<text x="${x}" y="15" fill="#C9D4E3" font-size="12" text-anchor="middle" font-family="Source Sans 3,sans-serif">${h > 12 ? h - 12 + ' pm' : h + (h === 12 ? ' pm' : ' am')}</text>`;
    }
    rows.forEach(([name, segs], i) => {
      const y = top + i * rh + 8, bh = rh - 16;
      s += `<text x="0" y="${y + bh / 2 + 5}" fill="#fff" font-size="14" font-weight="600" font-family="Source Sans 3,sans-serif">${name}</text>`;
      for (const [a, b, t] of segs) {
        const x = X(a) + 1.5, w = X(b) - X(a) - 3;
        if (t === 'j') s += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="5" fill="#fff"/><rect x="${x}" y="${y}" width="4" height="${bh}" rx="2" fill="#C9D4E3"/>`;
        if (t === 'd') s += `<rect class="drv" x="${x}" y="${y + bh / 2 - 4}" width="${w}" height="8" rx="4" fill="#C9D4E3" opacity=".55"/>`;
        if (t === 'r' || t === 'rx') {
          s += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="5" fill="url(#hatch)"/>`;
          if (w > 52) s += `<text x="${x + w / 2}" y="${y + bh / 2 + 4}" text-anchor="middle" fill="#0E2340" font-size="12" font-weight="700" font-family="Source Sans 3,sans-serif">Return</text>`;
          if (t === 'rx') s += `<rect class="add" x="${x}" y="${y}" width="${w}" height="${bh}" rx="5" style="transition-delay:${(i * 0.08).toFixed(2)}s"/>`;
        }
        if (t === 'g') s += `<rect class="gap" x="${x}" y="${y}" width="${w}" height="${bh}" rx="5"/><rect class="add" x="${x}" y="${y}" width="${w}" height="${bh}" rx="5" style="transition-delay:${(i * 0.08).toFixed(2)}s"/>`;
      }
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = s;

    const btns = board.querySelectorAll('.toggle button');
    const ret = board.querySelector('[data-ret]'), jobs = board.querySelector('[data-jobs]'), open = board.querySelector('[data-open]');
    const set = after => {
      board.classList.toggle('after', after);
      btns.forEach(b => b.setAttribute('aria-pressed', String((b.dataset.v === 'after') === after)));
      ret.textContent = after ? '2' : '4';
      jobs.textContent = after ? '8' : '0';
      open.textContent = after ? '0' : '11';
    };
    btns.forEach(b => b.addEventListener('click', () => { set(b.dataset.v === 'after'); clearInterval(auto); }));
    let flip = false, auto = null;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) auto = setInterval(() => { flip = !flip; set(flip); }, 3800);
  }

  /* booking links, shown only when configured */
  for (const a of document.querySelectorAll('[data-link]')) {
    const url = CDCN[a.dataset.link];
    if (url) { a.href = url; a.hidden = false; }
  }

  /* discovery request form */
  const form = document.getElementById('discovery-form');
  if (form) {
    const kind = document.getElementById('f-kind');
    const pick = v => { kind.value = v; };
    for (const a of document.querySelectorAll('[data-pick]')) a.addEventListener('click', () => pick(a.dataset.pick));
    const fromHash = () => {
      if (location.hash === '#call') pick('Free 15-minute intro call');
      if (location.hash === '#session') pick('$300 Discovery Session');
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    const status = document.getElementById('form-status');
    const show = (html, err) => { status.innerHTML = html; status.classList.toggle('err', !!err); status.hidden = false; status.focus(); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      if (fd.get('website_hp')) return;
      fd.delete('website_hp');
      const lines = [];
      for (const el of form.querySelectorAll('[data-q]')) {
        const k = el.dataset.q;
        const vals = fd.getAll(el.name).filter(Boolean);
        if (vals.length && !lines.some(l => l.startsWith(k + ':'))) lines.push(`${k}: ${vals.join(', ')}`);
      }
      const company = fd.get('company') || 'my company';
      if (CDCN.hubspotPortalId && CDCN.hubspotFormId) {
        try {
          const [firstname, ...rest] = String(fd.get('name') || '').trim().split(/\s+/);
          await CDCN.hubspotSubmit(CDCN.hubspotFormId, { email: fd.get('email'), firstname, lastname: rest.join(' '),
            company: fd.get('company'), phone: fd.get('phone'), city: fd.get('town'), message: lines.join('\n') });
          form.reset();
          show('<strong>Got it.</strong> We will reply within one business day to set a time.');
          return;
        } catch (_) { /* fall through */ }
      }
      if (CDCN.formEndpoint) {
        try {
          const r = await fetch(CDCN.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          show('<strong>Got it.</strong> We will reply within one business day to set a time.');
          return;
        } catch (_) { /* fall through to email */ }
      }
      const subject = `${(fd.get('kind') || '').includes('call') ? 'Intro call' : 'Discovery Session'} request: ${company}`;
      const href = `mailto:${CDCN.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      show(`<strong>One more step:</strong> your email app should open with the request filled in. Press send and we will reply within one business day. If nothing opened, email <a href="${href}">${CDCN.email}</a> and paste this:<pre style="white-space:pre-wrap;font:14px/1.5 ui-monospace,Menlo,monospace;margin:10px 0 0">${esc(lines.join('\n'))}</pre>`);
      window.location.href = href;
    });
  }
}

/* rotating hero taglines */
{
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.rot').forEach(g => {
      const tls = g.querySelectorAll('.tl');
      if (tls.length < 2) return;
      let i = 0;
      setInterval(() => { tls[i].classList.remove('on'); i = (i + 1) % tls.length; tls[i].classList.add('on'); }, 4000);
    });
  }
}

/* Calendly: open the call or session booking in a popup */
{
  const map = { call: CDCN.callUrl, session: CDCN.sessionUrl };
  if (map.call || map.session) {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(css);
    const js = document.createElement('script'); js.src = 'https://assets.calendly.com/assets/external/widget.js'; js.async = true; document.head.appendChild(js);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a) return;
      const m = a.getAttribute('href').match(/^(?:discovery\.html)?#(call|session)$/);
      const url = m && map[m[1]]; if (!url) return;
      e.preventDefault();
      if (window.Calendly) window.Calendly.initPopupWidget({ url });
      else window.open(url, '_blank', 'noopener');
    });
  }
}

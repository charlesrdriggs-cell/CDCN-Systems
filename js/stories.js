/* Case Studies page and nav link. Content comes from data/stories.json, edited at /admin.html. */
{
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => /^(https:\/\/|assets\/uploads\/)[^\s"'<>]+$/.test(u || '') ? u : '';
  const fmtDate = d => { try { return d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''; } catch (_) { return d; } };
  /* tiny formatter: blank line = paragraph, "## " heading, "- " list, "![caption](https://image)" on its own line = picture, **bold**, [text](https://link) */
  const inline = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  const md = src => String(src || '').split(/\n\s*\n/).map(b => {
    const lines = b.trim().split('\n');
    const img = lines.length === 1 && lines[0].match(/^!\[([^\]]*)\]\(([^\s)]+)\)$/);
    if (img && safeUrl(img[2])) return `<figure><img src="${esc(safeUrl(img[2]))}" alt="${esc(img[1])}" loading="lazy">${img[1] ? `<figcaption>${esc(img[1])}</figcaption>` : ''}</figure>`;
    if (lines[0].startsWith('## ')) return `<h2>${inline(lines[0].slice(3))}</h2>` + (lines.length > 1 ? `<p>${inline(lines.slice(1).join(' '))}</p>` : '');
    if (lines.every(l => /^\s*-\s+/.test(l))) return '<ul>' + lines.map(l => `<li>${inline(l.replace(/^\s*-\s+/, ''))}</li>`).join('') + '</ul>';
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('');
  const media = m => {
    const src = safeUrl(m.src); if (!src) return '';
    if (m.type === 'video') {
      if (/\.(mp4|webm|mov)$/i.test(src)) return `<video src="${esc(src)}" controls preload="metadata" playsinline></video>`;
      return `<a class="btn btn-ghost" href="${esc(src)}" rel="noopener" style="color:var(--mid)">Watch the video</a>`;
    }
    return `<img src="${esc(src)}" alt="${esc(m.alt || '')}" loading="lazy">`;
  };

  fetch('data/stories.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
    const T = (d.testimonials || []).filter(x => x.published), A = (d.articles || []).filter(x => x.published).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const any = T.length + A.length > 0;
    /* show the nav and footer link only once something is published */
    if (any) {
      const nav = document.querySelector('.nav');
      if (nav && !nav.querySelector('[href="case-studies.html"]')) {
        const a = document.createElement('a'); a.href = 'case-studies.html'; a.textContent = 'Case Studies';
        if (location.pathname.endsWith('case-studies.html')) a.setAttribute('aria-current', 'page');
        const team = nav.querySelector('[href="team.html"]'); nav.insertBefore(a, team);
      }
      const fl = document.getElementById('foot-talk');
      if (fl && !fl.querySelector('[href="case-studies.html"]')) { const li = document.createElement('li'); li.innerHTML = '<a href="case-studies.html">Case studies and articles</a>'; fl.appendChild(li); }
    }
    const page = document.getElementById('stories'); if (!page) return;
    const $ = id => document.getElementById(id);
    $('t-wrap').hidden = !T.length; $('a-wrap').hidden = !A.length; $('soon').hidden = any;
    $('t-list').innerHTML = T.map(t => `<article class="story" id="t-${esc(t.id)}">
      <div class="story-head">${safeUrl(t.logo) ? `<img class="logo" src="${esc(safeUrl(t.logo))}" alt="${esc(t.company)} logo">` : ''}<div><h3>${esc(t.company)}</h3>${t.timeline ? `<p class="small">Timeline: ${esc(t.timeline)}</p>` : ''}</div></div>
      ${t.quote ? `<blockquote>“${esc(t.quote)}”${t.person ? `<cite>${esc(t.person)}</cite>` : ''}</blockquote>` : ''}
      <div class="two" style="gap:24px"><div><h4>The problems they wanted to solve</h4>${md(t.problem)}</div>
      <div><h4>Results</h4><ul class="results">${(t.results || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>${t.resultsNote ? `<p class="small">${esc(t.resultsNote)}</p>` : ''}</div></div>
      ${(t.media || []).length ? `<div class="gallery">${t.media.map(media).join('')}</div>` : ''}
    </article>`).join('');
    const listA = () => $('a-list').innerHTML = A.map(a => `<article class="card">${safeUrl(a.cover) ? `<img src="${esc(safeUrl(a.cover))}" alt="" loading="lazy" class="cover">` : ''}<p class="small">${esc(fmtDate(a.date))}${a.author ? ' · ' + esc(a.author) : ''}</p><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><div class="foot"><a href="#a-${esc(a.id)}" style="margin-left:0">Read the article</a></div></article>`).join('');
    const route = () => {
      const m = location.hash.match(/^#a-([\w-]+)$/), a = m && A.find(x => x.id === m[1]);
      $('reader').hidden = !a; $('index').hidden = !!a;
      if (a) {
        $('reader').innerHTML = `<p><a href="#articles">← All articles</a></p><p class="small">${esc(fmtDate(a.date))}${a.author ? ' · ' + esc(a.author) : ''}</p><h1 style="font-size:clamp(30px,4vw,46px)">${esc(a.title)}</h1>${safeUrl(a.cover) ? `<img src="${esc(safeUrl(a.cover))}" alt="" class="cover" style="margin:22px 0">` : ''}<div class="prose">${md(a.body)}</div>`;
        window.scrollTo(0, 0);
      } else if (location.hash) { const el = document.querySelector(location.hash.replace(/[^#\w-]/g, '')); if (el) el.scrollIntoView(); }
    };
    listA(); route(); window.addEventListener('hashchange', route);
  }).catch(() => {});

  /* subscribe forms */
  for (const f of document.querySelectorAll('.subscribe')) {
    f.addEventListener('submit', e => {
      const email = f.querySelector('input[type=email]');
      if (!email.checkValidity()) { e.preventDefault(); email.reportValidity(); return; }
      if (typeof CDCN !== 'undefined' && CDCN.hubspotPortalId && CDCN.hubspotSubscribeFormId) {
        e.preventDefault();
        const st = f.querySelector('.sub-status');
        CDCN.hubspotSubmit(CDCN.hubspotSubscribeFormId, { email: email.value })
          .then(() => { st.textContent = 'You are subscribed. Thank you.'; email.value = ''; })
          .catch(() => { st.innerHTML = `That did not go through. Please email <a href="mailto:${esc(CDCN.email)}">${esc(CDCN.email)}</a> and we will add you.`; });
        return;
      }
      if (typeof CDCN !== 'undefined' && CDCN.subscribeUrl) { f.action = CDCN.subscribeUrl; f.method = 'post'; f.target = '_blank'; return; }
      e.preventDefault();
      const href = `mailto:${CDCN.email}?subject=${encodeURIComponent('Subscribe me to CDCN case studies and articles')}&body=${encodeURIComponent('Please add ' + email.value + ' to your list.')}`;
      f.querySelector('.sub-status').innerHTML = `Your email app should open with the request. If not, email <a href="${href}">${esc(CDCN.email)}</a>.`;
      location.href = href;
    });
  }
}

/* "What's going on?" guide. Runs entirely in the browser: nothing the visitor types is sent anywhere.
   Matching rules and wording live in RULES below; product names and prices come from data/products.json. */
{
  const box = document.getElementById('guide');
  if (box) {
    const RULES = [
      { id: 'gnarly',
        words: ['gnarly', 'time to fix', 'never have time to fix', 'been meaning', 'on my list', 'for a year', 'for years', 'keeps coming up', 'never get to', 'never got to', 'one thing', 'stubborn', 'headache', 'mess', 'broken', 'workaround', 'by hand every', 'inventory', 'warranty claim', 'rebuild'],
        hear: 'Every shop has one of these: the problem everyone knows about, that keeps sliding to next month because the day job always wins. Carrying it around is its own kind of tiring.',
        leak: 'These are often the best place to start, because the fix is usually clear once someone has the time to dig in. That is exactly what we bring.' },
      { id: 'hoursback',
        words: ['hours a week', 'nights', 'weekend', 'burn', 'exhaust', 'tired', 'bottleneck', 'through me', 'step away', 'vacation', 'no time', 'never have time', 'firefight', 'delegate', 'interrupt', 'everything', 'myself', '60 hours', '65 hours', '70 hours', 'family', 'stress', 'overwhelm'],
        hear: 'It sounds like the business is running you, and every question, decision and fire still lands on your desk. That is exhausting, and it is one of the most common things we hear from owners who have grown fast.',
        leak: 'Usually it is not a work-ethic problem. It is that decisions, approvals and handoffs were never written down, so everything routes back to you.' },
      { id: 'tuneup',
        words: ['callback', 'call back', 'return visit', 'return trip', 'second trip', 'go back', 'came back', 'first time fix', 'first-time fix', 'dispatch', 'drive', 'windshield', 'route', 'truck stock', 'parts', 'utiliz', 'three calls', '3 calls', 'techs', 'technician', 'install quality', 'rework', 'redo', 'warranty', 'board'],
        hear: 'Return trips and a board that falls apart by noon are expensive and demoralizing, for your techs as much as for you. Every second visit is a job you could have booked instead.',
        leak: 'The usual culprits are dispatch rules, what is on the truck, and install steps that live in people’s heads. Those are fixable with your team, without new headcount.' },
      { id: 'app',
        words: ['quote', 'quoting', 'estimate', 'proposal', 'kitchen table', 'replacement', 'install price', 'rebate', 'mass save', 'financing', 'options', 'good better best', 'close rate', 'pricing'],
        hear: 'Building quotes after a full day in the field gets old fast, and it is easy to miss a detail that turns into a change order or a discount later.',
        leak: 'When quoting lives in your head and a spreadsheet, it is slow, it varies by who writes it, and the details that prevent rework get skipped.' },
      { id: 'launch',
        words: ['missed call', 'miss calls', 'voicemail', 'after hours', 'phone', 'online booking', 'book online', 'booking', 'membership', 'maintenance plan', 'tune-up', 'tune up', 'review', 'google', 'pricebook', 'price book', 'flat rate', 'paper', 'forms', 'nobody uses', 'never set up', 'bought it'],
        hear: 'It is frustrating to pay for a tool, or to know exactly which one you need, and still have calls slip through or customers fall off the radar.',
        leak: 'Most of the time the tool is fine. It was never fully set up, the data is messy, or nobody was trained, so the team works around it.' },
      { id: 'stack',
        words: ['software', 'tools', 'apps', 'systems', 'talk to each other', 'double entry', 're-key', 'rekey', 'enter twice', 'spreadsheet', 'subscription', 'licens', 'servicetitan', 'housecall', 'jobber', 'quickbooks', 'integrat', 'crm', 'too many'],
        hear: 'Paying for a pile of software that does not talk to each other is a quiet drain: money every month, and hours of someone retyping the same job.',
        leak: 'Typically a few tools overlap, a couple go unused, and the handoffs between them are done by hand.' }
    ];
    const CHIPS = ['We miss calls after hours', 'Too many return visits', 'Quoting eats my nights', 'Our software doesn’t talk to each other', 'A gnarly problem I never have time to fix', 'I can’t step away from the business', 'My techs only run a few calls a day'];
    const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const $ = s => box.querySelector(s);
    let products = [];
    fetch('data/products.json', { cache: 'no-cache' }).then(r => r.json()).then(d => { products = d.products || []; }).catch(() => {});

    $('.chips').innerHTML = CHIPS.map(c => `<li><button type="button" class="chip">${esc(c)}</button></li>`).join('');
    $('.chips').addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      const ta = $('textarea'); ta.value = ta.value.trim() ? ta.value.trim() + '. ' + b.textContent : b.textContent; ta.focus();
    });

    const score = text => {
      const t = ' ' + text.toLowerCase().replace(/[’']/g, '') + ' ';
      return RULES.map(r => ({ r, s: r.words.reduce((n, w) => n + (t.includes(w.replace(/[’']/g, '')) ? (w.length > 8 ? 2 : 1) : 0), 0) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    };
    const card = (p, label) => p ? `<div class="g-card"><p class="kind">${esc(label)}</p><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p><p class="g-meta"><b>${esc(p.price)}</b> · ${esc(p.duration)}</p><a href="engagements.html#${esc(p.id)}">See what is included</a></div>` : '';

    box.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const text = $('textarea').value.trim(), out = $('.g-out');
      if (text.length < 4) { $('textarea').focus(); return; }
      try { sessionStorage.setItem('cdcn-problem', text); } catch (_) {}
      const hits = score(text), find = id => products.find(p => p.id === id);
      let html;
      if (!hits.length) {
        html = `<p class="g-hear">Thank you for spelling that out. Every shop is a little different, and what you describe deserves a proper look rather than a guess from a web page.</p>
          <p>That is exactly what the Discovery Session is for: we walk one real job with you, from the phone ringing to the money in the bank, and find where the time and money go. Many owners start with <a href="engagements.html#hoursback">Owner Hours Back</a>, because it frees up time for everything else.</p>`;
      } else {
        const top = hits[0].r, second = hits[1] && hits[1].r;
        html = `<p class="g-hear">${esc(top.hear)}</p><p>${esc(top.leak)}</p>
          <div class="g-cards">${card(find(top.id), 'Where we would likely start')}${second ? card(find(second.id), 'Also worth a look') : ''}</div>
          <p class="small">This is a starting point, not a diagnosis. The Discovery Session confirms the right project, with a fixed price and a target for hours back.</p>`;
      }
      out.innerHTML = html + `<div class="ctas"><a class="btn btn-yel" href="discovery.html#session">Book a $300 Discovery Session</a><a class="btn btn-ghost" href="discovery.html#call">Or a free 15-minute call</a></div>
        <p class="quick" style="color:var(--ink)">Got a minute now? Call or text <a href="tel:+16179393038" style="color:var(--mid)!important">617-939-3038</a></p>`;
      out.hidden = false; out.focus();
    });
  }

  /* carry the visitor's words into the Discovery request form */
  const head = document.getElementById('f-headaches');
  if (head && !head.value) { try { const t = sessionStorage.getItem('cdcn-problem'); if (t) head.value = t; } catch (_) {} }
}

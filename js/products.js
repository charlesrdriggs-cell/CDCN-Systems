/* Renders the products from data/products.json. Edit products at /admin.html. */
{
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ul = a => (a && a.length) ? '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '';
  const $ = id => document.getElementById(id);
  const render = list => {
    if ($('home-offers')) $('home-offers').innerHTML = list.map(p => `<article class="card"><h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p>${p.ownerQuote ? `<p class="q">“${esc(p.ownerQuote)}”</p>` : ''}
      <div class="foot"><b>${esc(p.price)}</b><span class="small">${esc(p.duration)}</span><a href="engagements.html#${esc(p.id)}">Details</a></div></article>`).join('');
    if ($('jump')) $('jump').innerHTML = list.map(p => `<a href="#${esc(p.id)}">${esc(p.name)}</a>`).join('') + '<a href="#pricing">How pricing works</a>';
    if ($('route-rows')) {
      $('route-rows').innerHTML = list.filter(p => p.routingSays).map(p => `<tr><td>“${esc(p.routingSays)}”</td><td>${esc(p.routingBehind)}</td><td><a href="#${esc(p.id)}">${esc(p.name)}</a></td></tr>`).join('');
      for (const c of $('route-rows').querySelectorAll('td')) { const h = c.closest('table').rows[0].cells[c.cellIndex]; if (h) c.dataset.l = h.textContent; }
    }
    if ($('offers')) $('offers').innerHTML = list.map((o, i) => `<section class="band offer${i % 2 === 0 ? ' alt' : ''}" id="${esc(o.id)}"><div class="wrap">
  <div class="ohead"><div><div class="kind">${esc(o.category)}</div><h2>${esc(o.name)}</h2></div>
  <div class="pills"><div class="pill"><b>${esc(o.price)}</b>${esc(o.priceNote)}</div><div class="pill"><b>${esc(o.duration)}</b>duration</div>${o.hoursTarget ? `<div class="pill hb"><b>${esc(o.hoursTarget)}</b>owner hours target</div>` : ''}</div></div>
  <p style="font-size:18px;max-width:72ch">${esc(o.description)}</p>${o.priceDetail ? `<p class="small">${esc(o.priceDetail)}</p>` : ''}
  ${o.options && o.options.length ? `<h3 style="margin-top:18px">Pick one</h3><div class="kits">${o.options.map(k => `<div class="kit"><h3>${esc(k.name)}</h3><p>${esc(k.text)}</p></div>`).join('')}</div>` : ''}
  <div class="cols"><div><h3>Scope</h3>${ul(o.scope)}</div><div><h3>What we do</h3>${ul(o.activities)}</div><div><h3>What you keep</h3>${ul(o.deliverables)}</div><div><h3>How we measure it</h3>${ul(o.measures)}</div></div>
</div></section>`).join('');
    if ($('foot-products')) $('foot-products').innerHTML = '<li><a href="discovery.html">Discovery Session</a></li>' + list.map(p => `<li><a href="engagements.html#${esc(p.id)}">${esc(p.name)}</a></li>`).join('');
    if (location.hash && document.querySelector(location.hash.replace(/[^#\w-]/g, ''))) document.querySelector(location.hash.replace(/[^#\w-]/g, '')).scrollIntoView();
  };
  fetch('data/products.json', { cache: 'no-cache' }).then(r => r.json()).then(d => render(d.products || [])).catch(() => {
    const el = $('offers') || $('home-offers');
    if (el) el.innerHTML = '<p>Our project list did not load. Please refresh, or email Charlie.Driggs@CDCN-Systems.com.</p>';
  });
}

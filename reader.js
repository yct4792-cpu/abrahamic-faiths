// 页内维基阅读与照片（改自印度史页）
const wcache = new Map();
const wfetch = async url => { const c = new AbortController(); const t = setTimeout(() => c.abort(), 12000);
  try { const r = await fetch(url, {signal: c.signal}); if (!r.ok) throw new Error(String(r.status)); return await r.json(); } finally { clearTimeout(t); } };
const api = l => `https://${l}.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*`;
const resolveTitle = async (l, q) => {
  const k = 't|' + l + '|' + q; if (wcache.has(k)) return wcache.get(k);
  let j = await wfetch(api(l) + '&action=query&redirects=1&titles=' + enc(q));
  const p = j.query && j.query.pages && j.query.pages[0];
  let title = p && !p.missing && !p.invalid ? p.title : null;
  if (!title) { j = await wfetch(api(l) + '&action=query&list=search&srlimit=1&srsearch=' + enc(q)); title = j.query && j.query.search && j.query.search[0] && j.query.search[0].title; }
  wcache.set(k, title || null); return title || null;
};
const SKIPNS = /^(File|Special|Help|Wikipedia|Category|Template|Portal|Talk|User|Module|Draft|文件|特殊|帮助|分类|模板|主题|讨论|用户)[:：]/i;
const cleanHtml = (html, l) => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,link,meta,iframe,object,embed,form,input,button,noscript,.mw-editsection,.navbox,.vertical-navbox,.sistersitebox,.metadata,.ambox,.mbox-small,sup.reference,.mw-references-wrap,.reflist,.references,.mw-empty-elt,.noprint,.portalbox,.authority-control').forEach(n => n.remove());
  doc.querySelectorAll('*').forEach(n => { for (const a of [...n.attributes]) { const nm = a.name.toLowerCase(); if (nm.startsWith('on') || nm === 'style' || nm === 'srcset' || nm === 'id') n.removeAttribute(a.name); } });
  doc.querySelectorAll('img,figure,picture,video,audio,svg,.thumb,.gallery,.tmulti,.infobox-image,.mw-file-element').forEach(n => n.remove());
  doc.querySelectorAll('a').forEach(a => { const h = a.getAttribute('href') || '';
    let t = ''; try { t = h.startsWith('/wiki/') ? decodeURIComponent(h.slice(6).split('#')[0]).replace(/_/g, ' ') : ''; } catch (e) { t = ''; }
    if (t && !SKIPNS.test(t)) { a.setAttribute('data-wl', l); a.setAttribute('data-wt', t); a.setAttribute('href', '#'); a.setAttribute('class', 'wl'); }
    else if (/^https?:\/\//.test(h)) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer'); }
    else a.removeAttribute('href'); });
  doc.querySelectorAll('table').forEach(t => { const w = doc.createElement('div'); w.className = 'scroll'; t.replaceWith(w); w.appendChild(t); });
  return doc.body.innerHTML;
};
const loadArticle = async (l, q) => {
  const title = await resolveTitle(l, q); if (!title) throw new Error('notfound');
  const k = 'a|' + l + '|' + title; if (wcache.has(k)) return wcache.get(k);
  const j = await wfetch(api(l) + '&action=parse&prop=text&redirects=1&disableeditsection=1&disablelimitreport=1' + (l === 'zh' ? '&variant=zh-cn&uselang=zh-cn' : '') + '&page=' + enc(title));
  if (!j.parse) throw new Error('parse');
  const res = {title: j.parse.title, html: cleanHtml(j.parse.text, l)}; wcache.set(k, res); return res;
};
const BADIMG = /flag|icon|logo|symbol|commons-|wiki|coat of arms|seal of|locator|signature|question|edit-|ambox|crystal|portal|disambig|map|plan|muham|mohamm|mahomet|maome|prophet|miraj|mi'raj|isra and|siyer|siyar|jami|miniature|manuscript|folio|painting|paint|drawing|engraving|illustration|fresco|mosaic|icon of|nama|qisas|falnama|album|محمد/i;
const loadPics = async box => {
  const q = box.dataset.pq, l = 'en';
  try {
    const title = await resolveTitle(l, q); if (!title) { box.remove(); return; }
    const j = await wfetch(api(l) + '&action=query&redirects=1&generator=images&gimlimit=60&prop=imageinfo&iiprop=url|mime|metadata&iiurlwidth=480&titles=' + enc(title));
    const camera = ii => (ii.metadata || []).some(m => m.name === 'Model' || m.name === 'Make');
    const ps = ((j.query && j.query.pages) || []).filter(p => p.imageinfo && /jpeg/.test(p.imageinfo[0].mime) && !BADIMG.test(p.title) && camera(p.imageinfo[0])).slice(0, 8);
    if (!ps.length) { box.remove(); return; }
    box.innerHTML = `<h3>${T('照片（维基共享资源）', 'Photos (Wikimedia Commons)')}</h3><div class="gal">${ps.map(p => { const ii = p.imageinfo[0], cap = p.title.replace(/^(File|文件):/, '').replace(/\.[a-z]+$/i, '').replace(/_/g, ' ');
      return `<button type="button" class="gimg" data-img="${esc(ii.url)}" data-imgt="${esc(cap)}" data-imgp="${esc(ii.descriptionurl)}"><img src="${esc(ii.thumburl)}" alt="${esc(cap)}" loading="lazy"></button>`; }).join('')}</div><p class="small">${T('点照片可放大。版权归各自作者。', 'Tap to enlarge. Each photo belongs to its author.')}</p>`;
    box.querySelectorAll('img').forEach(im => { im.onerror = () => im.parentElement.remove(); });
  } catch (e) { box.remove(); }
};

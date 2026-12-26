const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;
const IN_CLAUDE = /claude|anthropic/i.test(location.hostname) || location.protocol === 'about:' || location.protocol === 'blob:';
const NOW = new Date().getFullYear();

// ===== 语言 =====
let LANG = 'zh';
try { const l = localStorage.getItem('af-lang'); if (['zh', 'bi', 'en'].includes(l)) LANG = l; } catch (e) {}
const T = (zh, en) => LANG === 'en' ? (en ?? zh) : zh;
const P = a => LANG === 'en' ? a[1] : a[0];                       // 单一语言
const N = a => LANG === 'bi' && a[0] !== a[1] ? `${esc(a[0])} <span class="en">${esc(a[1])}</span>` : esc(P(a)); // 标题
const D = a => LANG === 'bi' && a[0] !== a[1] ? `<p>${esc(a[0])}</p><p class="enp">${esc(a[1])}</p>` : `<p>${esc(P(a))}</p>`; // 段落

const FAITH = {j:['犹太教', 'Judaism', '#1d4ed8'], c:['基督教', 'Christianity', '#7c3aed'], i:['回教', 'Islam', '#15803d'], s:['三教共同', 'Shared', '#b45309']};
const fN = k => T(FAITH[k][0], FAITH[k][1]), fC = k => FAITH[k][2];
const ftags = ks => [...ks].map(k => `<span class="ftag" style="--c:${fC(k)}">${esc(fN(k))}</span>`).join('');
const ERAS = {origin:['起初', 'Beginnings'], patriarch:['族长时代', 'Patriarchs'], exodus:['出埃及', 'Exodus'], kings:['王与先知', 'Kings & prophets'], jesus:['耶稣时代', 'Time of Jesus'], muhammad:['穆罕默德时代', 'Time of Muhammad'], end:['末世', 'The end']};
const ERAC = {origin:'#0f766e', patriarch:'#b45309', exodus:'#b8281f', kings:'#9a3412', jesus:'#7c3aed', muhammad:'#15803d', end:'#475569'};

const PP = PEOPLE.map((a, i) => ({i, id: a[0], n: [a[1], a[2]], g: a[3], he: a[4], ar: a[5], j: a[6], c: a[7], m: a[8]}));
const PPi = Object.fromEntries(PP.map(p => [p.id, p]));
const WIKI_EN = {eve:'Eve', seth:'Seth', enoch:'Enoch (ancestor of Noah)', shuaib:'Shuaib', joseph:'Joseph (Genesis)', job:'Job (biblical figure)', lot:'Lot (biblical person)', mary:'Mary, mother of Jesus', zechariah:'Zechariah (New Testament figure)', 'joseph-naz':'Saint Joseph', judas:'Judas Iscariot', michael:'Michael (archangel)', satan:'Satan', dajjal:'Al-Masih ad-Dajjal', hud:'Hud (prophet)', salih:'Salih', pharaoh:'Pharaohs in the Bible', khidr:'Khidr', joshua:'Joshua', saul:'Saul', elisha:'Elisha', sheba:'Queen of Sheba', gabriel:'Gabriel'};
const pQ = p => ({adam:'亚当', salih:'撒立哈', shuaib:'叶忒罗', satan:'撒旦', 'joseph-naz':'圣若瑟', judas:'加略人犹大', dajjal:'敌基督', mary:'马利亚 (耶稣的母亲)'}[p.id] || p.n[0]);
const pQen = p => WIKI_EN[p.id] || p.n[1];
const EV = EVT.map((e, i) => ({i, y: e[0], f: e[1], t: [e[2], e[3]], d: [e[4], e[5]], q: e[6], ap: e[7]}));
const fy = (y, ap) => (ap ? T('约', 'c. ') : '') + (y < 0 ? T('公元前' + -y + '年', -y + ' BC') : T(y + '年', 'AD ' + y));
const ST = STORIES, STi = Object.fromEntries(ST.map(s => [s.id, s]));
const PL = PLACES.map(a => ({id: a[0], f: a[1], n: a[2], lon: a[3], lat: a[4], d: a[5], q: a[6], pic: a[7]}));
const PLi = Object.fromEntries(PL.map(p => [p.id, p]));
const STPLACE = {creation:null, 'abraham-call':'ur', hagar:'mecca', sacrifice:'jerusalem', kaaba:'mecca', jacob:'hebron', joseph:'nile', 'moses-birth':'nile', bush:'sinai', exodus:'nile', sinai:'sinai', 'david-king':'jerusalem', solomon:'jerusalem', exile:'babylon', annunciation:'nazareth', nativity:'bethlehem', crucifixion:'jerusalem', resurrection:'jerusalem', paul:'damascus', revelation:'mecca', night:'jerusalem', hijra:'medina', mecca:'mecca'};

// ===== 链接 =====
const wikiUrl = (l, q) => `https://${l}.wikipedia.org/${l === 'zh' ? 'zh-cn' : 'wiki'}/Special:Search?search=${enc(q)}&go=Go`;
const links = (zh, en) => `<div class="links">
<button type="button" class="rd" data-wl="zh" data-wt="${esc(zh)}">${T('在这里读中文维基', '中文维基 (in page)')}</button>
<button type="button" class="rd" data-wl="en" data-wt="${esc(en)}">${T('在这里读英文维基', 'Read English Wikipedia here')}</button></div>
<div class="links small2"><a class="alt" href="${wikiUrl('zh', zh)}" target="_blank" rel="noopener">中文维基 ↗</a><a class="alt" href="${wikiUrl('en', en)}" target="_blank" rel="noopener">English Wikipedia ↗</a><a class="alt" href="https://www.britannica.com/search?query=${enc(en)}" target="_blank" rel="noopener">${T('大英百科', 'Britannica')} ↗</a></div>`;
const vidBlock = v => IN_CLAUDE
  ? `<div class="vid"><div class="vcap">▶ ${N([v[4], v[2]])}</div><div class="small">${esc(v[3])}</div><a class="btn" href="https://www.youtube.com/watch?v=${esc(v[1])}" target="_blank" rel="noopener">${T('在 YouTube 观看', 'Watch on YouTube')} ↗</a></div>`
  : `<div class="vid"><div class="vcap">▶ ${N([v[4], v[2]])}</div><div class="vbox" data-vid="${esc(v[1])}"><button type="button" class="vplay">${T('点击播放视频', 'Play video')}</button></div><div class="small">${esc(v[3])} · <a href="https://www.youtube.com/watch?v=${esc(v[1])}" target="_blank" rel="noopener">${T('在 YouTube 打开', 'Open on YouTube')} ↗</a></div></div>`;
const picBlock = q => q ? `<div class="pics" data-pq="${esc(q)}"></div>` : '';

// 经文链接
const TANAKH = /^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|(1|2) Samuel|(1|2) Kings|Isaiah|Jeremiah|Ezekiel|Psalms?|Job|Jonah|Ezra|Daniel|Zechariah|Malachi)\b/;
const BIBLE = /^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy|(1|2) Samuel|(1|2) Kings|Job|Jonah|Ezra|Daniel|Psalms?|Isaiah|Matthew|Mark|Luke|John|Acts|Romans|(1|2) Corinthians|Galatians|Hebrews|James|(1|2) Peter|Revelation|Book of (Job|Jonah))\b/;
const clean = s => s.replace(/–/g, '-').replace(/^Book of /, '').trim();
const scripture = (k, en) => {
  const out = [];
  if (k === 'i') {
    const m = en.match(/^Quran (.*)$/);
    if (m) for (let part of m[1].split(';')) { part = part.trim(); const r = part.match(/^(\d+)(?::(\d+)(?:–(\d+))?)?/); if (!r) continue;
      out.push([`${T('古兰经', 'Quran')} ${r[0]}`, `https://quran.com/${r[1]}${r[2] ? '/' + r[2] + (r[3] ? '-' + r[3] : '') : ''}`]); }
    if (/hadith|Bukhari/i.test(en)) out.push([T('圣训（sunnah.com）', 'Hadith (sunnah.com)'), 'https://sunnah.com/']);
  } else {
    for (let part of en.split(';')) { part = clean(part);
      if (k === 'j' && TANAKH.test(part)) { const r = part.match(/^(.*?)(?: (\d+))?(?:\D.*)?$/); const book = part.match(TANAKH)[0]; const ch = part.slice(book.length).match(/\d+/); out.push([part, `https://www.sefaria.org/${book.replace('Psalm ', 'Psalms ').replace(/^Psalm$/, 'Psalms').replace(/ /g, '_')}${ch ? '.' + ch[0] : ''}`]); }
      else if (k === 'c' && BIBLE.test(part)) out.push([part, `https://www.biblegateway.com/passage/?search=${enc(part.replace(/、/g, ','))}&version=CUVMPS`]); }
  }
  return out.slice(0, 5).map(([t, u]) => `<a class="ref" href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('');
};

// ===== 主题 =====
const setTheme = dark => {
  document.documentElement.classList.toggle('dark', dark);
  $('themeBtn').textContent = dark ? T('浅色', 'Light') : T('深色', 'Dark');
  $('themeBtn').setAttribute('aria-pressed', dark);
  try { localStorage.setItem('af-theme', dark ? 'dark' : 'light'); } catch (e) {}
};
let dark0 = false; try { dark0 = localStorage.getItem('af-theme') === 'dark'; } catch (e) {}

// ===== 标签 =====
let VIEWS = [], curView = 'overview';
const show = v => {
  if (!VIEWS.includes(v)) v = 'overview';
  curView = v;
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  for (const b of $('tabs').children) { const on = b.dataset.v === v; b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
  if (v === 'map') drawMap();
  if (v === 'graphs') drawGraph();
};
const applyStatic = () => {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-en]').forEach(el => { if (el.dataset.zh == null) el.dataset.zh = el.textContent; el.textContent = LANG === 'en' ? el.dataset.en : el.dataset.zh; });
  document.querySelectorAll('[data-ph-en]').forEach(el => { if (el.dataset.phZh == null) el.dataset.phZh = el.placeholder; el.placeholder = LANG === 'en' ? el.dataset.phEn : el.dataset.phZh; });
  document.title = T('犹太教·基督教·回教', 'Judaism · Christianity · Islam');
  for (const b of $('langs').children) b.setAttribute('aria-pressed', String(b.dataset.lang === LANG));
};

// ===== 卡片 =====
const sCard = s => `<button type="button" class="dcard" style="--c:${ERAC[s.g]}" data-s="${s.id}"><h4>${N([s.zh, s.en])}</h4><div class="yr">${esc(P(ERAS[s.g]))} ${['j', 'c', 'i'].filter(k => !/^(无|—|Not |No |《古兰经》(中无|未提)|The Quran does not)/.test(P(s[k]))).map(k => `<span class="pip" style="--c:${fC(k)}" title="${esc(fN(k))}"></span>`).join('')}</div><div class="meta ds">${esc(P(s.same)[0] === '—' ? P(s.diff) : P(s.same))}</div></button>`;
const sChip = s => `<button type="button" class="chip" data-s="${s.id}">📖 ${esc(P([s.zh, s.en]))}</button>`;
const hChip = p => `<button type="button" class="chip" data-h="${p.id}">${esc(P(p.n))}</button>`;
const xChip = p => `<button type="button" class="chip" data-x="${p.id}">📍 ${esc(P(p.n))}</button>`;

// ===== 总览 =====
const drawOverview = () => {
  $('faiths').innerHTML = [
    ['j', ['以色列人与独一神立约，以托拉为生活指南。', 'The people Israel in covenant with the one God, living by the Torah.'], ['经典：希伯来圣经、塔木德', 'Scripture: Hebrew Bible, Talmud'], ['起源：传统上溯亚伯拉罕与摩西', 'Origin: Abraham and Moses in tradition']],
    ['c', ['相信耶稣是基督、神子，借他的死与复活得救。', 'Jesus is the Christ, Son of God; salvation through his death and resurrection.'], ['经典：圣经（旧约＋新约）', 'Scripture: Bible (Old and New Testament)'], ['起源：公元1世纪的巴勒斯坦', 'Origin: 1st-century Palestine']],
    ['i', ['归顺独一的安拉，穆罕默德是最后的使者。', 'Submission to the one God; Muhammad is the final messenger.'], ['经典：《古兰经》，以圣训为辅', 'Scripture: the Quran, with Hadith'], ['起源：公元7世纪的阿拉伯半岛', 'Origin: 7th-century Arabia']]
  ].map(([k, a, b, c]) => `<div class="gcard" style="--c:${fC(k)}"><h4>${N([FAITH[k][0], FAITH[k][1]])}</h4>${D(a)}<div class="small">${esc(P(b))}<br>${esc(P(c))}</div></div>`).join('');
  $('stats').innerHTML = `<h3>${T('信徒人数（2020年）', 'Followers (2020)')}</h3><div class="bars">${STATS.map(([k, n, yi, pct]) => `<div class="brow" style="--c:${fC(k)}"><span class="lb">${esc(P(n))}</span><span class="tr"><span class="fl" style="display:block;width:${Math.max(1, yi / 23 * 100)}%"></span></span><span class="v">${pct}%</span></div>`).join('')}</div><p class="small">${T('基督徒约23亿，穆斯林约20亿，犹太人约1480万。来源：皮尤研究中心2025年6月报告。', 'About 2.3 billion Christians, 2.0 billion Muslims and 14.8 million Jews. Source: Pew Research Center, June 2025.')} <a href="https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/" target="_blank" rel="noopener">${T('看报告', 'Report')} ↗</a></p>`;
  $('ovGraph').innerHTML = `<div class="chips">${GRAPHS.map((g, i) => `<button type="button" class="chip" data-gg="${i}">${esc(P([g.zh, g.en]))}</button>`).join('')}</div>`;
  $('ovStories').innerHTML = `<div class="chips">${['adam', 'noah', 'sacrifice', 'joseph', 'exodus', 'david-king', 'annunciation', 'crucifixion', 'revelation', 'endtimes'].map(id => sChip(STi[id])).join('')}</div>`;
};

// ===== 时间轴 =====
let tf = '';
const drawTimeline = () => {
  const a = -2000, b = NOW, x = y => ((y - a) / (b - a) * 100).toFixed(1);
  $('lanes').innerHTML = [['j', -2000, ['传统起点', 'traditional start']], ['c', 30, ['约公元30年', 'c. AD 30']], ['i', 610, ['610年', 'AD 610']]].map(([k, s, l]) => `<div class="lane"><span class="ln">${esc(fN(k))}</span><span class="lt"><span style="left:${x(s)}%;background:${fC(k)}">${esc(P(l))}</span></span></div>`).join('') + `<div class="lane"><span class="ln"></span><span class="lx"><i style="left:0">${fy(a)}</i><i style="left:${x(1)}%">${T('公元元年', 'AD 1')}</i><i style="right:0">${T('今天', 'today')}</i></span></div>`;
  $('tchips').innerHTML = ['', 's', 'j', 'c', 'i'].map(k => `<button type="button" class="chip${k === tf ? ' sel' : ''}" data-tf="${k}" aria-pressed="${k === tf}">${k ? esc(fN(k)) : T('全部', 'All')}</button>`).join('');
  $('evList').innerHTML = EV.filter(e => !tf || e.f === tf).map(e => `<button type="button" class="ev" style="--c:${fC(e.f)}" data-e="${e.i}"><div class="yr">${esc(fy(e.y, e.ap))}<span class="ftag" style="--c:${fC(e.f)}">${esc(fN(e.f))}</span></div><div class="tt">${N(e.t)}</div><div class="ds">${esc(P(e.d))}</div></button>`).join('');
};

// ===== 故事 =====
let se = '';
const drawStories = () => {
  $('schips').innerHTML = ['', ...Object.keys(ERAS)].map(k => `<button type="button" class="chip${k === se ? ' sel' : ''}" data-se="${k}" aria-pressed="${k === se}">${k ? esc(P(ERAS[k])) : T('全部', 'All')}</button>`).join('');
  const q = $('sq').value.trim().toLowerCase();
  const list = ST.filter(s => (!se || s.g === se) && (!q || [s.zh, s.en, ...s.j, ...s.c, ...s.i].join(' ').toLowerCase().includes(q)));
  $('scount').textContent = T(`共 ${list.length} 个故事`, `${list.length} stories`);
  $('storyList').innerHTML = `<div class="dgrid">${list.map(sCard).join('')}</div>`;
};

// ===== 人物 =====
const drawPeople = () => {
  const q = $('pq').value.trim().toLowerCase();
  const hit = p => !q || [p.n[0], p.n[1], p.he, p.ar].join(' ').toLowerCase().includes(q);
  $('peopleList').innerHTML = Object.keys(PGRPS).map(g => { const l = PP.filter(p => p.g === g && hit(p)); return l.length ? `<div class="ghead" style="--c:#134e4a">${N(PGRPS[g])}</div><div class="pgrid">${l.map(p => `<button type="button" class="pcard" style="--c:#134e4a" data-h="${p.id}"><div class="pn">${N(p.n)}</div><div class="pr">${esc(p.ar === '—' ? p.he : p.ar)}</div><div>${[['j', p.j], ['c', p.c], ['i', p.m]].filter(x => x[1]).map(x => `<span class="ftag" style="--c:${fC(x[0])}">${esc(fN(x[0]))}</span>`).join('')}</div></button>`).join('')}</div>` : ''; }).join('') || `<p class="small">${T('没有找到。', 'Nothing found.')}</p>`;
};

// ===== 关系图 =====
let gi = 0;
const EK = {parent:['#57534e', '父母—子女', 'parent → child', ''], spouse:['#be185d', '夫妻', 'married', ''], sibling:['#0f766e', '手足／并列', 'siblings / peers', '6 4'], kin:['#8c6a2f', '亲属／关联', 'related', '2 5'], succ:['#b7791f', '传承', 'passes to', ''], split:['#1d4ed8', '分出', 'branches off', '10 5'], rival:['#b8281f', '分歧／对抗', 'dispute', '8 4']};
const byEn = new Map(PP.map(p => [p.n[1], p]));
const ALIAS = {'John the Baptist':'john', 'Joseph':null, 'Joseph (Genesis)':'joseph', 'Zakariya':'zechariah', 'Imran':null, 'Maryam':'mary', 'Isa':'jesus', 'Yahya':'john', 'Jethro':'shuaib', 'Angel of death':null};
const nodeOf = a => ({id: a[0], n: [a[1], a[2]], s: [a[3], a[4]], x: a[5], y: a[6], k: a[7]});
const linkOf = (n, gid) => {
  if (n.n[1] === 'Joseph') return n.s[1] === 'guardian of Jesus' ? PPi['joseph-naz'] : PPi.joseph;
  if (n.n[1] in ALIAS) return PPi[ALIAS[n.n[1]]] || null;
  return byEn.get(n.n[1]) || null;
};
const nodeAttr = n => { const p = linkOf(n); return p ? `data-h="${p.id}"` : `data-wl="${LANG === 'en' ? 'en' : 'zh'}" data-wt="${esc(LANG === 'en' ? n.n[1] : n.n[0].replace(/（.*?）/g, ''))}"`; };
const drawGraph = () => {
  const g = GRAPHS[gi]; if (!g) return;
  for (const b of $('graphPick').children) { const on = +b.dataset.gi === gi; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); }
  const nodes = g.n.map(nodeOf), CW = 148, CH = 112, BW = 134, BH = 66, mx = Math.max(...nodes.map(n => n.x)) + 1, my = Math.max(...nodes.map(n => n.y)) + 1;
  const W = mx * CW + 10, H = my * CH + 6, pos = {};
  for (const n of nodes) pos[n.id] = {x: 5 + n.x * CW + (CW - BW) / 2, y: 5 + n.y * CH + 8, n};
  const trunc = (s, m) => { let w = 0, o = ''; for (const c of s) { w += /[\u2e80-\uffff]/.test(c) ? 2 : 1.1; if (w > m) return o + '…'; o += c; } return o; };
  let s = `<svg class="gsvg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(P([g.zh, g.en]))}"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="context-stroke"/></marker></defs>`;
  const lab = [];
  for (const [ai, bi, t, zh, en] of g.e) { const a = pos[ai], b = pos[bi]; if (!a || !b) continue; const k = EK[t] || EK.kin;
    let d, lx, ly;
    const down = b.y > a.y, directed = ['succ', 'split', 'rival'].includes(t);
    if (a.y === b.y) { const L = a.x < b.x ? a : b, R = a.x < b.x ? b : a;
      if (R.x - L.x > CW) { const yy = a.y + BH, dip = yy + 22; d = `M${a.x + BW / 2},${yy}C${a.x + BW / 2},${dip} ${b.x + BW / 2},${dip} ${b.x + BW / 2},${yy}`; lx = (a.x + b.x + BW) / 2; ly = dip + 2; }
      else { const yy = a.y + BH / 2; d = a.x < b.x ? `M${a.x + BW},${yy}H${b.x}` : `M${a.x},${yy}H${b.x + BW}`; lx = (L.x + BW + R.x) / 2; ly = yy - 6; } }
    else if (down && ['parent', 'succ', 'split', 'kin'].includes(t)) { const x1 = a.x + BW / 2, y1 = a.y + BH, x2 = b.x + BW / 2, y2 = b.y, ym = y2 - 20; d = `M${x1},${y1}V${ym}H${x2}V${y2}`; lx = x2; ly = ym - 4; }
    else { const x1 = a.x + BW / 2, y1 = a.y + (down ? BH : 0), x2 = b.x + BW / 2, y2 = b.y + (down ? 0 : BH); d = `M${x1},${y1}C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`; lx = (x1 + x2) / 2; ly = (y1 + y2) / 2; }
    s += `<path d="${d}" fill="none" stroke="${k[0]}" stroke-width="${t === 'spouse' ? 3.5 : 2.2}" ${k[3] ? `stroke-dasharray="${k[3]}"` : ''} ${directed ? 'marker-end="url(#ar)"' : ''}/>`;
    const tx = LANG === 'en' ? en : zh; if (tx) lab.push(`<text x="${lx.toFixed(0)}" y="${ly.toFixed(0)}" class="el" text-anchor="middle" fill="${k[0]}" style="fill:${k[0]}">${esc(tx)}</text>`); }
  for (const id in pos) { const {x, y, n} = pos[id];
    s += `<g class="gn" ${nodeAttr(n)} role="button" tabindex="0" aria-label="${esc(P(n.n))}"><title>${esc(P(n.n))} · ${esc(P(n.s))}</title><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="10" class="gbx" style="stroke:${fC(n.k)};stroke-width:2.5"/><text x="${x + BW / 2}" y="${y + 21}" text-anchor="middle" class="nl">${esc(trunc(P(n.n), 17))}</text>${LANG === 'bi' ? `<text x="${x + BW / 2}" y="${y + 38}" text-anchor="middle" class="ns">${esc(trunc(n.n[1], 21))}</text>` : ''}<text x="${x + BW / 2}" y="${y + (LANG === 'bi' ? 55 : 45)}" text-anchor="middle" class="ns">${esc(trunc(P(n.s), 22))}</text></g>`; }
  s += lab.join('') + '</svg>';
  $('graphBox').innerHTML = s;
  { const top = nodes.reduce((a, b) => (b.y < a.y || (b.y === a.y && b.x < a.x) ? b : a)); $('graphBox').scrollLeft = Math.max(0, pos[top.id].x + BW / 2 - $('graphBox').clientWidth / 2); }
  const used = [...new Set(g.e.map(e => e[2]))];
  $('graphInfo').innerHTML = `<h3>${N([g.zh, g.en])}</h3>${D([g.dzh, g.den])}<p class="small">${T('点方框看人物详情；图较宽时可左右滑动。', 'Tap a box for details; swipe sideways on wide charts.')}</p>`;
  $('graphKey').innerHTML = `<div class="legend">${used.map(t => `<span style="--c:${EK[t][0]}">${esc(T(EK[t][1], EK[t][2]))}</span>`).join('')}</div><div class="legend">${['s', 'j', 'c', 'i'].map(k => `<span style="--c:${fC(k)}">${T('框：', 'box: ')}${esc(fN(k))}</span>`).join('')}</div>`;
  const nm = Object.fromEntries(nodes.map(n => [n.id, n]));
  $('graphRows').innerHTML = `<h3>${T('关系列表', 'All relationships')}</h3><div class="scroll"><table><thead><tr><th>${T('甲', 'From')}</th><th>${T('关系', 'Relation')}</th><th>${T('乙', 'To')}</th></tr></thead><tbody>${g.e.map(([a, b, t, zh, en]) => `<tr><td class="name"><button type="button" ${nodeAttr(nm[a])}>${N(nm[a].n)}</button></td><td>${esc((LANG === 'en' ? en : zh) || T(EK[t][1], EK[t][2]))}</td><td class="name"><button type="button" ${nodeAttr(nm[b])}>${N(nm[b].n)}</button></td></tr>`).join('')}</tbody></table></div>`;
};

// ===== 对比 / 经典 / 节日 / 派别 / 关系 =====
const tri = cells => `<div class="tri">${['j', 'c', 'i'].map((k, n) => `<div style="--c:${fC(k)}"><b>${esc(fN(k))}</b>${D(cells[n])}</div>`).join('')}</div>`;
const drawCompare = () => { $('cmp').innerHTML = COMPARE.map(g => `<h3>${N(g.g)}</h3>${g.rows.map(r => `<div class="cmprow"><h4>${N(r[0])}</h4>${tri(r.slice(1))}</div>`).join('')}`).join(''); };
const byFaith = (list, f) => ['j', 'c', 'i'].map(k => `<div class="ghead" style="--c:${fC(k)}">${esc(fN(k))}</div><div class="dgrid">${list.filter(x => x[0] === k).map(f).join('')}</div>`).join('');
const drawBooks = () => { $('books').innerHTML = byFaith(BOOKS, b => { const i = BOOKS.indexOf(b); return `<button type="button" class="dcard" style="--c:${fC(b[0])}" data-b="${i}"><h4>${N(b[1])}</h4><div class="yr">${esc(P(b[3]))}</div><div class="meta">${esc(P(b[4]))}</div></button>`; }); };
const drawFeasts = () => { $('feasts').innerHTML = byFaith(FEASTS, f => `<div class="dcard" style="--c:${fC(f[0])}"><h4>${N(f[1])}</h4><div class="yr">${esc(P(f[2]))}</div><div class="meta">${esc(P(f[3]))}</div>${f[4] && STi[f[4]] ? `<div class="chips">${sChip(STi[f[4]])}</div>` : ''}</div>`); };
const drawSects = () => { $('sects').innerHTML = byFaith(SECTS, x => { const i = SECTS.indexOf(x); return `<button type="button" class="dcard" style="--c:${fC(x[0])}" data-k="${i}"><h4>${N(x[1])}</h4><div class="yr">${esc(P(x[2]))}</div><div class="meta">${esc(P(x[3]))}</div></button>`; }); };
const drawRelations = () => { $('rels').innerHTML = RELATIONS.map(r => `<article class="chart"><h3>${N(r.t)}</h3><div>${ftags(r.a)}</div>${D(r.p)}</article>`).join(''); };
const drawVideos = () => {
  $('videoList').innerHTML = (IN_CLAUDE ? `<div class="note">${T('Claude 预览里不能直接播放视频，请点按钮在 YouTube 打开。视频为英文，可在 YouTube 开字幕。', 'This Claude preview cannot play videos in the page; open them on YouTube.')}</div>` : `<div class="note">${T('视频为英文讲解，可在播放器里开字幕。', 'Turn on captions in the player if needed.')}</div>`) +
    ['j', 'c', 'i', 's'].map(k => `<div class="ghead" style="--c:${fC(k)}">${esc(fN(k))}</div>${MEDIA.filter(v => v[0] === k).map(vidBlock).join('')}`).join('') +
    `<h3>${T('中文讲解（YouTube 搜索）', 'Chinese explainers (YouTube search)')}</h3><div class="links"><a class="alt" href="https://www.youtube.com/results?search_query=${enc('犹太教 基督教 伊斯兰教 亚伯拉罕 讲解')}" target="_blank" rel="noopener">${T('搜索中文视频', 'Search Chinese videos')} ↗</a></div><p class="small">${T('这些搜索结果本页没有看过，内容请自行判断。', 'Search results have not been checked.')}</p>`;
};
const drawSources = () => {
  const SRC = [['Sefaria：希伯来圣经与塔木德原文', 'Sefaria: Tanakh and Talmud', 'https://www.sefaria.org/'], ['Bible Gateway：和合本与多种译本', 'Bible Gateway: many Bible translations', 'https://www.biblegateway.com/'], ['Quran.com：《古兰经》原文与译文', 'Quran.com: Quran with translations', 'https://quran.com/'], ['Sunnah.com：圣训集', 'Sunnah.com: hadith collections', 'https://sunnah.com/'], ['大英百科全书', 'Encyclopaedia Britannica', 'https://www.britannica.com/'], ['皮尤研究中心：全球宗教人口', 'Pew Research: global religious landscape', 'https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/'], ['梵蒂冈：《我们的时代》宣言', 'Vatican: Nostra Aetate', 'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html'], ['Natural Earth 底图（公有领域）', 'Natural Earth base map (public domain)', 'https://www.naturalearthdata.com/']];
  $('srcBody').innerHTML = `<div class="note">${T(`收录：${ST.length} 个故事、${PP.length} 位人物、${GRAPHS.length} 张关系图、${EV.length} 件大事、${PL.length} 处圣地。`, `${ST.length} stories, ${PP.length} figures, ${GRAPHS.length} charts, ${EV.length} events, ${PL.length} places.`)}</div>
<h3>${T('写法', 'How this page is written')}</h3><ul><li>${T('“故事”里三栏写的是各传统自己的说法，不等于本页认定为史实；历史学能确认多少，另在“史学怎么看”说明。', 'The three columns give each tradition’s own account, not a claim of fact; what historians can confirm is stated separately.')}</li><li>${T('每个宗教内部都有不同派别和解释，这里写的是常见说法。', 'Each faith holds many views; common ones are given.')}</li><li>${T('尊重回教传统，本页不放任何先知穆罕默德的画像；页内维基阅读只显示文字，照片只收相机拍摄的实景。', 'No depiction of the Prophet Muhammad appears: the in-page reader shows text only and galleries accept camera photos only.')}</li></ul>
<h3>${T('核对情况', 'What was checked')}</h3><ul><li>${T('信徒人数对照了皮尤2025年报告；视频的标题与网址来自2026年12月的搜索结果，没有逐个看完。', 'Follower figures checked against Pew (2025); video titles and links come from searches in December 2026 and were not watched through.')}</li><li>${T('经文章节、故事内容、年代与人物说明凭通行知识整理，没有逐条对照原文。要引用时请点经文链接核对。', 'Scripture references, story summaries, dates and biographies follow standard knowledge and were not checked line by line. Use the scripture links before quoting.')}</li></ul>
<h3>${T('资料来源与延伸阅读', 'Sources and further reading')}</h3><ul class="srcs">${SRC.map(([z, e, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(T(z, e))} ↗</a></li>`).join('')}</ul>`;
};

// ===== 地图 =====
const MK = MAPK, off = new Set(['exodus', 'paul', 'night']);
let vb = null;
const VW = () => [10 * MK, -46, (49 - 10) * MK, 34];  // 经度10–49、纬度12–46
const PT = (lon, lat) => [lon * MK, -lat];
const svgMap = (view, inner, cls) => `<svg class="map ${cls || ''}" viewBox="${view.map(v => +v.toFixed(2)).join(' ')}" xmlns="http://www.w3.org/2000/svg" role="img">${BASE.map(b => `<path d="${b[2]}" class="land"/>`).join('')}${inner}</svg>`;
const WIDE = [6 * MK, -54, 46 * MK, 42];
const drawMap = () => {
  if (!vb) vb = WIDE.slice();
  const u = vb[2] / 100;
  let s = '';
  for (const [id, n, col, desc, pts] of ROUTES) if (!off.has(id)) s += `<polyline points="${pts.map(p => PT(...p).join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${u * .7}" stroke-linejoin="round" stroke-dasharray="${u * 1.8} ${u}"/>`;
  const placed = [];
  for (const p of PL) { const [x, y] = PT(p.lon, p.lat);
    const clash = placed.some(q => Math.abs(q[0] - x) < u * 11 && Math.abs(q[1] - y) < u * 3.6); if (!clash) placed.push([x, y]);
    s += `<g class="mpin" data-x="${p.id}" role="button" tabindex="0" aria-label="${esc(P(p.n))}"><circle cx="${x}" cy="${y}" r="${u * 2.8}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${u * 1.25}" fill="${p.f.length === 3 ? fC('s') : fC(p.f[0])}" stroke="#fff" stroke-width="${u * .35}"/>${!clash || vb[2] < 16 ? `<text x="${x + u * 1.8}" y="${y + u}" style="font-size:${u * 2.9}px;stroke-width:${u * .8}px" class="mlb">${esc(P(p.n).replace(/（.*?）|／.*| \(.*?\)| \/ .*/g, ''))}</text>` : ''}</g>`; }
  $('mapBox').innerHTML = svgMap(vb, s);
  $('routeChips').innerHTML = ROUTES.map(([id, n, col]) => `<button type="button" class="chip${off.has(id) ? '' : ' sel'}" data-rt="${id}" aria-pressed="${!off.has(id)}"><span class="dot" style="--c:${col}"></span>${esc(P(n))}</button>`).join('');
  $('routeNote').innerHTML = ROUTES.filter(r => !off.has(r[0])).map(r => `<li style="color:${r[2]}"><b>${esc(P(r[1]))}</b>：<span style="color:var(--ink)">${esc(P(r[3]))}</span></li>`).join('');
  $('plList').innerHTML = `<div class="pgrid">${PL.map(p => `<button type="button" class="pcard" style="--c:${p.f.length === 3 ? fC('s') : fC(p.f[0])}" data-x="${p.id}"><div class="pn">${N(p.n)}</div><div>${ftags(p.f)}</div><div class="pd">${esc(P(p.d))}</div></button>`).join('')}</div>`;
};
const zoom = f => { const cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2, w = Math.min(WIDE[2], Math.max(5, vb[2] * f)), h = w * WIDE[3] / WIDE[2]; vb = w === WIDE[2] ? WIDE.slice() : [cx - w / 2, cy - h / 2, w, h]; drawMap(); };
const miniMap = p => { const [x, y] = PT(p.lon, p.lat), w = 26, h = 17; return `<div class="mini">${svgMap([x - w / 2, y - h / 2, w, h], `<circle cx="${x}" cy="${y}" r=".45" fill="var(--red)" stroke="#fff" stroke-width=".15"/><circle cx="${x}" cy="${y}" r="1.3" fill="none" stroke="var(--red)" stroke-width=".15"/>`, 'small')}</div>`; };

// ===== 弹窗 =====
const hist = [];
const modal = () => $('modal'), body = () => $('mbody');
const setHead = (title, c) => { $('mttl').textContent = title; $('shead').style.borderTopColor = c; $('mBack').style.visibility = hist.length < 2 ? 'hidden' : 'visible'; $('mBack').textContent = T('‹ 返回', '‹ Back'); $('mClose').setAttribute('aria-label', T('关闭', 'Close')); };
const nav = (attr, pv, nx, lp, ln) => `<div class="nav2"><button type="button" ${pv == null ? 'disabled' : `${attr}="${pv}"`}>‹ ${lp}</button><button type="button" ${nx == null ? 'disabled' : `${attr}="${nx}"`}>${ln} ›</button></div>`;
const none = t => /^(无|—$|Not |No part|圣经无|希伯来圣经无|《古兰经》(中无|没有|未提)|The Quran does not|基督教经典没有|无经典)/.test(t);
const render = ([type, id]) => {
  let h = '';
  if (type === 's') {
    const s = STi[id], k = ST.indexOf(s), pv = ST[k - 1], nx = ST[k + 1], pl = PLi[STPLACE[id]];
    setHead(P([s.zh, s.en]), ERAC[s.g]);
    h = `<h2>${esc(P([s.zh, s.en]))}</h2>${LANG === 'bi' ? `<div class="en big">${esc(s.en)}</div>` : ''}<div class="sub">${esc(P(ERAS[s.g]))}</div>
<div class="jump">${['j', 'c', 'i'].map(f => `<button type="button" class="chip" data-jump="acc-${f}" style="border-color:${fC(f)}">${esc(fN(f))}</button>`).join('')}<button type="button" class="chip" data-jump="acc-d">${T('异同', 'Compare')}</button></div>
${['j', 'c', 'i'].map(f => `<section class="acc" id="acc-${f}" style="--c:${fC(f)}"><h3>${N([FAITH[f][0] + '的说法', FAITH[f][1]])}</h3>${D(s[f])}<div class="refs"><span class="small">${esc(P(s['r' + f]))}</span><div>${scripture(f, s['r' + f][1])}</div></div></section>`).join('')}
<section id="acc-d">${P(s.same) === '—' ? '' : `<h3>${T('相同之处', 'In common')}</h3>${D(s.same)}`}<h3>${T('不同之处', 'Differences')}</h3>${D(s.diff)}<div class="cn"><div class="cnh">${T('史学怎么看', 'What historians can say')}</div>${D(s.hist)}</div></section>
${s.who.length ? `<h3>${T('相关人物', 'Figures')}</h3><div class="chips">${s.who.map(w => PPi[w]).filter(Boolean).map(hChip).join('')}</div>` : ''}
${pl ? `<h3>${T('相关地点', 'Place')}</h3><div class="chips">${xChip(pl)}</div>` : ''}
${links(s.q, s.qen)}${nav('data-s', pv?.id, nx?.id, T('上一个故事', 'Previous'), T('下一个故事', 'Next'))}`;
  } else if (type === 'h') {
    const p = PPi[id], k = p.i, pv = PP[k - 1], nx = PP[k + 1], sts = ST.filter(s => s.who.includes(id));
    const gs = GRAPHS.map((g, i) => ({g, i})).filter(x => x.g.n.some(a => linkOf(nodeOf(a)) === p));
    setHead(P(p.n), '#134e4a');
    h = `<h2>${esc(P(p.n))}</h2>${LANG === 'bi' ? `<div class="en big">${esc(p.n[1])}</div>` : ''}<div class="sub">${esc(P(PGRPS[p.g]))}</div>
<div class="facts"><div><span>${T('犹太传统称呼', 'Hebrew name')}</span>${esc(p.he)}</div><div><span>${T('回教传统称呼', 'Muslim name')}</span>${esc(p.ar)}</div></div>
${[['j', p.j], ['c', p.c], ['i', p.m]].map(([f, v]) => `<section class="acc" style="--c:${fC(f)}"><h3>${N([FAITH[f][0], FAITH[f][1]])}</h3>${v ? D(v) : `<p class="small">${T('该传统的经典中没有这个人物或没有专门论述。', 'Not found, or not discussed, in this tradition’s scripture.')}</p>`}</section>`).join('')}
${sts.length ? `<h3>${T('相关故事', 'Stories')}（${sts.length}）</h3><div class="chips">${sts.map(sChip).join('')}</div>` : ''}
${gs.length ? `<h3>${T('出现在这些关系图', 'In these charts')}</h3><div class="chips">${gs.map(x => `<button type="button" class="chip" data-gg="${x.i}">${esc(P([x.g.zh, x.g.en]))}</button>`).join('')}</div>` : ''}
${links(pQ(p), pQen(p))}${nav('data-h', pv?.id, nx?.id, T('上一位', 'Previous'), T('下一位', 'Next'))}`;
  } else if (type === 'e') {
    const e = EV[id];
    setHead(P(e.t), fC(e.f));
    h = `<h2>${esc(P(e.t))}</h2><div class="sub">${esc(fy(e.y, e.ap))} ${ftags(e.f)}</div>${D(e.d)}${links(e.t[0].replace(/[（(].*?[）)]|[《》“”]/g, '').split(/[，；]/)[0], e.q)}${nav('data-e', EV[e.i - 1]?.i, EV[e.i + 1]?.i, T('上一件', 'Previous'), T('下一件', 'Next'))}`;
  } else if (type === 'b') {
    const b = BOOKS[id];
    setHead(P(b[1]), fC(b[0]));
    h = `<h2>${N(b[1])}</h2><div class="sub">${ftags(b[0])}</div><div class="facts"><div><span>${T('语言', 'Language')}</span>${esc(P(b[2]))}</div><div><span>${T('成书', 'Date')}</span>${esc(P(b[3]))}</div></div>${D(b[4])}${links(b[1][0].replace(/[《》]| Tanakh/g, '').split('、')[0], b[5])}`;
  } else if (type === 'k') {
    const x = SECTS[id];
    setHead(P(x[1]), fC(x[0]));
    h = `<h2>${N(x[1])}</h2><div class="sub">${ftags(x[0])} ${esc(P(x[2]))}</div>${D(x[3])}${links(x[1][0].replace(/（.*?）/g, '').split('、')[0], x[4])}<div class="chips"><button type="button" class="chip" data-gg="9">${T('看派别分支图', 'See the branch chart')}</button></div>`;
  } else if (type === 'x') {
    const p = PLi[id], sts = ST.filter(s => STPLACE[s.id] === id);
    setHead(P(p.n), '#134e4a');
    h = `<h2>${esc(P(p.n))}</h2><div class="sub">${ftags(p.f)}</div>${miniMap(p)}${D(p.d)}${sts.length ? `<h3>${T('相关故事', 'Stories')}</h3><div class="chips">${sts.map(sChip).join('')}</div>` : ''}${IN_CLAUDE ? '' : picBlock(p.pic)}${links(p.n[0].replace(/（.*?）/g, '').split('／')[0], p.q)}`;
  } else if (type === 'img') {
    setHead(id.t, '#888');
    h = `<div class="bigimg"><img src="${esc(id.u)}" alt="${esc(id.t)}"></div><p>${esc(id.t)}</p><div class="links"><a class="alt" href="${esc(id.p)}" target="_blank" rel="noopener">${T('查看来源、作者与许可', 'Source, author and licence')} ↗</a></div>`;
  } else if (type === 'w') {
    const {l, q} = id;
    setHead(q, '#888');
    const ext = `<div class="links small2"><a class="alt" href="${wikiUrl(l, q)}" target="_blank" rel="noopener">${l === 'zh' ? '在新窗口打开中文维基' : 'Open in a new window'} ↗</a><button type="button" class="alt rd" data-wl="${l === 'zh' ? 'en' : 'zh'}" data-wt="${esc(q)}">${l === 'zh' ? '改读英文维基' : '改读中文维基'}</button></div>`;
    body().innerHTML = `<div class="wloading">${T('正在载入维基百科……', 'Loading Wikipedia…')}</div>`;
    const me = hist[hist.length - 1];
    loadArticle(l, q).then(res => {
      if (hist[hist.length - 1] !== me) return;
      setHead(res.title, '#888');
      body().innerHTML = `<div class="wsrc">${l === 'zh' ? '中文维基百科' : 'English Wikipedia'} · ${esc(res.title)}</div>${ext}<article class="wiki" lang="${l === 'zh' ? 'zh-CN' : 'en'}">${res.html}</article><p class="small">${l === 'zh' ? '内容来自维基百科，按 CC BY-SA 许可使用。页内只显示文字。' : 'Text from Wikipedia, CC BY-SA. Text only here.'}</p>${ext}`;
      body().scrollTop = 0;
    }).catch(() => {
      if (hist[hist.length - 1] !== me) return;
      body().innerHTML = `<div class="note">${IN_CLAUDE ? T('Claude 预览不允许在页面里载入维基百科。请用下面的按钮在新窗口打开。', 'The Claude preview does not allow loading Wikipedia inside the page. Use the button below.') : T('没能载入维基百科（没找到条目、网络被拦截或太慢），请用下面的按钮在新窗口打开。', 'Could not load Wikipedia. Use the button below.')}</div>${ext}`;
    });
    return;
  }
  body().innerHTML = h; body().scrollTop = 0;
  if (!IN_CLAUDE) body().querySelectorAll('.pics[data-pq]').forEach(loadPics);
};
const open = (type, id) => {
  hist.push([type, id]); render(hist[hist.length - 1]);
  if (!modal().classList.contains('on')) { modal().classList.add('on'); document.body.style.overflow = 'hidden'; $('mClose').focus({preventScroll: true}); }
};
const close = () => { modal().classList.remove('on'); hist.length = 0; document.body.style.overflow = ''; };
const KEYS = ['s', 'h', 'e', 'b', 'k', 'x'];
document.addEventListener('click', e => {
  const t = s => e.target.closest(s);
  let b;
  if ((b = t('.vplay'))) { const v = b.closest('.vbox'); v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${enc(v.dataset.vid)}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; return; }
  if ((b = t('[data-jump]'))) { $(b.dataset.jump).scrollIntoView({behavior: 'smooth', block: 'start'}); return; }
  if ((b = t('[data-gg]'))) { close(); gi = +b.dataset.gg; location.hash = 'graphs'; show('graphs'); window.scrollTo({top: 0}); return; }
  if ((b = t('[data-img]'))) { open('img', {u: b.dataset.img, t: b.dataset.imgt, p: b.dataset.imgp}); return; }
  if ((b = t('[data-wt]'))) { e.preventDefault(); open('w', {l: b.dataset.wl || 'zh', q: b.dataset.wt}); return; }
  if ((b = t('[data-gi]'))) { gi = +b.dataset.gi; drawGraph(); return; }
  if ((b = t('[data-tf]'))) { tf = b.dataset.tf; drawTimeline(); return; }
  if ((b = t('[data-se]'))) { se = b.dataset.se; drawStories(); return; }
  if ((b = t('[data-rt]'))) { const id = b.dataset.rt; off.has(id) ? off.delete(id) : off.add(id); drawMap(); return; }
  b = t('[data-s],[data-h],[data-e],[data-b],[data-k],[data-x]'); if (!b) return;
  for (const k of KEYS) if (b.dataset[k] !== undefined) { const v = b.dataset[k]; open(k, ['e', 'b', 'k'].includes(k) ? +v : v); return; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal().classList.contains('on')) close();
  const g = e.target.closest && e.target.closest('.gn,.mpin');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', {bubbles: true})); }
});

// ===== 全部重画 =====
const renderAll = () => {
  applyStatic(); setTheme(document.documentElement.classList.contains('dark'));
  $('graphPick').innerHTML = GRAPHS.map((g, i) => `<button type="button" class="chip" data-gi="${i}">${esc(P([g.zh, g.en]))}</button>`).join('');
  drawOverview(); drawTimeline(); drawStories(); drawPeople(); drawCompare(); drawBooks(); drawFeasts(); drawSects(); drawRelations(); drawVideos(); drawSources();
  show(curView);
  if (modal().classList.contains('on') && hist.length && hist[hist.length - 1][0] !== 'w') render(hist[hist.length - 1]);
};
const init = () => {
  VIEWS = [...$('tabs').children].map(b => b.dataset.v);
  setTheme(dark0);
  $('themeBtn').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; location.hash = b.dataset.v; show(b.dataset.v); window.scrollTo({top: 0}); };
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  $('langs').onclick = e => { const b = e.target.closest('[data-lang]'); if (!b) return; LANG = b.dataset.lang; try { localStorage.setItem('af-lang', LANG); } catch (er) {} renderAll(); };
  $('sq').oninput = drawStories; $('pq').oninput = drawPeople;
  $('zin').onclick = () => zoom(.65); $('zout').onclick = () => zoom(1.55); $('zreset').onclick = () => { vb = null; drawMap(); };
  $('zholy').onclick = () => { vb = [29 * MK, -38, 14 * MK, 14 * MK * WIDE[3] / WIDE[2]]; drawMap(); };
  // 拖动地图
  let drag = null, moved = false;
  $('mapBox').addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, vb.slice()]; moved = false; });
  addEventListener('pointermove', e => { if (!drag) return; const k = drag[2][2] / $('mapBox').clientWidth, dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) < 8) return; moved = true; const svg = $('mapBox').firstElementChild; vb = [drag[2][0] - dx * k, drag[2][1] - dy * k, drag[2][2], drag[2][3]]; svg.setAttribute('viewBox', vb.join(' ')); });
  addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });
  $('mapBox').addEventListener('click', e => { if (moved) { e.stopPropagation(); moved = false; } }, true);
  $('mClose').onclick = close;
  $('mBack').onclick = () => { if (hist.length > 1) { hist.pop(); render(hist[hist.length - 1]); } };
  modal().addEventListener('click', e => { if (e.target === modal()) close(); });
  curView = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
  renderAll();
};
init();

const launcher = $('#launcher'), queryBox = $('#launch-query'), resultsBox = $('#launch-results');
const normalizeQuery = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function renderResults() {
  const entries = [];
  const add = (label, pane, keywords = '', action) => entries.push({label, pane, keywords, action});
  for (const opt of windows.options) if (!['accueil','cv'].includes(opt.value)) add(tr(opt.dataset.name), opt.value, opt.dataset.name + ' ' + desktopEnglish(opt.dataset.name));
  for (const [i, opt] of [...cvLanguage.options].entries()) add('CV · ' + opt.textContent, 'cv', i ? 'cv anglais english resume' : 'cv français french resume', () => {cvLanguage.selectedIndex = i; loadCV();});
  for (const d of document.querySelectorAll('.skill-pane')) add(d.querySelector('summary span').firstChild.textContent.trim(), 'competences', d.querySelector('.tags').textContent + ' ' + d.querySelector('small').textContent, () => { d.open = true; d.querySelector('summary').focus(); });
  for (const card of document.querySelectorAll('.project')) add(card.querySelector('h3').textContent, 'projets', card.textContent, () => {card.focus();card.scrollIntoView({block:'nearest'});});
  resultsBox.replaceChildren();
  const words = normalizeQuery(queryBox.value).trim().split(/\s+/);
  for (const e of entries.filter(e => words.every(w => normalizeQuery(e.label + ' ' + e.keywords).includes(w)))) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = e.label;
    b.onclick = () => { launcher.close(); location.hash = e.pane; navigate(); e.action?.(); }; resultsBox.append(b);
  }
  if (!resultsBox.childElementCount) resultsBox.textContent = tr('Aucun résultat');
}
function openLauncher() { if (!launcher.open) launcher.showModal(); queryBox.value = ''; renderResults(); queryBox.focus(); pauseGame(); }
$('#search-tool').onclick = openLauncher;
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openLauncher(); }
});
queryBox.oninput = renderResults;
launcher.onkeydown = e => {
  const buttons = [...resultsBox.querySelectorAll('button')];
  if (!buttons.length) return;
  if (e.key === 'Enter' && e.target === queryBox) { e.preventDefault(); buttons[0].click(); }
  if (['ArrowDown','ArrowUp'].includes(e.key)) { e.preventDefault(); const i = buttons.indexOf(e.target); buttons[(i < 0 ? (e.key === 'ArrowDown' ? 0 : buttons.length-1) : i + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length].focus(); }
};

function leavePaws() {
  document.querySelectorAll('.paw-trail').forEach(p => p.remove());
  const r = cat.getBoundingClientRect(), dir = r.left > innerWidth / 2 ? -1 : 1;
  for (let i=0; i<5; i++) {
    const paw = document.createElement('span'); paw.className = 'paw-trail'; paw.textContent = '🐾'; paw.setAttribute('aria-hidden','true');
    paw.style.left = clamp(r.left + r.width/2 + dir*i*22, innerWidth-24) + 'px';
    paw.style.top = clamp(r.bottom - 16 - (i%2)*8, innerHeight-25) + 'px';
    paw.style.animationDelay = i*.12 + 's'; document.body.append(paw); setTimeout(() => paw.remove(), 3500);
  }
}
initDesktopLanguage();
navigate();

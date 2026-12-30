// French is the source language. Translate text nodes in place so open cards,
// event listeners, focus and the terminal session survive a language change.
let desktopLocale = 'fr';
const english = new Map(Object.entries({
  'Profil':'Profile','Projets':'Projects','Compétences':'Skills','Parcours':'Education','Jeux':'Games','Afficher le bureau':'Show desktop','Activer les animations':'Enable animations','Bureau de Rayan Belhassen':'Rayan Belhassen’s desktop','Portfolio de Rayan Belhassen':'Rayan Belhassen’s portfolio','Liens et outils':'Links and tools','Changer de fenêtre':'Switch window','Rechercher (Ctrl+K)':'Search (Ctrl+K)','Changer de langue':'Switch language','Mode mosaïque':'Tile windows','Thème sombre':'Dark theme','Passer au thème clair':'Switch to light theme','Passer au thème sombre':'Switch to dark theme','Ranger le bureau':'Reset window positions','Faire miauler le chat et changer les couleurs du bureau':'Pet the cat to change the desktop colours','Miaou !':'Meow!','Rechercher sur le bureau':'Search the desktop','Aucun résultat':'No results','Fermer':'Close','OCaml, CV anglais, contact…':'OCaml, English CV, contact…',
  'Mon CV (PDF)':'My CV (PDF)','Mon CV (PDF) ↗':'My CV (PDF) ↗','Langue du CV':'CV language','Français':'French','Anglais':'English','Ouvrir dans un onglet ↗':'Open in a new tab ↗','Télécharger le PDF ↓':'Download PDF ↓','CV de Rayan Belhassen':'Rayan Belhassen’s CV','CV de Rayan Belhassen au format PDF':'Rayan Belhassen’s CV in PDF format','Université Paris Cité · Informatique':'Université Paris Cité · Computer Science','Étudiant en':'I’m studying for a','Master Langages et Programmation':'Master’s in Languages and Programming',', je m’intéresse particulièrement à la sémantique des langages, à la compilation et à la programmation fonctionnelle. Je maîtrise également la programmation impérative et orientée objet.':'. My main interests are language semantics, compilation and functional programming. I also work with imperative and object-oriented programming.','Mes projets':'My projects',
  'Voir sur GitHub':'View on GitHub','Voir le dépôt universitaire':'View university repository','Dépôt universitaire de CrowdEvac':'CrowdEvac university repository','Programmation système':'Systems programming','Automate cellulaire':'Cellular automaton','Programmation fonctionnelle':'Functional programming','Systèmes et réseaux':'Systems and networks','Objet et concurrence':'Objects and concurrency','Web et données':'Web and data','Outils de développement':'Development tools','Du code source à l’assembleur':'From source code to assembly','Systèmes Unix et réseaux':'Unix systems and networking','Modélisation et concurrence':'Modelling and concurrency','Web et bases de données':'Web and databases','Compilation, tests et débogage':'Building, testing and debugging','Grammaires LL/LR':'LL/LR grammars','OCaml · Récursivité':'OCaml · Recursion','Récursivité':'Recursion','Fonctions d’ordre supérieur':'Higher-order functions','Monades':'Monads','Polymorphisme':'Polymorphism','Généricité':'Generics','Tous les projets →':'All projects →',
  '– aujourd’hui':'– present','Master Langages et Programmation · M2':'Master’s in Languages and Programming · Year 2','Licence Informatique':'Bachelor’s in Computer Science','Parcours Informatique fondamentale':'Foundations of Computer Science track','Certification OCaml':'OCaml certification','GitHub Foundations, Intermediate GitHub Concepts, AI Engineer for Developers Associate et Python Data Associate':'GitHub Foundations, Intermediate GitHub Concepts, AI Engineer for Developers Associate and Python Data Associate','Échangeons':'Get in touch','Une question sur un projet ou une proposition ?':'Have a question about a project or a proposal?','M’écrire':'Email me','Logo d’Université Paris Cité':'Université Paris Cité logo',
  'Jouer':'Play','Record':'Best','Rejouer':'Play again','Reprendre':'Resume','Partie terminée':'Game over','Grille complète !':'Board complete!','En pause. Appuie sur Espace ou sur Reprendre.':'Paused. Press Space or Resume.','Évite les murs et ta queue. Espace pour mettre en pause.':'Avoid the walls and your tail. Press Space to pause.','Haut':'Up','Bas':'Down','Gauche':'Left','Droite':'Right','Jeux : Snake':'Games: Snake','Serpent et trois pommes sur une grille de 16 cases de côté':'Snake and three apples on a 16 by 16 board',
  'Entrée ↵':'Enter ↵','· Aide :':'· Help:','· Complétion : Tab':'· Completion: Tab','Commande':'Command','Terminal du portfolio':'Portfolio terminal','Réduire':'Minimise','Agrandir':'Maximise','Restaurer':'Restore','Réduire le terminal':'Minimise terminal','Agrandir le terminal':'Maximise terminal','Restaurer le terminal':'Restore terminal','Fermer le terminal':'Close terminal','Fermer le jeu':'Close game','Fermer le CV':'Close CV','Fermer le profil':'Close profile','Fermer les projets':'Close projects','Fermer les compétences':'Close skills','Fermer le parcours':'Close education','Fermer le contact':'Close contact',
  'Dossier introuvable.':'Directory not found.','Aucune suggestion.':'No suggestions.','Fichier introuvable. Tape ls pour voir les fichiers.':'File not found. Type ls to list the files.','Commande inconnue. Tape help pour voir les commandes.':'Unknown command. Type help to see the commands.',
  'cd link : entrer dans les raccourcis · ls : les lister\n./instagram : lancer un raccourci · cd .. : revenir':'cd link: enter shortcuts · ls: list shortcuts\n./instagram: run a shortcut · cd ..: go back','snake : jouer · miaou : appeler le chat':'snake: play · miaou: call the cat','ls : fichiers · open <fichier> : ouvrir le CV ou une image\npwd : dossier · whoami : utilisateur\necho : afficher du texte · date : heure locale\nclear : effacer · history : historique · exit : fermer\n↑ ↓ : historique · Maj+Tab : quitter la saisie':'ls: list files · open <file>: open the CV or an image\npwd: directory · whoami: user\necho: print text · date: local time\nclear: clear screen · history: command history · exit: close\n↑ ↓: history · Shift+Tab: leave input'
}));
function desktopEnglish(text) { return english.get(text) ?? text; }
function tr(text) { return desktopLocale === 'en' ? desktopEnglish(text) : text; }

function initDesktopLanguage() {
  const projectCopy = {
    flap:'An OCaml compiler that translates Hopix into x86-64 assembly through several intermediate languages. The repository includes pattern-matching compilation and tests for each stage.',
    fsh:'A Unix shell written in C with pipelines, redirection, history and completion. Its loops can recursively traverse files and process several inputs in parallel.',
    ono:'Conway’s Game of Life in WebAssembly, with an OCaml interface and a web version. The engine can generate a starting grid that satisfies a constraint, such as a pattern appearing in the next generation.',
    crowdevac:'Agents find their way out of a multi-storey building using A*. Route costs change with danger and crowd density. The SFML interface can replay each evacuation.'
  };
  for (const [id, text] of Object.entries(projectCopy)) english.set(document.querySelector(`#${id} h3 + p`).textContent, text);
  const skillCopy = [
    'I start with a language grammar to build a syntax tree, check types and translate expressions into simpler instructions.',
    'In OCaml I describe data with algebraic types. Pattern matching lets me handle each case, for example when traversing an expression tree.',
    'I work in C with processes, signals and file descriptors. I use Unix pipes or network sockets to let two programs communicate.',
    'I structure my C++ and Java programs around objects and interfaces. When tasks share data, I synchronise access to it.',
    'I build web interfaces and APIs in JavaScript. For relational data, I design tables and constraints, then write SQL queries.',
    'I use Git for version control and collaboration, Dune to build and test OCaml projects, and strace to inspect Linux system calls.'
  ];
  const examples = ['How do you translate a Hopix expression into assembly through several intermediate languages?', 'The Game of Life combines a WebAssembly simulation with an OCaml graphical interface.', 'In this shell, one command’s output can feed the next command or be redirected to a file.', 'Each agent looks for an exit as hazards change during the simulation.'];
  document.querySelectorAll('.skill-pane > p').forEach((el,i) => english.set(el.textContent, skillCopy[i]));
  document.querySelectorAll('.skill-example').forEach((el,i) => english.set(el.lastChild.textContent.trim(), examples[i]));
  for (const [fr,en] of [['profil','profile'],['projets','projects'],['compétences','skills'],['parcours','education'],['jeux\\snake','games\\snake']]) english.set('C:\\RAYAN\\'+fr,'C:\\RAYAN\\'+en);
  document.querySelectorAll('.project-link[aria-label]').forEach(a => { if(a.ariaLabel?.endsWith(' sur GitHub')) english.set(a.ariaLabel,a.ariaLabel.replace(' sur GitHub',' on GitHub')); });
  const textBindings = [], attrBindings = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, raw = node.data, key = raw.trim();
    if (english.has(key) && !node.parentElement.closest('#windows, script, #play')) textBindings.push([node, raw, key]);
  }
  for (const el of document.querySelectorAll('[title],[aria-label],[alt],[placeholder]')) for (const attr of ['title','aria-label','alt','placeholder']) {
    const key = el.getAttribute(attr); if (english.has(key)) attrBindings.push([el,attr,key]);
  }
  function applyLanguage(locale, updateCV) {
    desktopLocale = locale; document.documentElement.lang = locale;
    for (const [node,raw,key] of textBindings) node.data = raw.replace(key,tr(key));
    for (const [el,attr,key] of attrBindings) el.setAttribute(attr,tr(key));
    document.querySelector('#locale').textContent = locale.toUpperCase();
    if (updateCV) { cvLanguage.selectedIndex = locale === 'en' ? 1 : 0; if (stack.includes($('#cv'))) loadCV(); }
    setTheme(document.body.classList.contains('dark'));
    play.textContent = tr(({ready:'Jouer', over:'Rejouer', paused:'Reprendre',playing:'Pause'})[state]);
    renderGameStatus();
    syncWindows();
  }
  for (const opt of windows.options) opt.dataset.name = opt.textContent;
  const requested = new URLSearchParams(location.search).get('lang');
  const initial = ['en', 'fr'].includes(requested) ? requested : preference('language');
  applyLanguage(initial === 'en' ? 'en' : 'fr', true);
  $('#locale').onclick = () => {
    const next = desktopLocale === 'fr' ? 'en' : 'fr';
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
    preference('language', next);
    applyLanguage(next, true);
  };
}

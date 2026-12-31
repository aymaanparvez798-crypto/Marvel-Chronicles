window.characters = [
  {
    id: 'iron-man', code: 'IM', name: 'Iron Man', alias: 'Anthony "Tony" Stark',
    alignment: 'hero', label: 'Hero · Founding Avenger', debut: '1963',
    firstAppearance: 'Tales of Suspense #39', base: 'New York City', accent: '#f59e0b',
    stats: { Strength: 85, Intelligence: 100, Speed: 80, Energy: 92 },
    summary: 'Genius billionaire industrialist who forged a powered suit of armor to escape captivity and became one of Earth’s greatest defenders.',
    history: 'Wounded during a weapons demonstration and held prisoner, Tony Stark built a miniature arc reactor and iron suit to survive. Returning home, he founded the Avengers and continuously evolved his armor—from Mark I to nanotechnology.',
    powers: ['Genius-Level Intellect', 'Powered Armor', 'Repulsor Beams', 'Flight', 'Nanotech'],
    arcs: ['Demon in a Bottle', 'Extremis', 'Civil War', 'Armor Wars']
  },
  {
    id: 'spider-man', code: 'SM', name: 'Spider-Man', alias: 'Peter Parker',
    alignment: 'hero', label: 'Hero · Queens', debut: '1962',
    firstAppearance: 'Amazing Fantasy #15', base: 'Queens, New York', accent: '#ef4444',
    stats: { Strength: 78, Intelligence: 92, Speed: 88, Energy: 45 },
    summary: 'Bitten by a radioactive spider as a teenager, Peter Parker learned that with great power there must also come great responsibility.',
    history: 'After failing to stop a burglar who later killed Uncle Ben, Peter dedicated his life to protecting New York while juggling school, science, and a secret identity.',
    powers: ['Wall-Crawling', 'Spider-Sense', 'Super Agility', 'Web-Shooters', 'Super Strength'],
    arcs: ['The Night Gwen Stacy Died', 'Kraven’s Last Hunt', 'Spider-Verse']
  },
  {
    id: 'captain-america', code: 'CA', name: 'Captain America', alias: 'Steve Rogers',
    alignment: 'hero', label: 'Hero · Super Soldier', debut: '1941',
    firstAppearance: 'Captain America Comics #1', base: 'Brooklyn, New York', accent: '#3b82f6',
    stats: { Strength: 68, Intelligence: 82, Speed: 72, Energy: 35 },
    summary: 'A frail young man from Brooklyn enhanced by the Super-Soldier Serum to fight tyranny across generations.',
    history: 'Frozen in the Arctic at the end of World War II, Steve Rogers was revived decades later to lead the Avengers as a steadfast moral compass.',
    powers: ['Peak Human Physiology', 'Master Tactician', 'Vibranium Shield Mastery', 'Enhanced Healing'],
    arcs: ['The Winter Soldier', 'Civil War', 'Operation: Rebirth']
  },
  {
    id: 'thor', code: 'TH', name: 'Thor', alias: 'Thor Odinson',
    alignment: 'cosmic', label: 'Cosmic · God of Thunder', debut: '1962',
    firstAppearance: 'Journey into Mystery #83', base: 'Asgard / New Asgard', accent: '#38bdf8',
    stats: { Strength: 98, Intelligence: 74, Speed: 86, Energy: 96 },
    summary: 'Asgardian prince and wielder of Mjolnir, sworn to protect the Nine Realms with the fury of the storm.',
    history: 'Humbled by Odin and sent to Earth to learn compassion, Thor proved worthy of Mjolnir and became a pillar of both Asgard and the Avengers.',
    powers: ['Weather Manipulation', 'Godly Strength', 'Mjolnir / Stormbreaker', 'Flight'],
    arcs: ['God Butcher', 'Ragnarok', 'War of the Realms']
  },
  {
    id: 'hulk', code: 'HK', name: 'Hulk', alias: 'Bruce Banner',
    alignment: 'hero', label: 'Hero · Gamma Titan', debut: '1962',
    firstAppearance: 'The Incredible Hulk #1', base: 'Nomad', accent: '#22c55e',
    stats: { Strength: 100, Intelligence: 94, Speed: 76, Energy: 75 },
    summary: 'Nuclear physicist exposed to a gamma blast, transforming anger into virtually limitless physical power.',
    history: 'Caught in the detonation of his own experimental gamma bomb while saving Rick Jones, Bruce Banner became host to the Hulk and fought across Earth and Sakaar.',
    powers: ['Unlimited Strength Scaling', 'Regenerative Healing', 'Gamma Resistance', 'Superhuman Leaps'],
    arcs: ['Planet Hulk', 'World War Hulk', 'Immortal Hulk']
  },
  {
    id: 'wolverine', code: 'WV', name: 'Wolverine', alias: 'James "Logan" Howlett',
    alignment: 'antihero', label: 'Anti-Hero · X-Men', debut: '1974',
    firstAppearance: 'The Incredible Hulk #180', base: 'X-Mansion / Krakoa', accent: '#eab308',
    stats: { Strength: 72, Intelligence: 70, Speed: 78, Energy: 30 },
    summary: 'A century-old mutant warrior with bone claws coated in unbreakable adamantium and a ferocious healing factor.',
    history: 'Subjected to the Weapon X program, Logan survived decades of conflict before finding purpose and family with the X-Men.',
    powers: ['Healing Factor', 'Adamantium Skeleton & Claws', 'Heightened Senses', 'Master Combatant'],
    arcs: ['Weapon X', 'Old Man Logan', 'Days of Future Past']
  },
  {
    id: 'black-panther', code: 'BP', name: 'Black Panther', alias: 'T’Challa',
    alignment: 'hero', label: 'Hero · King of Wakanda', debut: '1966',
    firstAppearance: 'Fantastic Four #52', base: 'Wakanda', accent: '#a855f7',
    stats: { Strength: 75, Intelligence: 95, Speed: 84, Energy: 60 },
    summary: 'Protector and sovereign of the technologically advanced nation of Wakanda, empowered by the Heart-Shaped Herb.',
    history: 'After his father’s assassination, T’Challa claimed the mantle of Black Panther and opened Wakanda’s brilliance to the global stage.',
    powers: ['Enhanced Agility', 'Vibranium Habit Suit', 'Master Tactician', 'Scientific Genius'],
    arcs: ['Panther’s Rage', 'A Nation Under Our Feet', 'See Wakanda and Die']
  },
  {
    id: 'scarlet-witch', code: 'SW', name: 'Scarlet Witch', alias: 'Wanda Maximoff',
    alignment: 'antihero', label: 'Anti-Hero · Chaos Magic', debut: '1964',
    firstAppearance: 'X-Men #4', base: 'Wundagore / New York', accent: '#f43f5e',
    stats: { Strength: 42, Intelligence: 80, Speed: 65, Energy: 100 },
    summary: 'One of the most powerful magic users in existence, capable of warping probability and rewriting reality itself.',
    history: 'Beginning in the Brotherhood of Evil Mutants, Wanda reformed to join the Avengers. Her Chaos Magic has reshaped the Marvel Universe multiple times.',
    powers: ['Chaos Magic', 'Reality Warping', 'Telekinesis', 'Hex Bolts'],
    arcs: ['House of M', 'Avengers Disassembled', 'The Darkhold']
  },
  {
    id: 'doctor-strange', code: 'DS', name: 'Doctor Strange', alias: 'Stephen Strange',
    alignment: 'hero', label: 'Hero · Sorcerer Supreme', debut: '1963',
    firstAppearance: 'Strange Tales #110', base: 'Sanctum Sanctorum, NYC', accent: '#14b8a6',
    stats: { Strength: 40, Intelligence: 96, Speed: 70, Energy: 98 },
    summary: 'Once an arrogant surgeon, now Earth’s foremost defender against mystical and interdimensional threats.',
    history: 'After a car crash shattered his hands, Stephen Strange trained at Kamar-Taj and mastered the mystic arts to guard reality.',
    powers: ['Mystic Spellcasting', 'Time Manipulation', 'Dimensional Travel', 'Cloak of Levitation'],
    arcs: ['The Oath', 'Triumph and Torment', 'Last Days of Magic']
  },
  {
    id: 'deadpool', code: 'DP', name: 'Deadpool', alias: 'Wade Wilson',
    alignment: 'antihero', label: 'Anti-Hero · Merc with a Mouth', debut: '1991',
    firstAppearance: 'The New Mutants #98', base: 'Nomad', accent: '#dc2626',
    stats: { Strength: 68, Intelligence: 64, Speed: 76, Energy: 25 },
    summary: 'Unpredictable mercenary blessed with an absurd healing factor, sharp swords, and fourth-wall awareness.',
    history: 'Diagnosed with terminal cancer, Wade Wilson volunteered for Weapon X and emerged scarred, unhinged, and nearly unkillable.',
    powers: ['Accelerated Healing', 'Master Marksman & Swordsman', 'Fourth-Wall Awareness'],
    arcs: ['The Good, the Bad and the Ugly', 'Deadpool Kills the Marvel Universe']
  },
  {
    id: 'thanos', code: 'TN', name: 'Thanos', alias: 'The Mad Titan',
    alignment: 'villain', label: 'Villain · Cosmic Conqueror', debut: '1973',
    firstAppearance: 'Iron Man #55', base: 'Titan / Sanctuary II', accent: '#8b5cf6',
    stats: { Strength: 98, Intelligence: 96, Speed: 74, Energy: 98 },
    summary: 'Eternal-Deviant warlord obsessed with cosmic balance, infamous for assembling the Infinity Gauntlet.',
    history: 'Born on Saturn’s moon Titan, Thanos became a relentless conqueror who reshaped the cosmos with a single snap.',
    powers: ['Superhuman Strength', 'Cosmic Energy Projection', 'Genius Strategist', 'Infinity Gauntlet'],
    arcs: ['The Infinity Gauntlet', 'Thanos Quest', 'Infinity']
  },
  {
    id: 'doctor-doom', code: 'DD', name: 'Doctor Doom', alias: 'Victor Von Doom',
    alignment: 'villain', label: 'Villain · Monarch of Latveria', debut: '1962',
    firstAppearance: 'Fantastic Four #5', base: 'Latveria', accent: '#10b981',
    stats: { Strength: 84, Intelligence: 100, Speed: 72, Energy: 94 },
    summary: 'Ruler of Latveria who blends unmatched scientific genius with dark sorcery to rival gods and Reed Richards.',
    history: 'Orphaned in Latveria, Victor forged his iconic iron mask and armor, seized the throne, and became a multiversal mastermind.',
    powers: ['Master Sorcery', 'Supreme Intellect', 'Powered Armor', 'Indomitable Will'],
    arcs: ['Books of Doom', 'Secret Wars (2015)', 'Infamous Iron Man']
  }
];

const timelineEl = document.getElementById('timeline');
const progressRailEl = document.getElementById('progressRail');
const searchInput = document.getElementById('searchInput');
const filterPills = document.getElementById('filterPills');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');

let activeFilter = 'all';
let cardObserver = null;
let scrollSyncBound = false;

function renderCharacters(list) {
  if (!list.length) {
    timelineEl.innerHTML = `<p style="text-align:center;color:var(--muted);padding:4rem 0;">No characters match your search.</p>`;
    progressRailEl.innerHTML = '';
    return;
  }

  timelineEl.innerHTML = list
    .map(
      (c, index) => `
      <article class="char-card ${index % 2 === 1 ? 'reverse' : ''}" id="${c.id}" data-accent="${c.accent}" data-id="${c.id}" style="--card-accent:${c.accent}">
        <div class="emblem-panel">
          <div class="emblem-ring"></div>
          <div class="emblem-code">${c.code}</div>
          <div class="emblem-year">${c.debut}</div>
        </div>
        <div class="char-info">
          <span class="char-badge">${c.label}</span>
          <h2>${c.name}</h2>
          <p class="char-alias">${c.alias}</p>
          <p class="char-summary">${c.summary}</p>
          <div class="char-meta">
            <div class="meta-item">
              <span>First Appearance</span>
              <strong>${c.firstAppearance}</strong>
            </div>
            <div class="meta-item">
              <span>Base of Operations</span>
              <strong>${c.base}</strong>
            </div>
          </div>
          <span class="read-more">Open Full Dossier &rarr;</span>
        </div>
      </article>`
    )
    .join('');

  progressRailEl.innerHTML = list
    .map(
      (c, i) =>
        `<button class="rail-dot ${i === 0 ? 'active' : ''}" data-target="${c.id}" title="${c.name}" aria-label="Jump to ${c.name}"></button>`
    )
    .join('');

  observeCards();
  attachCardClicks();
  syncRailToScroll();
}

function setActiveRailDot(id) {
  const dots = document.querySelectorAll('.rail-dot');
  dots.forEach((dot) => {
    const isActive = dot.dataset.target === id;
    dot.classList.toggle('active', isActive);
    if (isActive) {
      dot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

function observeCards() {
  if (cardObserver) {
    cardObserver.disconnect();
  }

  const cards = document.querySelectorAll('.char-card');
  const dots = document.querySelectorAll('.rail-dot');

  cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          const accent = entry.target.dataset.accent;
          document.documentElement.style.setProperty('--accent', accent);
          setActiveRailDot(entry.target.id);
        }
      });
    },
    { threshold: 0.25 }
  );

  cards.forEach((card) => cardObserver.observe(card));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

function syncRailToScroll() {
  if (!progressRailEl) return;
  const maxRailScroll = progressRailEl.scrollHeight - progressRailEl.clientHeight;
  if (maxRailScroll <= 0) {
    progressRailEl.scrollTop = 0;
    return;
  }

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
  progressRailEl.scrollTop = progress * maxRailScroll;
}

function bindScrollSync() {
  if (scrollSyncBound) return;
  scrollSyncBound = true;

  window.addEventListener(
    'scroll',
    () => {
      syncRailToScroll();
    },
    { passive: true }
  );
}

function attachCardClicks() {
  document.querySelectorAll('.char-card').forEach((card) => {
    card.addEventListener('click', () => {
      const c = window.characters.find((item) => item.id === card.dataset.id);
      if (!c) return;

      const modalAlign = document.getElementById('modalAlignment');
      modalAlign.textContent = c.label;
      modalAlign.style.color = c.accent;
      document.getElementById('modalTitle').textContent = c.name;
      document.getElementById('modalAlias').textContent = c.alias;
      document.getElementById('modalHistory').textContent = c.history;

      document.getElementById('modalStats').innerHTML = `
        <div class="stat-box"><span>Debut Year</span><strong>${c.debut}</strong></div>
        <div class="stat-box"><span>First Issue</span><strong>${c.firstAppearance}</strong></div>
        <div class="stat-box"><span>Base</span><strong>${c.base}</strong></div>
      `;

      document.getElementById('modalBars').innerHTML = Object.entries(c.stats)
        .map(
          ([label, val]) => `
          <div class="bar-row">
            <span>${label}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${val}%;--modal-accent:${c.accent}"></div>
            </div>
            <strong>${val}</strong>
          </div>`
        )
        .join('');

      document.getElementById('modalPowers').innerHTML = c.powers.map((p) => `<li>${p}</li>`).join('');
      document.getElementById('modalArcs').innerHTML = c.arcs.map((a) => `<li>${a}</li>`).join('');

      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
    });
  });
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = window.characters.filter((c) => {
    const matchFilter = activeFilter === 'all' || c.alignment === activeFilter;
    const matchQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.alias.toLowerCase().includes(q) ||
      c.powers.some((p) => p.toLowerCase().includes(q));
    return matchFilter && matchQuery;
  });
  renderCharacters(filtered);
}

searchInput.addEventListener('input', applyFilters);

filterPills.addEventListener('click', (e) => {
  if (!e.target.classList.contains('pill')) return;
  document.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
  e.target.classList.add('active');
  activeFilter = e.target.dataset.filter;
  applyFilters();
});

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.45 + 0.15
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e62429';
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = p.a;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => {
    resize();
    createParticles();
    syncRailToScroll();
  });
}

renderCharacters(window.characters);
bindScrollSync();
initParticles();
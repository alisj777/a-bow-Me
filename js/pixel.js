/* Pixel art: RJ the robo-chick, 8x8 icons, and placeholder cover scenes (all inline SVG). */
window.PIXEL = (() => {
  const CHICK_PAL = {
    k: '#120B26', // outline
    y: '#FDE68A', // body
    o: '#E9B949', // body shade
    w: '#FFFBEB', // highlight
    b: '#FB923C', // beak
    f: '#FB923C', // feet
    m: '#C4B5FD', // visor metal
    e: '#1E1446', // visor screen
    g: '#5EEAD4', // eye glow / antenna light
    p: '#8B5CF6', // arms + chest panel
    P: '#7C3AED', // bow limb
    G: '#5EEAD4', // bow tips
    s: '#EDE9FE', // bow string
    a: '#EDE9FE', // arrow shaft
  };

  const BASE = [
    '......kgk.......',
    '.......k........',
    '.....kkkkkk.....',
    '....kyyyyyyk....',
    '...kywyyyyyyk...',
    '..kmmmmmmmmmmk..',
    '..kmeegmmeegmk..',
    '..kmmmmmmmmmmk..',
    '..kyyyybbyyyyk..',
    '.kyyyyybbyyyyyk.',
    'kpyyyyyyyyyyyopk',
    'kpyyyypppyyyyopk',
    '.kyyyypgpyyyook.',
    '..kooyyyyyyook..',
    '...kkkkkkkkkk...',
    '....kffk..kffk..',
  ];
  const swap = (rows, edits) => rows.map((r, i) => (edits[i] !== undefined ? edits[i] : r));
  const CHICK = {
    idle: BASE,
    blink: swap(BASE, { 6: '..kmkkkmmkkkmk..' }),
    walk: swap(BASE, { 0: '.......kgk......', 15: '...kffk....kffk.' }),
    happy: swap(BASE, { 6: '..kmmgmmmmgmmk..', 7: '..kmgmgmmgmgmk..' }),
  };

  /* Archer frames for the intro: 24 cols wide (16 chick + 8 for the bow). */
  const pad = (rows) => rows.map((r) => r + '........');
  function withBow(base, mode) {
    const g = pad(base).map((r) => r.split(''));
    const set = (x, y, c) => g[y] && (g[y][x] = c);
    const limb = [[18, 5], [19, 6], [20, 7], [20, 8], [21, 9], [21, 10], [21, 11], [20, 12], [20, 13], [19, 14], [18, 15]];
    if (mode === 'aim') {
      // string pulled back to the chick, arrow nocked
      [[17, 6], [17, 7], [16, 8], [16, 9], [15, 10], [16, 11], [16, 12], [17, 13], [17, 14]].forEach(([x, y]) => set(x, y, 's'));
      limb.forEach(([x, y], i) => set(x, y, i === 0 || i === limb.length - 1 ? 'G' : 'P'));
      set(16, 9, 'b'); set(16, 10, 'b'); set(17, 10, 'b');
      for (let x = 18; x <= 21; x++) set(x, 10, 'a');
      set(22, 9, 'g'); set(22, 10, 'g'); set(22, 11, 'g'); set(23, 10, 'g');
    } else {
      for (let y = 6; y <= 14; y++) set(17, y, 's');
      limb.forEach(([x, y], i) => set(x, y, i === 0 || i === limb.length - 1 ? 'G' : 'P'));
    }
    for (let x = 16; x <= 20; x++) set(x, 11, 'p'); // arm holding the bow grip
    return g.map((r) => r.join(''));
  }
  const ARCHER = {
    idle: pad(CHICK.idle),
    blink: pad(CHICK.blink),
    walk: pad(CHICK.walk),
    happy: pad(CHICK.happy),
    bow: withBow(CHICK.idle, 'held'),
    aim: withBow(CHICK.idle, 'aim'),
    shot: withBow(CHICK.happy, 'held'),
  };

  const ARROW = ['bb......g.', 'bbaaaaaagg', 'bb......g.'];

  /* Bullseye target on a post: 13 cols. */
  const TARGET_PAL = { k: '#120B26', y: '#FDE68A', w: '#EDE9FE', p: '#8B5CF6', l: '#C4B5FD', t: '#3A2C6B' };
  const TARGET = (() => {
    const rows = [];
    for (let y = 0; y < 13; y++) {
      let r = '';
      for (let x = 0; x < 13; x++) {
        const d = Math.hypot(x - 6, y - 6);
        r += d <= 1.5 ? 'y' : d <= 3 ? 'w' : d <= 4.4 ? 'p' : d <= 5.6 ? 'l' : d <= 6.5 ? 'k' : '.';
      }
      rows.push(r);
    }
    rows.push('.....ktk.....', '.....ktk.....', '.....ktk.....', '...kkkkkkk...');
    return rows;
  })();

  function sprite(map, px = 4, pal = CHICK_PAL, cls = 'sprite') {
    const H = map.length, W = map[0].length;
    let s = `<svg class="${cls}" width="${W * px}" height="${H * px}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true">`;
    map.forEach((row, y) => {
      let x = 0;
      while (x < W) {
        const ch = row[x];
        let e = x;
        while (e < W && row[e] === ch) e++;
        if (pal[ch]) s += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${pal[ch]}"/>`;
        x = e;
      }
    });
    return s + '</svg>';
  }

  const ICONS = {
    search: ['.####...', '#....#..', '#....#..', '#....#..', '.####...', '....##..', '.....##.', '......##'],
    agents: ['##....##', '##....##', '.#....#.', '..####..', '..####..', '.#....#.', '##....##', '##....##'],
    graph: ['##......', '##..##..', '.#..##..', '..#.#...', '...##...', '..#..##.', '.#...##.', '##......'],
    mic: ['...##...', '..####..', '..####..', '..####..', '#.####.#', '#......#', '.######.', '...##...'],
    plug: ['..#..#..', '..#..#..', '.######.', '.######.', '..####..', '...##...', '...#....', '...#....'],
    target: ['..####..', '.#....#.', '#..##..#', '#.#..#.#', '#.#..#.#', '#..##..#', '.#....#.', '..####..'],
    shield: ['########', '#......#', '#..##..#', '#.####.#', '#..##..#', '.#....#.', '..#..#..', '...##...'],
    spark: ['...#....', '...#....', '..###...', '#######.', '..###...', '...#..#.', '...#.###', '......#.'],
    chat: ['########', '#......#', '#.#.#..#', '#......#', '########', '.##.....', '.#......', '........'],
    board: ['##.##.##', '##.##.##', '........', '##.##...', '##.##...', '........', '##......', '##......'],
    star: ['...##...', '...##...', '########', '.######.', '..####..', '.######.', '.##..##.', '##....##'],
    map: ['#.......', '#####...', '######..', '#####...', '#.......', '#.......', '#.......', '#.......'],
    cube: ['..####..', '.#...##.', '######.#', '#....#.#', '#....#.#', '#....##.', '######..', '........'],
    sword: ['......##', '.....###', '....###.', '#..###..', '.####...', '..##....', '.#.##...', '#...#...'],
    doc: ['.#####..', '.#...##.', '.#....#.', '.#.##.#.', '.#....#.', '.#.##.#.', '.#....#.', '.######.'],
    play: ['..#.....', '..##....', '..###...', '..####..', '..####..', '..###...', '..##....', '..#.....'],
    link: ['...#####', '.....###', '....####', '...###.#', '..###...', '.###....', '###.....', '.#......'],
    trophy: ['########', '#.####.#', '#.####.#', '.######.', '..####..', '...##...', '..####..', '.######.'],
    img: ['########', '#......#', '#.##...#', '#......#', '#...#..#', '#..###.#', '#.######', '########'],
  };

  function icon(name, px = 3) {
    const map = ICONS[name] || ICONS.spark;
    return sprite(map, px, { '#': 'currentColor' }, 'icon');
  }

  function rng(seed) {
    let s = seed;
    return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  }

  /* Placeholder cover art — 640x360, scales with preserveAspectRatio slice. */
  function scene(kind = 'dusk', seed = 3) {
    const w = 640, h = 360, u = 8, r = rng(seed);
    let o = `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true">`;
    const rect = (x, y, rw, rh, c, op) => `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${c}"${op ? ` opacity="${op}"` : ''}/>`;

    if (kind === 'blocks') {
      const sh = ['#1B1536', '#251C49', '#3A2C6B', '#5B21B6', '#8B5CF6', '#C4B5FD'];
      for (let y = 0; y < h; y += 16)
        for (let x = 0; x < w; x += 16) {
          const v = Math.sin(x * 0.02 + seed) + Math.cos(y * 0.03 + seed * 0.5) + r() * 0.8;
          const i = Math.max(0, Math.min(5, Math.floor((v + 2) * 1.4)));
          o += rect(x, y, 16, 16, r() > 0.985 ? '#FDE68A' : sh[i]);
        }
      return o + '</svg>';
    }

    const skies = {
      dusk: ['#1A0F3D', '#2E1A66', '#4C2A8F', '#7A3FB8', '#B565C9', '#F0A3C8'],
      night: ['#07050F', '#0D0A24', '#140F35', '#1D1648', '#281D5C', '#352672'],
      dawn: ['#2A1B5C', '#3F2A80', '#6346A8', '#9B7AD1', '#D6B8F0', '#FDE68A'],
    };
    const bands = skies[kind === 'sea' ? 'dawn' : kind === 'dusk' ? 'dusk' : 'night'];
    const horizon = kind === 'sea' ? 216 : h;
    const bh = Math.ceil(horizon / bands.length / u) * u;
    bands.forEach((c, i) => (o += rect(0, i * bh, w, bh, c)));
    for (let i = 0; i < 70; i++)
      o += rect(Math.floor((r() * w) / 4) * 4, Math.floor((r() * h * 0.45) / 4) * 4, 4, 4, '#EDE9FE', (0.3 + r() * 0.6).toFixed(2));

    if (kind === 'dusk' || kind === 'sea') {
      const R = 5, cx = 432, cy = kind === 'sea' ? horizon - 16 : 168;
      for (let j = -R; j <= R; j++) {
        if (kind === 'sea' && cy + j * u >= horizon) continue;
        const hf = Math.floor(Math.sqrt(R * R - j * j));
        o += rect(cx - hf * u, cy + j * u, 2 * hf * u, u, '#FDE68A');
      }
    }
    const ridge = (base, amp, f1, f2, ph, col) => {
      let d = `M0 ${h}`;
      for (let x = 0; x <= w; x += u) {
        const y = Math.round((base - (Math.sin(x * f1 + ph) * 0.6 + Math.sin(x * f2 + ph * 2) * 0.4) * amp) / u) * u;
        d += ` L${x} ${y} L${x + u} ${y}`;
      }
      return `<path d="${d} L${w} ${h} Z" fill="${col}"/>`;
    };
    if (kind === 'dusk') {
      o += ridge(h * 0.62, h * 0.16, 0.011, 0.027, seed, '#3B1F73');
      o += ridge(h * 0.8, h * 0.12, 0.017, 0.041, seed + 2, '#1B1036');
    }
    if (kind === 'sea') {
      ['#3F2A80', '#2E1F66', '#22174D', '#180F38'].forEach((c, i) => (o += rect(0, horizon + i * 36, w, 36, c)));
      for (let i = 0; i < 46; i++) {
        const y = horizon + Math.floor((r() * (h - horizon)) / 4) * 4;
        const x = Math.floor((432 + (r() - 0.5) * 220) / 4) * 4;
        o += rect(x, y, 4 * (2 + Math.floor(r() * 4)), 4, '#FDE68A', (0.4 + r() * 0.5).toFixed(2));
      }
    }
    if (kind === 'city') {
      for (const [col, mh, win] of [['#231849', 0.55, 0.25], ['#120B26', 0.4, 0.5]]) {
        let x = 0;
        while (x < w) {
          const bw = u * (3 + Math.floor(r() * 6));
          const bhh = Math.round((h * (0.15 + r() * mh)) / u) * u;
          o += rect(x, h - bhh, bw, bhh, col);
          for (let wy = h - bhh + u; wy < h - u; wy += u * 1.5)
            for (let wx = x + u / 2; wx < x + bw - u / 2; wx += u)
              if (r() < win * 0.4) o += rect(wx, wy, 4, 4, r() > 0.3 ? '#FDE68A' : '#C4B5FD', '0.85');
          x += bw;
        }
      }
    }
    if (kind === 'graph') {
      const nodes = [];
      for (let i = 0; i < 16; i++)
        nodes.push({ x: 48 + Math.floor(r() * 34) * 16, y: 40 + Math.floor(r() * 17) * 16, hot: r() > 0.8 });
      let edges = '';
      nodes.forEach((a, i) => {
        const near = nodes
          .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
          .filter((n) => n.j !== i)
          .sort((p, q) => p.d - q.d)
          .slice(0, 2);
        near.forEach(({ j }) => {
          const b = nodes[j];
          const c = a.hot || b.hot ? '#8B5CF6' : '#3A2C6B';
          edges += rect(Math.min(a.x, b.x) + 6, a.y + 6, Math.abs(a.x - b.x) + 4, 4, c);
          edges += rect(b.x + 6, Math.min(a.y, b.y) + 6, 4, Math.abs(a.y - b.y) + 4, c);
        });
      });
      o += edges;
      nodes.forEach((n) => {
        if (n.hot) {
          o += rect(n.x - 4, n.y - 4, 24, 24, '#FDE68A');
          o += rect(n.x + 4, n.y + 4, 8, 8, '#120B26');
        } else {
          o += rect(n.x, n.y, 16, 16, '#C4B5FD');
          o += rect(n.x + 4, n.y + 4, 8, 8, '#8B5CF6');
        }
      });
    }
    return o + '</svg>';
  }

  return { CHICK, ARCHER, ARROW, TARGET, TARGET_PAL, sprite, icon, scene, CHICK_PAL };
})();

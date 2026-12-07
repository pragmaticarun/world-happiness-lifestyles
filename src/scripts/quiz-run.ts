type Weights = Partial<Record<string, number>>;
interface Option { label: string; picture: string; weights: Weights }
interface Question { id: string; prompt: string; options: Option[] }
interface Entry { slug: string; title: string; meaning: string; quiz: Record<string, number>; kids: boolean }
interface Payload { questions: Question[]; pool: Entry[]; base: string; kids: boolean }

const dims = ['social', 'active', 'structure', 'nature', 'spiritual', 'family'] as const;
const labels = ['With people', 'Moving', 'A plan', 'Outdoors', 'Spirit', 'Family'];

const payload = JSON.parse(document.querySelector<HTMLScriptElement>('#quiz-payload')!.textContent || '{}') as Payload;
const form = document.querySelector<HTMLFormElement>('#quiz-form');
const out = document.querySelector<HTMLElement>('#quiz-out');
if (!form || !out) throw new Error('quiz missing');

const base = payload.base.replace(/\/$/, '');

form.innerHTML = payload.questions.map((q, qi) => `
  <fieldset>
    <legend><strong>${qi + 1}. ${escapeHtml(q.prompt)}</strong></legend>
    ${q.options.map((opt, oi) => `
      <label class="quiz-option">
        <input type="radio" name="${q.id}" value="${oi}" required />
        <span><span aria-hidden="true">${picture(opt.picture)}</span> ${escapeHtml(opt.label)}</span>
      </label>
    `).join('')}
  </fieldset>
`).join('') + '<p><button class="btn btn-primary" type="submit">See five ideas</button></p>';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const totals: Record<string, number> = { social: 0, active: 0, structure: 0, nature: 0, spiritual: 0, family: 0 };
  for (const q of payload.questions) {
    const chosen = form.querySelector<HTMLInputElement>(`input[name="${q.id}"]:checked`);
    if (!chosen) return;
    const weights = q.options[Number(chosen.value)].weights;
    for (const key of dims) totals[key] += weights[key] ?? 0;
  }
  const max = Math.max(1, ...dims.map((d) => totals[d]));
  const profile = dims.map((d) => totals[d] / max);
  const ranked = payload.pool
    .map((entry) => ({ entry, score: cosine(profile, dims.map((d) => (entry.quiz[d] ?? 0) / 4)) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  out.innerHTML = `
    <h2>Your picture</h2>
    <p class="note">This shape is only your answers, scaled for the drawing. It is not a personality type.</p>
    ${radar(profile)}
    <h2>Five places to start</h2>
    <ul class="result-list"></ul>
    <p><button type="button" class="btn" id="quiz-reset">Clear and start again</button></p>
  `;
  const list = out.querySelector('ul')!;
  for (const row of ranked) {
    const path = payload.kids ? `/kids/lifestyles/${row.entry.slug}/` : `/lifestyles/${row.entry.slug}/`;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'card';
    a.href = base + path;
    const h = document.createElement('h3');
    h.textContent = row.entry.title;
    const p = document.createElement('p');
    p.textContent = row.entry.meaning;
    a.append(h, p);
    li.append(a);
    list.append(li);
  }
  document.querySelector('#quiz-reset')?.addEventListener('click', () => {
    form.reset();
    out.innerHTML = '';
    form.hidden = false;
  });
  form.hidden = true;
  out.scrollIntoView({ block: 'start' });
});

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (!na || !nb) return 0;
  return dot / Math.sqrt(na * nb);
}

function radar(profile: number[]) {
  const cx = 120, cy = 120, r = 78;
  const n = profile.length;
  const pt = (i: number, mag: number) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(ang) * r * mag, cy + Math.sin(ang) * r * mag];
  };
  const shape = profile.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(',')).join(' ');
  const ring = profile.map((_, i) => pt(i, 1).map((x) => x.toFixed(1)).join(',')).join(' ');
  const texts = labels.map((label, i) => {
    const [x, y] = pt(i, 1.28);
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="11" fill="currentColor">${label}</text>`;
  }).join('');
  return `<svg class="radar" viewBox="0 0 240 240" role="img" aria-label="Your answers as a six-point shape">
    <polygon points="${ring}" fill="none" stroke="currentColor" stroke-opacity="0.3"></polygon>
    <polygon points="${shape}" fill="#c8553d" fill-opacity="0.35" stroke="#8e3424" stroke-width="2"></polygon>
    ${texts}
  </svg>`;
}

function picture(name: string) {
  const shapes: Record<string, string> = {
    table: '<rect x="6" y="18" width="36" height="3" fill="#1f2a37"/><rect x="14" y="8" width="8" height="8" rx="2" fill="#c8553d"/>',
    path: '<path d="M6 24 C16 10 28 22 42 8" fill="none" stroke="#c8553d" stroke-width="2"/>',
    home: '<path d="M8 16 L24 6 L40 16 V26 H8 Z" fill="#f2c6b4" stroke="#1f2a37"/>',
    mountain: '<path d="M4 26 L18 8 L28 18 L36 10 L44 26 Z" fill="#2f6f5e"/>',
    wind: '<path d="M6 12h22a6 6 0 1 0-4-10" fill="none" stroke="#3a4e8c" stroke-width="2"/>',
    hands: '<circle cx="24" cy="16" r="6" fill="#e9a23b"/>',
    circle: '<circle cx="24" cy="16" r="8" fill="none" stroke="#1f2a37" stroke-width="2"/>',
    leaf: '<path d="M24 26 C24 12 10 10 8 6 c14 2 18 8 16 20z" fill="#2f6f5e"/>',
    forest: '<path d="M10 26 L18 10 L26 26 Z M22 26 L30 8 L38 26 Z" fill="#1e4d40"/>',
    sun: '<circle cx="24" cy="16" r="6" fill="#e9a23b"/>',
    seed: '<ellipse cx="24" cy="18" rx="6" ry="9" fill="#2f6f5e"/>',
    star: '<path d="M24 6 l3 7 h7 l-6 4 2 7-6-4-6 4 2-7-6-4 h7z" fill="#e9a23b"/>',
    bowl: '<path d="M10 12 h28 c-2 10-8 14-14 14 s-12-4-14-14z" fill="#f2c6b4" stroke="#1f2a37"/>',
    hearth: '<path d="M18 26 c0-8 4-8 6-14 2 6 6 6 6 14z" fill="#c8553d"/>',
    lantern: '<rect x="16" y="8" width="16" height="16" rx="3" fill="#e9a23b"/>',
    book: '<path d="M8 6 h14 v20 H8z M26 6 h14 v20 H26z" fill="#fff" stroke="#1f2a37"/>',
    tea: '<path d="M14 12 h16 v8 a6 6 0 0 1-6 6 h-4 a6 6 0 0 1-6-6z" fill="#f2c6b4" stroke="#1f2a37"/>',
    kolam: '<path d="M24 6c6 4 6 8 0 12c-6-4-6-8 0-12z" fill="none" stroke="#c8553d" stroke-width="2"/>',
    wave: '<path d="M4 16c6-6 8-6 14 0s8 6 14 0 8-6 12 0" fill="none" stroke="#3a4e8c" stroke-width="2"/>',
  };
  const inner = shapes[name] ?? '<circle cx="24" cy="16" r="8" fill="#e9a23b"/>';
  return `<svg width="72" height="48" viewBox="0 0 48 32" aria-hidden="true">${inner}</svg>`;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

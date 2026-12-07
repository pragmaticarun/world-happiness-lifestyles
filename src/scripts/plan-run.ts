const key = document.querySelector<HTMLElement>('[data-plan-key]')?.dataset.planKey || 'wow-plan';
const boxes = Array.from(document.querySelectorAll<HTMLInputElement>('input[data-day]'));
const streakEl = document.querySelector<HTMLElement>('#streak');

type Store = Record<string, string>;

function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') as Store;
  } catch {
    return {};
  }
}

function save(store: Store) {
  localStorage.setItem(key, JSON.stringify(store));
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function streak(store: Store) {
  const dates = new Set(Object.values(store));
  let count = 0;
  const cursor = new Date();
  for (let i = 0; i < 400; i++) {
    const iso = cursor.toISOString().slice(0, 10);
    if (!dates.has(iso)) break;
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function paint() {
  const store = load();
  for (const box of boxes) {
    box.checked = Boolean(store[box.dataset.day || '']);
  }
  if (streakEl) {
    const n = streak(store);
    streakEl.textContent = n ? ` Streak on this device: ${n} day${n === 1 ? '' : 's'}.` : ' No streak yet.';
  }
}

for (const box of boxes) {
  box.addEventListener('change', () => {
    const store = load();
    const day = box.dataset.day || '';
    if (box.checked) store[day] = today();
    else delete store[day];
    save(store);
    paint();
  });
}

document.querySelector('#clear-plan')?.addEventListener('click', () => {
  localStorage.removeItem(key);
  paint();
});
document.querySelector('#print-plan')?.addEventListener('click', () => window.print());
paint();

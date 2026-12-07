const root = document.documentElement;

function sync() {
  document.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((btn) => {
    const key = btn.dataset.toggle;
    if (key === 'theme') {
      const mode = root.dataset.theme ?? 'system';
      btn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
      btn.textContent = mode === 'dark' ? 'Dark' : mode === 'light' ? 'Light' : 'Theme';
    }
    if (key === 'motion') {
      const on = root.dataset.motion !== 'off';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? 'Motion on' : 'Motion off';
    }
    if (key === 'font') {
      const atk = root.dataset.font === 'atkinson';
      btn.setAttribute('aria-pressed', atk ? 'true' : 'false');
      btn.textContent = atk ? 'Atkinson' : 'Type';
    }
  });
}

document.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.toggle;
    if (key === 'theme') {
      const cur = root.dataset.theme;
      if (!cur) {
        root.dataset.theme = 'dark';
        localStorage.setItem('wow-theme', 'dark');
      } else if (cur === 'dark') {
        root.dataset.theme = 'light';
        localStorage.setItem('wow-theme', 'light');
      } else {
        delete root.dataset.theme;
        localStorage.removeItem('wow-theme');
      }
    }
    if (key === 'motion') {
      const next = root.dataset.motion === 'off' ? 'on' : 'off';
      root.dataset.motion = next;
      localStorage.setItem('wow-motion', next);
    }
    if (key === 'font') {
      if (root.dataset.font === 'atkinson') {
        delete root.dataset.font;
        localStorage.removeItem('wow-font');
      } else {
        root.dataset.font = 'atkinson';
        localStorage.setItem('wow-font', 'atkinson');
      }
    }
    sync();
  });
});

sync();

(() => {
  const boxes = [...document.querySelectorAll('[data-treasure]')];
  const progress = document.getElementById('treasure-progress');
  const storageKey = 'park-days-treasure-hunt-v1';
  let saved = {};
  let canSave = true;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
  } catch {
    canSave = false;
  }
  function update() {
    const found = boxes.filter(box => box.checked).length;
    progress.textContent = `${found} of ${boxes.length} treasures spotted. ${canSave ? 'Saved on this device.' : 'Your checks may not be saved on this device.'}`;
  }
  for (const box of boxes) {
    box.checked = saved[box.dataset.treasure] === true;
    box.addEventListener('change', () => {
      saved[box.dataset.treasure] = box.checked;
      try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
      catch { canSave = false; }
      update();
    });
  }
  update();
})();

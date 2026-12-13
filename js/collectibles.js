/* Small shared helper for the two hidden portfolio collectibles. */
(function () {
  const COIN_KEY = 'portfolioArcadeCoinFound';
  const DISK_KEY = 'portfolioFloppyFound';
  function reveal(item) {
    const key = item === 'coin' ? COIN_KEY : DISK_KEY;
    if (localStorage.getItem(key) === 'true') return;
    localStorage.setItem(key, 'true');
    const message = item === 'coin'
      ? 'Arcade coin found! A new secret has appeared on the home page.'
      : 'Floppy disk found! A new secret has appeared on the home page.';
    const status = document.getElementById('collectibleStatus');
    if (status) status.textContent = message;
    const button = document.querySelector('[data-collectible="' + item + '"]');
    if (button) { button.classList.add('collected'); button.setAttribute('aria-label', item + ' collected'); }
  }
  document.querySelectorAll('[data-collectible]').forEach(button => {
    const item = button.dataset.collectible;
    const key = item === 'coin' ? COIN_KEY : DISK_KEY;
    if (localStorage.getItem(key) === 'true') button.classList.add('collected');
    button.addEventListener('click', () => reveal(item));
  });
})();

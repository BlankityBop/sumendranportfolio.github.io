const cards = document.querySelectorAll('.game-card');
const modals = document.querySelectorAll('.modal');
const closes = document.querySelectorAll('.close');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const target = document.getElementById(card.dataset.game);
    target.style.display = 'flex';
  });
});

closes.forEach(close => {
  close.addEventListener('click', () => {
    close.closest('.modal').style.display = 'none';
  });
});

window.addEventListener('click', e => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

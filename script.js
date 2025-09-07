const btn = document.getElementById('toggleButton');
btn.innerHTML = '🌙'; // start icon

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  btn.innerHTML = document.body.classList.contains('dark-mode') ? '🌞' : '🌙';
});

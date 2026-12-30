document.addEventListener('DOMContentLoaded', function () {
  const sky = document.getElementById('sky');
  const button = document.getElementById('farewellBtn');
  const farewell = document.getElementById('farewell');
  const title = document.getElementById('title');
  const intro = document.getElementById('intro');
  const symbol = document.getElementById('symbol');

  function makeStar() {
    const star = document.createElement('span');
    star.className = 'star';
    star.textContent = ['✦', '✧', '·', '♡'][Math.floor(Math.random() * 4)];
    star.style.left = Math.random() * 100 + 'vw';
    star.style.fontSize = (12 + Math.random() * 17) + 'px';
    star.style.animationDuration = (9 + Math.random() * 9) + 's';
    sky.appendChild(star);
    setTimeout(() => star.remove(), 18000);
  }
  makeStar();
  setInterval(makeStar, 650);

  button.addEventListener('click', function () {
    farewell.hidden = false;
    button.hidden = true;
    title.textContent = 'Bas ek aakhri baat…';
    intro.textContent = 'Yeh alwida kisi shikway ke saath nahi, sirf achi yaadon aur duaon ke saath hai.';
    symbol.textContent = '🕊️';
    farewell.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
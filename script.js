(function () {
  const ex4Button = document.getElementById('ex4_button');
  const colors = ['#FFB6C1', '#87CEEB', '#98FB98', '#FFE4B5', '#DDA0DD', '#F0E68C', '#FFD700', '#FFA07A'];

  if (ex4Button) {
    ex4Button.addEventListener('click', function() {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      document.body.style.backgroundColor = randomColor;
    });
  }
  
  const ex6Button = document.getElementById('ex6_animate_button');
  const ex6Element = document.getElementById('ex6_element');

  if (ex6Button && ex6Element) {
    ex6Button.addEventListener('click', function() {

      if (!ex6Element.classList.contains('animating')) {
        ex6Element.classList.add('animating');


        ex6Element.classList.add('animate-right');

        setTimeout(function() {
          ex6Element.classList.remove('animate-right');

          setTimeout(function() {
            ex6Element.classList.remove('animating');
          }, 1000);
        }, 1000);
      }
    });
  }
})();
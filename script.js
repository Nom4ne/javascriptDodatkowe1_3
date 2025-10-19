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
  const ex2Text = document.getElementById('ex2_text');
  const ex2Content = document.getElementById('ex2_content');

  if (ex2Text && ex2Content) {
    ex2Content.textContent = 'Wpisano 0 znaków';

    ex2Text.addEventListener('input', function() {
      const charCount = ex2Text.value.length;
      ex2Content.textContent = 'Wpisano ' + charCount + ' znaków';
    });
  }

  const ex7Button = document.getElementById('ex7_button');
  const ex7Content = document.getElementById('ex7_content');
  let timerInterval = null;
  let counter = 0;

  if (ex7Button && ex7Content) {
    ex7Button.addEventListener('click', function() {
      if (timerInterval === null) {
        timerInterval = setInterval(function() {
          counter++;
          ex7Content.textContent = counter;
        }, 1000);
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    });
  }
  
})();
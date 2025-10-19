(function () {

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
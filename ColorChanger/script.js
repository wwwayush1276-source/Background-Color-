const buttons = document.querySelectorAll('button');
buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    document.body.style.backgroundColor = button.className;
    if (button.className === 'black') {
      document.body.style.color = 'white'
    }
    else {
      document.body.style.color = 'black';
    }
  });
});
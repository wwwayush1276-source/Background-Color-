let RandomNumber = parseInt((Math.random() * 100 + 1));
const submit = document.querySelector('#subt');
const userInput = document.querySelector('.guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHigh = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');
const p = document.createElement('p');
let prevGuess = []
let numGuess = 1;
let playGame = true;
if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value)
    validateGuess(guess);
  });
}
// To check the guess is a valid value
function validateGuess(guess) {
  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert(`Please enter a valid number`);
    return;
  }

  prevGuess.push(guess);
  displayGuess(guess);
  checkGuess(guess);

  if (guess !== RandomNumber && numGuess === 11) {
    displayMessage(`Game Over, Random Number was ${RandomNumber}`);
    endGame();
  }
}
// To check the guess is equal to random Number or not
function checkGuess(guess) {
  if (guess === RandomNumber) {
    displayMessage(`You guessed it right`)
    endGame();
  }
  else if (guess < RandomNumber) {
    displayMessage(`Number is too low`)
  }
  else if (guess > RandomNumber) {
    displayMessage(`Number is too high`)
  }

}
// To display the guess
function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess},`;
  numGuess++;
  remaining.innerHTML = `${11 - numGuess}`;
}
// To display the Guess output 
function displayMessage(message) {
  lowOrHigh.innerHTML = `<h2>${message}</h2>`
}
// To end the previous game
function endGame() {
  userInput.setAttribute('disabled', '')
  p.classList.add('button')
  p.innerHTML = '<h2 id="newGame">Start New Game</h2>'
  startOver.appendChild(p)
  submit.disabled = true;
  newGame();

}
//To Start over a new game 
function newGame() {
  const newGameButton = document.querySelector('#newGame')
  newGameButton.addEventListener('click', function (e) {
    RandomNumber = parseInt((Math.random() * 100 + 1));
    submit.disabled = false;
    prevGuess = []
    numGuess = 1
    guessSlot.innerHTML = ''
    remaining.innerHTML = `${11 - numGuess}`
    userInput.removeAttribute('disabled')
    startOver.removeChild(p)
    lowOrHigh.innerHTML = '';
  })

}


var numbers = [];
var count = 0;
var gameOver = false;

function cardClick(image) {
  if (gameOver) return;

  var card = document.getElementById(image);

  // Prevent clicking the same card again
  if (card.dataset.clicked === "true") return;

  var randomNumber = Math.floor(Math.random() * 6) + 1;

  card.dataset.clicked = "true";

  card.innerHTML =
    "<img src='assits/front.jpg'>" +
    "<p class='number'>" +
    randomNumber +
    "</p>";

  numbers.push(randomNumber);
  count++;

  if (count >= 3) {
    var found = numbers.some(
      (num, index) =>
        numbers.indexOf(num) !== index &&
        numbers.filter((n) => n === num).length >= 3,
    );

    if (found) {
      document.getElementById("message").innerHTML = "Congratulations 🎉";

      gameOver = true;
    } else if (count === 6) {
      document.getElementById("message").innerHTML = "Try Again! 😔";

      gameOver = true;
    }
  }
}

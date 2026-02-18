let stringletter = "abcdefghijklmnopqrstuvwxyz";

let lettersContainer = document.querySelector(".letters");

let LetterArray = Array.from(stringletter);

LetterArray.forEach((letter) => {
  let spanletter = document.createElement("span");
  spanletter.className = "letter-box";
  let spanText = document.createTextNode(letter.toUpperCase());
  spanletter.append(spanText);
  lettersContainer.append(spanletter);
});

// Object Of Words + Categories
const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "r",
    "mysql",
    "python",
  ],
  movies: [
    "Prestige",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Memento",
    "Coco",
    "Up",
  ],
  people: [
    "Albert Einstein",
    "Hitchcock",
    "Alexander",
    "Cleopatra",
    "Mahatma Ghandi",
  ],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"],
};

let allKeys = Object.keys(words);

// Random Number Depend On Keys Length
let randomPropNumber = Math.floor(Math.random() * allKeys.length);

// Category
let randomPropName = allKeys[randomPropNumber];

// Category Words
let randomPropValue = words[randomPropName];

// Random Number Depend On Words
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);

// The Chosen Word
let randomValueValue = randomPropValue[randomValueNumber];
console.log(randomValueValue);
document.querySelector(".category span").innerHTML = randomPropName;

let lettersGuessContainer = document.querySelector(".letters-guess");

Array.from(randomValueValue).forEach((letter) => {
  let emptySpan = document.createElement("span");

  if (letter === " ") emptySpan.className = "with-space";
  lettersGuessContainer.append(emptySpan);
});
let lettersGuessspan = document.querySelectorAll(".letters-guess span");
let wordCh = randomValueValue.toLowerCase();
let theDraw = document.querySelector(".hangman-draw");
let theChosenWord = Array.from(randomValueValue.toLowerCase());

let wrongAttempts = 0;

document.addEventListener("click", (e) => {
  let theStatus = false;
  if (e.target.className === "letter-box") e.target.classList.add("clicked");

  let theClickedLetter = e.target.innerHTML.toLowerCase();

  theChosenWord.forEach((element, index) => {
    if (element === theClickedLetter) {
      theStatus = true;
      lettersGuessspan.forEach((spanword, spanIndex) => {
        if (spanIndex === index) spanword.innerHTML = element;
      });
    }
  });

  if (theStatus !== true) {
    wrongAttempts++;
    theDraw.classList.add(`wrong-${wrongAttempts}`);
    if (wrongAttempts === 8) {
      endGame();
      lettersContainer.classList.add("finished");
    }
  }
  else
  {
    
  }
});

function endGame() {
  // Create Popup Div
  let div = document.createElement("div");

  // Create Text
  let divText = document.createTextNode(
    `Game Over, The Word Is ${randomValueValue}`
  );

  // Append Text To Div
  div.appendChild(divText);

  // Add Class On Div
  div.className = "popup";

  // Append To The Body
  document.body.appendChild(div);
}

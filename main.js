const SPELER1 = 0; // o.a. index 0 in de array ronde_scores en totaal_scores
const SPELER2 = 1; // o.a. index 1 in de array ronde_scores en totaal_scores
const CARD_FRONT = 1; // ...of we de voorkant of de achterkant willen bedoelen

let speelveld;

let game_button;
let score_speler_1;
let score_speler_2;
let huidige_speler = SPELER1;
let naam_speler_1; // Element met de naam van speler 1 om deze te kunnen tonen
let naam_speler_2; // Element met de naam van speler 2 om deze te kunnen tonen
let naam_opgeven_1;
let naam_opgeven_2;
let used_cards = [];
let cards = [
  // De nummers zijn bovendien de namen van de jpeg
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8, // afbeeldingen (1.jpg bijvoorbeeld)
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8, // Daarom zien we de nummers twee keer.
];

let ronde_scores = [0, 0];

window.onload = function () //  memory startklaar maken -----------------
{
  game_button = document.getElementById("game-button");
  score_speler_1 = document.getElementById("score-speler-1");
  score_speler_2 = document.getElementById("score-speler-2");
  naam_speler_1 = document.getElementById("name-speler-1");
  naam_speler_2 = document.getElementById("name-speler-2");
  speelveld = document.getElementsByClassName("play-card");
  game_button.addEventListener("click", clickOnGameButton);
};

function clickOnGameButton() {
  if (game_button.innerHTML === "Start") {
    naam_opgeven_1 = prompt("Naam speler 1");
    naam_opgeven_2 = prompt("Naam speler 2");

    naam_speler_1.innerHTML = naam_opgeven_1;
    naam_speler_2.innerHTML = naam_opgeven_2;

    shuffleCards(); // Kaarten schudden
    game_button.innerHTML = "Reset"; // Knoptekst veranderen
    huidige_speler = Math.round(Math.random()); // Bepalen wie mag beginnen
    showCurrentPlayer(); // Tonen wie mag beginnen

    for (let index = 0; index < speelveld.length; index++) {
      // Met deze lus lopen we langs alle kaarten
      speelveld[index].addEventListener("click", clickOnCard); // Klikken mogelijk maken
    }
  } else {
    location.reload(); // Herlaad pagina
    game_button.innerHTML = "Start"; // Knoptekst veranderen
    resetScores(); // Deze functie moeten we nog programmeren
    naam_speler_1.style.color = "black"; // Kleur speler 1 herstellen naar standaard
    naam_speler_2.style.color = "black"; // Kleur speler 2 herstellen naar standaard

    // Alle open kaarten terug draaien en klikken onmogelijk maken voor alle kaarten
    for (let y = 0; y < speelveld.length; y++) {
      // Met deze lus lopen we langs alle kaarten
      if (speelveld[y].classList.contains("flipped")) {
        // Is de kaart omgedraaid?
        flipCard(y); // Zo ja, dan terug draaien
      }
      speelveld[y].removeEventListener("click", clickOnCard); // Stop klikken
    }
  }
}

function getCardImageTag(card_index) {
  return (
    '<img  class="play-card-img" src="img/' +
    cards[card_index] +
    '.jpg"  alt="play-card"/>'
  );
}

// CODE TIM EN MAARTEN!!------------------------------------------------

const NO_CARD_CLICKED = -1; // -1 kan geen index waarde zijn, daarom hebben deze waarde hier gekozen
const FIRST_CARD_CLICKED = 0; // Index 0 in de array cards_clicked
const LAST_CARD_CLICKED = 1; // Index 1 in de array cards_clicked

let cards_clicked = [NO_CARD_CLICKED, NO_CARD_CLICKED];

function flipCard(card_index) {
  speelveld[card_index].children[CARD_FRONT].innerHTML =
    getCardImageTag(card_index); // Toon de afbeelding
  speelveld[card_index].classList.add("flipped");

  if (cards_clicked[FIRST_CARD_CLICKED] === NO_CARD_CLICKED) {
    return getCardImageTag(card_index);
  } else if (cards_clicked[LAST_CARD_CLICKED] === NO_CARD_CLICKED) {
    return getCardImageTag(card_index);
  }
}

function unflipCard(card_index) {
  speelveld[card_index].classList.remove("flipped");
  speelveld[card_index].children[CARD_FRONT].innerHTML = ""; // We gaan de img-tag ook weer verwijderen
}

/* UNUSED FUNCTION */

// function deleteCard(kaartNr1, kaartNr2) {
//   speelveld[kaartNr1].children[CARD_FRONT].remove("innerHTML");
//   speelveld[kaartNr1].children[CARD_BACK].remove("innerHTML");
//
//   speelveld[kaartNr2].children[CARD_FRONT].remove("innerHTML");
//   speelveld[kaartNr2].children[CARD_BACK].remove("innerHTML");
// }

function clickOnCard(event) {
  let cellNumber =
    event.target.parentElement.parentElement.parentElement.cellIndex;
  let rowNumber =
    event.target.parentElement.parentElement.parentElement.parentElement
      .rowIndex;
  let cardNumber = rowNumber * 4 + cellNumber;

  if (cards_clicked[FIRST_CARD_CLICKED] === NO_CARD_CLICKED) {
    // index cards_clicked[0] = NO_CARD_CLICKED

    kaart1 = flipCard(cardNumber);
    kaartNr1 = cardNumber;
    speelveld[kaartNr1].removeEventListener("click", clickOnCard);

    cards_clicked = [FIRST_CARD_CLICKED, NO_CARD_CLICKED]; // cards_clicked = [FIRST_CARD_CLICKED, NO_CARD_CLICKED];

    console.log(cards_clicked);
  } else if (cards_clicked[LAST_CARD_CLICKED] === NO_CARD_CLICKED) {
    kaart2 = flipCard(cardNumber);
    kaartNr2 = cardNumber;
    cards_clicked = [FIRST_CARD_CLICKED, LAST_CARD_CLICKED];

    for (let index = 0; index < speelveld.length; index++) {
      speelveld[index].removeEventListener("click", clickOnCard);
    }

    cardCheck(kaart1, kaart2);
  }
}

//   SCORE OPTELLEN

score_1 = 0;
score_2 = 0;
score_3 = 0;

function countScore() {
  if (huidige_speler === SPELER1) {
    score_1++;
    score_3++;
  } else {
    score_2++;
    score_3++;
  }

  let score_speler_1 = score_1; // spiegeling
  let score_speler_2 = score_2;
  let score_totaal = score_3;

  let lengte_1 = score_speler_1 * 50 + 50; // plaatje speler 1
  let breedte_1 = score_speler_1 * 50 + 50;
  let lengte_2 = score_speler_2 * 50 + 50; // plaatje speler 2
  let breedte_2 = score_speler_2 * 50 + 50;

  document.getElementById("score-speler-1").innerHTML = score_speler_1;
  document.getElementById("score-speler-2").innerHTML = score_speler_2;

  scorePlaatje(lengte_1, breedte_1, lengte_2, breedte_2);

  if (score_totaal === 8) {
    endRound(score_speler_1, score_speler_2);
  }
}

function scorePlaatje(plaatje1, plaatje2, plaatje3, plaatje4) {
  plaatje1 = plaatje1.toString() + "px";
  plaatje2 = plaatje2.toString() + "px";
  plaatje3 = plaatje3.toString() + "px";
  plaatje4 = plaatje4.toString() + "px";

  if (huidige_speler === SPELER1) {
    document.getElementById("image-speler-1").style.length = plaatje1;
    document.getElementById("image-speler-1").style.width = plaatje2;
  } else {
    document.getElementById("image-speler-2").style.length = plaatje3;
    document.getElementById("image-speler-2").style.width = plaatje4;
  }
}

function cardCheck(kaart1, kaart2) {
  if (kaart1 === kaart2) {
    setTimeout(success, 3000);
    cards_clicked = [NO_CARD_CLICKED, NO_CARD_CLICKED];
  } else {
    setTimeout(fail, 3000);
    changeCurrentPlayer();
    cards_clicked = [NO_CARD_CLICKED, NO_CARD_CLICKED];
  }
}

//   TOT HIER KLOPT ALLES !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

function showCurrentPlayer() {
  if (huidige_speler === SPELER1) {
    naam_speler_1.style.color = "red";
    naam_speler_2.style.color = "black";
  } else if (huidige_speler === SPELER2) {
    naam_speler_1.style.color = "black";
    naam_speler_2.style.color = "red";
  } else {
    naam_speler_1.style.color = "black";
    naam_speler_2.style.color = "black";
  }
}

function changeCurrentPlayer() {
  if (huidige_speler === SPELER1) {
    huidige_speler = SPELER2;
    naam_speler_1.style.color = "black";
    naam_speler_2.style.color = "red";
  } else {
    huidige_speler = SPELER1;
    naam_speler_1.style.color = "red";
    naam_speler_2.style.color = "black";
  }
}

function fail() {
  unflipCard(kaartNr1);
  unflipCard(kaartNr2);

  for (let index = 0; index < speelveld.length; index++) {
    speelveld[index].addEventListener("click", clickOnCard);
  }
}

function success() {
  used_cards.push(kaartNr1);
  used_cards.push(kaartNr2);

  for (let index = 0; index < speelveld.length; index++) {
    speelveld[index].addEventListener("click", clickOnCard);
  }

  used_cards.forEach(unclickableCard);

  function unclickableCard(item) {
    speelveld[item].removeEventListener("click", clickOnCard);
  }
  countScore();
}
function endRound(score_speler_1, score_speler_2) {
  if (score_speler_1 < score_speler_2) {
    alert("Gefeliciteerd " + naam_opgeven_2 + ",VENI VIDI VICI!");
    location.reload();
  } else if (score_speler_1 > score_speler_2) {
    alert("Gefeliciteerd " + naam_opgeven_1 + ",VENI VIDI VICI!");
    location.reload();
  } else if (score_speler_1 === score_speler_2) {
    alert("Gelijkspel!");
    location.reload();
  }
}

//  NOG DOORNEMEN

function shuffleCards() {
  let i;
  let j = 0;
  let temp = null;

  for (i = cards.length - 1; i > 0; i -= 1) {
    j = Math.floor(Math.random() * (i + 1));
    temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }
}

function resetScores() {
  ronde_scores[0] = 0;
  ronde_scores[1] = 0;
}

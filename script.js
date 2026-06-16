// ---------------------------------------------------------------
// 1. GRAB ALL THE DOM ELEMENTS WE NEED
// ---------------------------------------------------------------

var sliderTrack     = document.getElementById("slider-track");
var prevBtn         = document.getElementById("prev-btn");
var nextBtn         = document.getElementById("next-btn");
var playBtn         = document.getElementById("play-btn");

var playerScoreEl   = document.getElementById("player-score");
var computerScoreEl = document.getElementById("computer-score");
var roundNumberEl   = document.getElementById("round-number");

var playerBattleImg    = document.getElementById("player-battle-img");
var computerBattleImg  = document.getElementById("computer-battle-img");
var playerPlaceholder  = document.getElementById("player-placeholder");
var computerPlaceholder = document.getElementById("computer-placeholder");

var roundResultEl   = document.getElementById("round-result");
var roundResultText = document.getElementById("round-result-text");

var modalBackdrop   = document.getElementById("modal-backdrop");
var modalIcon       = document.getElementById("modal-icon");
var modalTitle      = document.getElementById("modal-title");
var modalSub        = document.getElementById("modal-sub");
var modalPlayerScore    = document.getElementById("modal-player-score");
var modalComputerScore  = document.getElementById("modal-computer-score");
var playAgainBtn    = document.getElementById("play-again-btn");

// Grab all 3 slide <div> elements as an array-like list
var slides = document.querySelectorAll(".slide");

// Grab all 3 dot buttons
var dots = document.querySelectorAll(".dot");

// ---------------------------------------------------------------
// 2. GAME STATE VARIABLES
//    These track everything about the current game.
// ---------------------------------------------------------------

var currentSlide   = 0;    // which slide is showing (0, 1, or 2)
var playerScore    = 0;
var computerScore  = 0;
var currentRound   = 1;
var totalRounds    = 5;
var gameOver       = false;

// The three choices — index matches currentSlide
var choices = ["rock", "paper", "scissors"];

// Image paths for each choice (so we can show them in the battle area)
var choiceImages = {
  rock:     "rock.png",
  paper:    "paper.png",
  scissors: "scissors.png"
};

// ---------------------------------------------------------------
// 3. THE SLIDER FUNCTIONS
// ---------------------------------------------------------------

/*
  HOW THE SLIDER WORKS:
  ---------------------
  The .slider-track holds all 3 slides side by side.
  Its total width is 300% (3 × 100%).
  Each individual slide is 33.33% wide.

  To show slide 0: translateX(  0%)   — track stays in place
  To show slide 1: translateX(-33.33%) — track shifts left by one slide width
  To show slide 2: translateX(-66.66%) — track shifts left by two slide widths

  CSS transition does the smooth animation automatically!
*/

function goToSlide(index) {
  currentSlide = index;

  // Calculate how far to move the track (in percent of the whole track width)
  // Each slide is 1/3 of the track = 33.333...%
  var slideWidthPercent = 100 / 3;
  var translateAmount   = -(index * slideWidthPercent);

  // Apply the CSS transform — this is the magic!
  sliderTrack.style.transform = "translateX(" + translateAmount + "%)";

  // Update which slide looks "active" (highlighted background)
  updateActiveSlide(index);

  // Update the dot indicators
  updateDots(index);
}

function updateActiveSlide(activeIndex) {
  // Loop through every slide and remove/add the active class
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active-slide");
  }
  slides[activeIndex].classList.add("active-slide");
}

function updateDots(activeIndex) {
  // Loop through every dot and remove/add the active class
  for (var i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[activeIndex].classList.add("active");
}

// ---------------------------------------------------------------
// 4. SLIDER EVENT LISTENERS
// ---------------------------------------------------------------

// Previous button → go one slide to the left
prevBtn.addEventListener("click", function() {
  if (currentSlide > 0) {
    goToSlide(currentSlide - 1);
  } else {
    // Wrap around to the last slide
    goToSlide(slides.length - 1);
  }
});

// Next button → go one slide to the right
nextBtn.addEventListener("click", function() {
  if (currentSlide < slides.length - 1) {
    goToSlide(currentSlide + 1);
  } else {
    // Wrap around to the first slide
    goToSlide(0);
  }
});

// Dot buttons → jump directly to that slide
// We use a for loop because querySelectorAll doesn't have forEach in older JS
for (var d = 0; d < dots.length; d++) {
  for (let d = 0; d < dots.length; d++) {
  dots[d].addEventListener("click", function() {
    goToSlide(d);
  });
}
}

// ---------------------------------------------------------------
// 5. THE GAME LOGIC FUNCTIONS
// ---------------------------------------------------------------

function getComputerChoice() {
  var randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

/*
  determineWinner() returns:
  - "human"    → player wins this round
  - "computer" → computer wins this round
  - "tie"      → it's a draw
*/
function determineWinner(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "tie";
  }

  if (
    (humanChoice === "rock"     && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper")   ||
    (humanChoice === "paper"    && computerChoice === "rock")
  ) {
    return "human";
  }

  return "computer";
}

// ---------------------------------------------------------------
// 6. UPDATE THE UI AFTER EACH ROUND
// ---------------------------------------------------------------

function showBattleImages(humanChoice, computerChoice) {
  // Set the image sources
  playerBattleImg.src   = choiceImages[humanChoice];
  playerBattleImg.alt   = humanChoice;
  computerBattleImg.src = choiceImages[computerChoice];
  computerBattleImg.alt = computerChoice;

  // Hide the "?" placeholders
  playerPlaceholder.classList.add("hidden");
  computerPlaceholder.classList.add("hidden");

  // Remove hidden, then add show class to trigger CSS transform animation
  playerBattleImg.classList.remove("hidden");
  computerBattleImg.classList.remove("hidden");

  playerBattleImg.classList.add("show");
  computerBattleImg.classList.add("show");
}

function resetBattleImages() {
  playerBattleImg.classList.remove("show");
  computerBattleImg.classList.remove("show");
  playerBattleImg.classList.add("hidden");
  computerBattleImg.classList.add("hidden");
  playerPlaceholder.classList.remove("hidden");
  computerPlaceholder.classList.remove("hidden");
}

function updateScoreboard() {
  playerScoreEl.textContent   = playerScore;
  computerScoreEl.textContent = computerScore;
  roundNumberEl.textContent   = currentRound;
}

function showRoundResult(winner, humanChoice, computerChoice) {
  // Remove all result classes first
  roundResultEl.classList.remove("win", "lose", "tie");

  var message = "";

  if (winner === "tie") {
    message = "🤝 It's a tie! Both chose " + humanChoice + ".";
    roundResultEl.classList.add("tie");
  } else if (winner === "human") {
    message = "✅ You win this round! " + humanChoice + " beats " + computerChoice + "!";
    roundResultEl.classList.add("win");
  } else {
    message = "❌ CPU wins this round! " + computerChoice + " beats " + humanChoice + ".";
    roundResultEl.classList.add("lose");
  }

  roundResultText.textContent = message;
}



// ---------------------------------------------------------------
// 7. END-GAME MODAL
// ---------------------------------------------------------------

function showModal() {
  // Remove old result classes from title
  modalTitle.classList.remove("win", "lose", "tie");

  if (playerScore > computerScore) {
    modalIcon.textContent  = "🏆";
    modalTitle.textContent = "You Win!";
    modalTitle.classList.add("win");
    modalSub.textContent   = "Amazing job! You beat the CPU!";
  } else if (computerScore > playerScore) {
    modalIcon.textContent  = "💀";
    modalTitle.textContent = "You Lost!";
    modalTitle.classList.add("lose");
    modalSub.textContent   = "Better luck next time!";
  } else {
    modalIcon.textContent  = "🤝";
    modalTitle.textContent = "It's a Draw!";
    modalTitle.classList.add("tie");
    modalSub.textContent   = "Perfectly balanced — try again?";
  }

  modalPlayerScore.textContent   = "You: "  + playerScore;
  modalComputerScore.textContent = "CPU: " + computerScore;

  // Show the modal (CSS transition handles the fade + slide)
  modalBackdrop.classList.add("visible");
}

function hideModal() {
  modalBackdrop.classList.remove("visible");
}

// ---------------------------------------------------------------
// 8. PLAY A ROUND
// ---------------------------------------------------------------

playBtn.addEventListener("click", function() {
  // Don't do anything if the game is already over
  if (gameOver) return;

  var humanChoice    = choices[currentSlide];
  var computerChoice = getComputerChoice();
  var winner         = determineWinner(humanChoice, computerChoice);

  // Update scores
  if (winner === "human") {
    playerScore++;
  } else if (winner === "computer") {
    computerScore++;
  }

  // Update the UI
  showBattleImages(humanChoice, computerChoice);
  showRoundResult(winner, humanChoice, computerChoice);
  updateScoreboard();

  // Check if the game is over
  if (currentRound === totalRounds) {
    gameOver = true;
    playBtn.disabled = true;

    // Wait a moment so the player can see the last round result,
    // then show the final modal
    setTimeout(function() {
      showModal();
    }, 1500);
  } else {
    // Prepare for the next round
    currentRound++;
    roundNumberEl.textContent = currentRound;

    // Reset the battle images after a short delay so the player
    // can see the result before it disappears
    setTimeout(function() {
      resetBattleImages();
    }, 1200);
  }
});

// ---------------------------------------------------------------
// 9. PLAY AGAIN
// ---------------------------------------------------------------

playAgainBtn.addEventListener("click", function() {
  // Reset all game state variables
  playerScore   = 0;
  computerScore = 0;
  currentRound  = 1;
  gameOver      = false;

  // Reset the UI
  updateScoreboard();
  resetBattleImages();

  roundResultEl.classList.remove("win", "lose", "tie");
  roundResultText.textContent = "Choose your weapon below!";

  playBtn.disabled = false;

  hideModal();
});

// ---------------------------------------------------------------
// 10. INITIALISE — run once when the page loads
// ---------------------------------------------------------------

// Show slide 0 as the starting slide
goToSlide(0);

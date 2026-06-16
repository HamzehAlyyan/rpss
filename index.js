
let playerScoreEl = document.querySelector("#player-score")
let computerScoreEl = document.querySelector("#computer-score");
let roundNumberEl = document.querySelector("#round-number")

let playBtn = document.querySelector("#play-btn");

let computerBattleImg = document.querySelector("#computer-battle-img")
let computerPlaceholder = document.querySelector("#computer-placeholder");

let playerBattleImg = document.querySelector("#player-battle-img");
let playerPlaceholder = document.querySelector("#player-placeholder");

let roundResultText = document.querySelector("#round-result-text");
let roundResultEl = document.querySelector("#round-result")

let sliderTrack = document.querySelector("#slider-track");
let prevBtn = document.querySelector("#prev-btn")
let nextBtn = document.querySelector("#next-btn")
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");

console.log(slides)

let playerScore = 0;
let computerScore = 0;
let currentRound = 1;
let currentSlide = 0;

let choices = ['rock', 'paper', 'scissors'];


function goToSlide(index){
    currentSlide = index;
    let translateAmount = -index* 33;
    sliderTrack.style.transform="translateX("+translateAmount+"%)";
    updateDots(index);
}

prevBtn.addEventListener("click", function(){
    if(currentSlide > 0){
        goToSlide(currentSlide-1)
    }else{
        goToSlide(slides.length-1);
    }
})
nextBtn.addEventListener("click", function(){
    if(currentSlide < slides.length-1){
        goToSlide(currentSlide+1);
    }
    else{
        goToSlide(0)
    }
})
for(let i = 0; i<dots.length;i++){
    dots[i].addEventListener("click", function(){
        goToSlide(i);
    })
}
function updateDots(activeIndex){
    for(let i =0;i<dots.length;i++){
        dots[i].classList.remove('active');
    }
    dots[activeIndex].classList.add('active');
}

function getComputerChoice() {
    var randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function determineWinner(humanChoice, computerChoice){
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


playBtn.addEventListener("click", function(){
    let computerChoice = getComputerChoice();
    let humanChoice = choices[currentSlide];
    let winner = determineWinner(humanChoice, computerChoice);

    if(winner === "human"){
        playerScore++;
    }
    else if(winner ==="computer"){
        computerScore++;
    }

    currentRound++
    updateScoreboard();
    showBattleImages(humanChoice, computerChoice);
    showRoundResult(winner, humanChoice, computerChoice);

})

function updateScoreboard() {
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    roundNumberEl.textContent = currentRound;
}

function showBattleImages(humanChoice, computerChoice){
    playerBattleImg.src = humanChoice+".png";
    playerBattleImg.alt = humanChoice;
    computerBattleImg.src = computerChoice+".png";
    computerBattleImg.alt = computerChoice;

    playerBattleImg.classList.remove("hidden");
    computerBattleImg.classList.remove("hidden");

     playerBattleImg.classList.add("show");
    computerBattleImg.classList.add("show");

    computerPlaceholder.classList.add("hidden");
    playerPlaceholder.classList.add("hidden");
}

function showRoundResult(winner, humanChoice, computerChoice){
    roundResultEl.classList.remove("tie", "win", "lose");
   let message = "";
    if(winner === "tie"){
        message = "Its a tie! Both Chose: " + humanChoice;
        roundResultEl.classList.add("tie");
    }
    else if(winner === "human"){
        message = "You win this round! " + humanChoice.toUpperCase() + " beats " +computerChoice.toUpperCase();
        roundResultEl.classList.add("win")
    }else{
        message = "Computer wins this round! " + computerChoice + " beats " + humanChoice;
        roundResultEl.classList.add("lose");
    }
    roundResultText.textContent = message;
}
const win = 40
document.getElementById('target').innerText = win;
let scores = [0, 0];
let activePlayer = Math.random() < 0.5 ? 0 : 1; 
let nobodyWon = true

currentPlayer();

function rollDice() {
    if(!nobodyWon)return;

    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;

    document.getElementById('diceResult').innerText += '';
    dices(dice1)
    dices(dice2)
    if (dice1 === dice2) {
        scores[activePlayer] = 0;
        setScores();
        passTurn(); 
    } else {
        scores[activePlayer] += (dice1 + dice2);
        setScores();

        if (scores[activePlayer] >= win) {
            document.getElementById('diceResult').innerText = `Player ${activePlayer + 1} Won!`;
            document.getElementById(`p${activePlayer}`).classList.add('winner');
            nobodyWon= false;
        }
    }
}
  function dices(num){
            const src = document.getElementById("diceResult");
            const img = document.createElement("img");
            img.src = `dice-${num}.png`
            src.appendChild(img);
           
        }

function passTurn() {
    if (!nobodyWon) return;
    activePlayer = activePlayer === 0 ? 1 : 0;
    currentPlayer();
}

function setScores() {
    document.getElementById('score0').innerText = scores[0];
    document.getElementById('score1').innerText = scores[1];
}

function currentPlayer() {
    document.getElementById('p0').className = activePlayer === 0 ? 'player active' : 'player';
    document.getElementById('p1').className = activePlayer === 1 ? 'player active' : 'player';
}
let level = 1;
let firstCard = null;
let secondCard = null;
let lockBoard = false;

const levelCards = {
    1: ["🍎","🍎","🍌","🍌"],
    2: ["🍎","🍎","🍌","🍌","🍇","🍇","🍊","🍊"],
    3: ["🍎","🍎","🍌","🍌","🍇","🍇","🍊","🍊","🍓","🍓","🥝","🥝"]
};

function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

function loadLevel() {
    document.getElementById("level").textContent = level;
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";

    let cards = [...levelCards[level]];
    shuffle(cards);

    cards.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === firstCard) return;

    this.textContent = this.dataset.symbol;
    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        resetCards();
        checkLevelComplete();
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.textContent = "";
            secondCard.textContent = "";
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetCards();
        }, 1000);
    }
}

function resetCards() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function checkLevelComplete() {
    const flipped = document.querySelectorAll(".flipped");
    if (flipped.length === levelCards[level].length) {
        setTimeout(() => {
            alert("Level Completed!");
            level++;
            if (level > 3) {
                alert("🎉 You completed all levels!");
                level = 1;
            }
            loadLevel();
        }, 500);
    }
}

function restartGame() {
    level = 1;
    loadLevel();
}

loadLevel();

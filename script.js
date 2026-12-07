
// =====================================
// MINDLABZ - COMPLETE JAVASCRIPT
// =====================================


// =====================================
// 1. GAME QUESTIONS
// =====================================

const pastTenseQuestions = [
    {
        question: "Yesterday, I ____ to the beach with my family.",
        answers: ["A. go", "B. went", "C. going"],
        correct: 1
    },
    {
        question: "Last night, she ____ a movie.",
        answers: ["A. watched", "B. watch", "C. watching"],
        correct: 0
    },
    {
        question: "We ____ football last Sunday.",
        answers: ["A. play", "B. playing", "C. played"],
        correct: 2
    },
    {
        question: "He ____ breakfast this morning.",
        answers: ["A. ate", "B. eat", "C. eating"],
        correct: 0
    },
    {
        question: "They ____ to school yesterday.",
        answers: ["A. go", "B. went", "C. goes"],
        correct: 1
    }
];

const timeOrderQuestions = [
    {
        question: "____, I woke up early in the morning. Then, I brushed my teeth.",
        answers: ["A. First", "B. Finally", "C. After that"],
        correct: 0
    },
    {
        question: "We had breakfast. ____, we went to school.",
        answers: ["A. Finally", "B. Then", "C. First"],
        correct: 1
    },
    {
        question: "We visited the museum. ____, we took some pictures.",
        answers: ["A. Finally", "B. First", "C. After that"],
        correct: 2
    },
    {
        question: "I played with my friends. ____, we ate lunch together.",
        answers: ["A. First", "B. Then", "C. Finally"],
        correct: 1
    },
    {
        question: "____, we arrived home and went to bed.",
        answers: ["A. Finally", "B. First", "C. Then"],
        correct: 0
    }
];


// =====================================
// 2. GAME VARIABLES
// =====================================

let currentGame = "past";
let currentQuestions = pastTenseQuestions;

let currentQuestion = 0;
let score = 0;
let answered = false;
let timeLeft = 30;
let timerInterval = null;


// =====================================
// 3. PAGE ELEMENTS
// =====================================

const homePage = document.getElementById("home");
const gamesPage = document.getElementById("games");
const playPage = document.getElementById("past-game");
const leaderboardPage = document.getElementById("leaderboard");
const footerPage = document.querySelector("footer");


// =====================================
// 4. GAME ELEMENTS
// =====================================

const questionText = document.querySelector(".question");
const answerButtons = document.querySelectorAll(".answer-options button");
const feedback = document.querySelector(".feedback");
const questionInfo = document.querySelectorAll(".question-info span");
const questionInfoContainer = document.querySelector(".question-info");
const questionCard = document.querySelector(".question-card");
const answerOptions = document.querySelector(".answer-options");
const gameTitle = document.querySelector(".play-container h2");


// =====================================
// 5. CREATE START SCREEN
// =====================================

const startScreen = document.createElement("div");

startScreen.className = "start-screen";

startScreen.innerHTML = `
    <div class="start-icon">🚀</div>

    <p class="start-tagline">MINDLABZ CHALLENGE</p>

    <h2 class="start-title">Are You Ready?</h2>

    <p class="start-description">
        Get ready to test your English skills!
        You have 30 seconds for each question.
    </p>

    <div class="start-details">
        <div>⏱ 30 Seconds</div>
        <div>⭐ 10 XP per correct answer</div>
        <div>📝 5 Questions</div>
    </div>

    <button id="start-game-button" class="start-game-button">
        START GAME →
    </button>
`;

questionCard.appendChild(startScreen);


// =====================================
// 6. CREATE TIMER AND PROGRESS BAR
// =====================================

const gameStatus = document.createElement("div");

gameStatus.className = "game-status";

gameStatus.innerHTML = `
    <div class="timer-display">
        ⏱ <span id="timer">00:30</span>
    </div>

    <div class="progress-container">
        <div class="progress-label">
            <span>GAME PROGRESS</span>
            <span id="progress-text">0%</span>
        </div>

        <div class="progress-track">
            <div id="progress-bar"></div>
        </div>
    </div>
`;

questionCard.insertBefore(
    gameStatus,
    questionCard.querySelector("h3")
);

const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");


// =====================================
// 7. CREATE RESULT SCREEN
// =====================================

const resultScreen = document.createElement("div");

resultScreen.className = "result-screen";
resultScreen.style.display = "none";

questionCard.appendChild(resultScreen);


// =====================================
// 8. CREATE NEXT BUTTON
// =====================================

const nextButton = document.createElement("button");

nextButton.textContent = "Next Question →";
nextButton.className = "next-button";
nextButton.style.display = "none";

questionCard.appendChild(nextButton);


// =====================================
// 9. LEADERBOARD STORAGE
// =====================================

function getLeaderboardScores() {

    try {
        return JSON.parse(
            localStorage.getItem("mindlabzLeaderboard") || "[]"
        );
    } catch (error) {
        return [];
    }

}


function saveScoreToLeaderboard() {

    let playerName = "Player";

    try {

        playerName = localStorage.getItem("mindlabzPlayerName");

        if (!playerName) {

            const enteredName = prompt(
                "Enter your player name for MindLabz:"
            );

            playerName = enteredName
                ? enteredName.trim()
                : "Player";

            if (!playerName) {
                playerName = "Player";
            }

            localStorage.setItem(
                "mindlabzPlayerName",
                playerName
            );

        }

    } catch (error) {
        playerName = "Player";
    }

    const leaderboard = getLeaderboardScores();

    leaderboard.push({
        name: playerName,
        xp: score
    });

    leaderboard.sort((a, b) => b.xp - a.xp);

    const topScores = leaderboard.slice(0, 10);

    try {

        localStorage.setItem(
            "mindlabzLeaderboard",
            JSON.stringify(topScores)
        );

    } catch (error) {

        console.log("Could not save leaderboard.");

    }

    renderLeaderboard();

}


// =====================================
// 10. DISPLAY LEADERBOARD
// =====================================

function renderLeaderboard() {

    const leaderboardList =
        document.getElementById("leaderboard-list");

    if (!leaderboardList) return;

    const leaderboard = getLeaderboardScores();

    leaderboard.sort((a, b) => b.xp - a.xp);

    leaderboardList.innerHTML = "";

    if (leaderboard.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-leaderboard";

        emptyMessage.textContent =
            "No players yet. Be the first to play!";

        leaderboardList.appendChild(emptyMessage);

        return;

    }

    leaderboard.slice(0, 10).forEach((player, index) => {

        const item = document.createElement("div");

        item.className = "leaderboard-item";

        const rank = document.createElement("span");

        rank.className = "leaderboard-rank";
        rank.textContent = "#" + (index + 1);

        const name = document.createElement("span");

        name.textContent = player.name;

        const xp = document.createElement("span");

        xp.className = "leaderboard-xp";
        xp.textContent = player.xp + " XP";

        item.appendChild(rank);
        item.appendChild(name);
        item.appendChild(xp);

        leaderboardList.appendChild(item);

    });

}


// =====================================
// 11. START TIMER
// =====================================

function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 30;

    timerDisplay.textContent = "00:30";

    timerDisplay.classList.remove("timer-warning");

    timerInterval = setInterval(() => {

        timeLeft--;

        timerDisplay.textContent =
            "00:" + String(timeLeft).padStart(2, "0");

        if (timeLeft <= 10) {

            timerDisplay.classList.add("timer-warning");

        }

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timeIsUp();

        }

    }, 1000);

}


// =====================================
// 12. TIME IS UP
// =====================================

function timeIsUp() {

    if (answered) return;

    answered = true;

    answerButtons.forEach(button => {

        button.disabled = true;

    });

    feedback.textContent =
        "Time's up! ⏰ No XP this time.";

    feedback.style.color = "#ff8585";

    answerButtons[currentQuestions[currentQuestion].correct]
        .style.borderColor = "#70e1a1";

    updateProgress();

    nextButton.style.display = "block";

    nextButton.textContent =
        currentQuestion === currentQuestions.length - 1
            ? "See My Result →"
            : "Next Question →";

}


// =====================================
// 13. UPDATE PROGRESS
// =====================================

function updateProgress() {

    const progress =
        ((currentQuestion + (answered ? 1 : 0)) /
        currentQuestions.length) * 100;

    progressBar.style.width = progress + "%";

    progressText.textContent =
        Math.round(progress) + "%";

}


// =====================================
// 14. SHOW QUESTION
// =====================================

function showQuestion(startClock = true) {

    clearInterval(timerInterval);

    startScreen.style.display = "none";
    resultScreen.style.display = "none";

    gameStatus.style.display = "flex";
    questionText.style.display = "block";
    questionInfoContainer.style.display = "flex";
    answerOptions.style.display = "flex";
    feedback.style.display = "block";

    const q = currentQuestions[currentQuestion];

    questionText.textContent = q.question;

    answerButtons.forEach((button, index) => {

        button.textContent = q.answers[index];
        button.disabled = false;
        button.style.opacity = "1";
        button.style.borderColor = "";

    });

    questionInfo[0].textContent =
        `Question ${currentQuestion + 1} of ${currentQuestions.length}`;

    questionInfo[1].textContent = `⭐ ${score} XP`;

    feedback.textContent = "Select your answer!";

    feedback.style.color = "#bdb4cf";

    nextButton.style.display = "none";

    answered = false;

    updateProgress();

    if (startClock) {

        startTimer();

    } else {

        timerDisplay.textContent = "00:30";

    }

}


// =====================================
// 15. CHECK ANSWER
// =====================================

answerButtons.forEach((button, index) => {

    button.addEventListener("click", function() {

        if (answered) return;

        answered = true;

        clearInterval(timerInterval);

        const correctAnswer =
            currentQuestions[currentQuestion].correct;

        answerButtons.forEach(btn => {

            btn.disabled = true;

        });

        if (index === correctAnswer) {

            score += 10;

            feedback.textContent =
                "Correct! Great job! 🎉 +10 XP";

            feedback.style.color = "#70e1a1";

            this.style.borderColor = "#70e1a1";

        } else {

            feedback.textContent =
                "Not quite! The correct answer is " +
                currentQuestions[currentQuestion]
                    .answers[correctAnswer] + ".";

            feedback.style.color = "#ff8585";

            answerButtons[correctAnswer]
                .style.borderColor = "#70e1a1";

        }

        questionInfo[1].textContent = `⭐ ${score} XP`;

        updateProgress();

        nextButton.textContent =
            currentQuestion === currentQuestions.length - 1
                ? "See My Result →"
                : "Next Question →";

        nextButton.style.display = "block";

    });

});


// =====================================
// 16. NEXT QUESTION
// =====================================

nextButton.addEventListener("click", function() {

    if (currentQuestion >= currentQuestions.length) {

        showStartScreen();

        return;

    }

    currentQuestion++;

    if (currentQuestion < currentQuestions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// =====================================
// 17. RESULT SCREEN
// =====================================

function showResult() {

    clearInterval(timerInterval);

    const correctAnswers = score / 10;
    const percentage = (score / 50) * 100;

    let achievement;
    let message;

    if (percentage === 100) {

        achievement = "PERFECT SCORE!";
        message = "Amazing! You are a true MindLabz Master!";

    } else if (percentage >= 60) {

        achievement = "GREAT JOB!";
        message = "Well done! Keep improving your English!";

    } else if (percentage >= 20) {

        achievement = "GOOD TRY!";
        message = "You're making progress. Keep practicing!";

    } else {

        achievement = "KEEP LEARNING!";
        message = "Don't give up! Every challenge helps you learn.";

    }

    gameStatus.style.display = "none";
    questionText.style.display = "none";
    questionInfoContainer.style.display = "none";
    answerOptions.style.display = "none";
    feedback.style.display = "none";
    startScreen.style.display = "none";

    resultScreen.innerHTML = `
        <div class="result-icon">🏆</div>

        <p class="result-tagline">
            MINDLABZ CHALLENGE COMPLETED
        </p>

        <h2 class="result-title">${achievement}</h2>

        <p class="result-message">${message}</p>

        <div class="result-xp">
            <span class="result-xp-label">TOTAL EXPERIENCE</span>
            <strong>⭐ ${score} XP</strong>
        </div>

        <div class="result-stats">
            <div class="result-stat">
                <strong>${correctAnswers}/5</strong>
                <span>Correct Answers</span>
            </div>

            <div class="result-stat">
                <strong>${percentage}%</strong>
                <span>Accuracy</span>
            </div>
        </div>

        <p class="result-footer">
            Thanks for playing MindLabz!
        </p>
    `;

    resultScreen.style.display = "block";

    nextButton.textContent = "Play Again ↻";

    nextButton.style.display = "block";

    saveScoreToLeaderboard();

}


// =====================================
// 18. START SCREEN
// =====================================

function showStartScreen() {

    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;
    answered = false;

    startScreen.style.display = "block";

    resultScreen.style.display = "none";
    gameStatus.style.display = "none";
    questionText.style.display = "none";
    questionInfoContainer.style.display = "none";
    answerOptions.style.display = "none";
    feedback.style.display = "none";

    nextButton.style.display = "none";

    progressBar.style.width = "0%";
    progressText.textContent = "0%";

}


// =====================================
// 19. START GAME BUTTON
// =====================================

document.getElementById("start-game-button")
    .addEventListener("click", function() {

        currentQuestion = 0;
        score = 0;

        showQuestion(true);

    });


// =====================================
// 20. GAME MODE
// =====================================

function startGameMode(mode) {

    currentGame = mode;

    if (mode === "past") {

        currentQuestions = pastTenseQuestions;

        gameTitle.innerHTML =
            'Past Tense <span>Challenge</span>';

    } else {

        currentQuestions = timeOrderQuestions;

        gameTitle.innerHTML =
            'Time-Order <span>Detective</span>';

    }

    showStartScreen();

    homePage.style.display = "none";
    gamesPage.style.display = "none";
    playPage.style.display = "block";
    leaderboardPage.style.display = "none";

    if (footerPage) {

        footerPage.style.display = "none";

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 21. BACK TO HOME
// =====================================

function backToHome() {

    clearInterval(timerInterval);

    homePage.style.display = "block";
    gamesPage.style.display = "none";
    playPage.style.display = "none";
    leaderboardPage.style.display = "none";

    if (footerPage) {

        footerPage.style.display = "block";

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 22. GAME SELECTION
// =====================================

function startGame() {

    clearInterval(timerInterval);

    homePage.style.display = "none";
    gamesPage.style.display = "block";
    playPage.style.display = "none";
    leaderboardPage.style.display = "none";

    if (footerPage) {

        footerPage.style.display = "none";

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 23. LEADERBOARD NAVIGATION
// =====================================

function showLeaderboard() {

    clearInterval(timerInterval);

    homePage.style.display = "none";
    gamesPage.style.display = "none";
    playPage.style.display = "none";
    leaderboardPage.style.display = "block";

    if (footerPage) {

        footerPage.style.display = "none";

    }

    renderLeaderboard();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 24. CREATE NAVIGATION BUTTONS
// =====================================

// Back to Home

const backHomeButton = document.createElement("button");

backHomeButton.textContent = "← Back to Home";
backHomeButton.className = "page-navigation-button";

backHomeButton.addEventListener("click", backToHome);

gamesPage.prepend(backHomeButton);


// View Leaderboard

const leaderboardButton = document.createElement("button");

leaderboardButton.textContent = "🏆 View Leaderboard";
leaderboardButton.className = "page-navigation-button";

leaderboardButton.addEventListener("click", showLeaderboard);

gamesPage.prepend(leaderboardButton);


// Back to Games

const backGamesButton = document.createElement("button");

backGamesButton.textContent = "← Back to Games";
backGamesButton.className = "page-navigation-button";

backGamesButton.addEventListener("click", startGame);

document.querySelector(".play-container")
    .prepend(backGamesButton);


// =====================================
// 25. GAME BUTTONS
// =====================================

function playPastTense() {

    startGameMode("past");

}

function playTimeOrder() {

    startGameMode("timeOrder");

}


// =====================================
// 26. INITIAL SETUP
// =====================================

homePage.style.display = "block";
gamesPage.style.display = "none";
playPage.style.display = "none";
leaderboardPage.style.display = "none";

if (footerPage) {

    footerPage.style.display = "block";

}

showStartScreen();

renderLeaderboard();


// ==========================================
// MINDLABZ - MAIN JAVASCRIPT
// ==========================================

// PAGE NAVIGATION

const pages = [
    "home",
    "games",
    "teacher-guide",
    "past-game",
    "leaderboard"
];

function showPage(pageId) {
    pages.forEach(id => {
        document.getElementById(id).classList.remove("active-page");
    });

    document.getElementById(pageId).classList.add("active-page");
    window.scrollTo(0, 0);
}

function backToHome() {
    showPage("home");
}

function showGames() {
    showPage("games");
}

function showTeacherGuide() {
    showPage("teacher-guide");
}


// ==========================================
// PAST TENSE CHALLENGE QUESTIONS
// ==========================================

const pastTenseQuestions = [
    {
        question: "Yesterday, I ____ to the beach with my family.",
        answers: ["A. go", "B. went", "C. goes"],
        correct: 1
    },
    {
        question: "She ____ a delicious cake last night.",
        answers: ["A. made", "B. make", "C. makes"],
        correct: 0
    },
    {
        question: "We ____ football after school yesterday.",
        answers: ["A. play", "B. plays", "C. played"],
        correct: 2
    },
    {
        question: "My father ____ a new bicycle last week.",
        answers: ["A. buy", "B. bought", "C. buys"],
        correct: 1
    },
    {
        question: "They ____ very happy during the holiday.",
        answers: ["A. were", "B. are", "C. is"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 30;
let answered = false;


// ==========================================
// PAST TENSE GAME ELEMENTS
// ==========================================

const startScreen = document.getElementById("start-screen");
const pastPlayArea = document.getElementById("past-play-area");
const questionText = document.getElementById("question-text");
const answerButtons = document.querySelectorAll("#answer-options button");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const questionCount = document.getElementById("question-count");
const scoreDisplay = document.getElementById("score-display");


// ==========================================
// START GAME
// ==========================================

function playPastTense() {
    resetPastTense();

    document.getElementById("game-title").innerHTML =
        'Past Tense <span>Challenge</span>';

    document.getElementById("question-info").classList.add("hidden");
    document.getElementById("start-title").textContent = "Are You Ready?";
    document.getElementById("start-description").textContent =
        "Get ready to test your English skills!";
    document.getElementById("start-details").innerHTML = `
        <div>⏱ 30 seconds per question</div>
        <div>⭐ 10 XP per correct answer</div>
        <div>📝 5 questions</div>
    `;

    document.getElementById("start-game-button").textContent =
        "START GAME →";

    document.getElementById("start-game-button").onclick =
        startPastTense;

    startScreen.classList.remove("hidden");
    pastPlayArea.classList.add("hidden");
    document.getElementById("time-order-area").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");

    showPage("past-game");
}

function resetPastTense() {
    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;
    timeLeft = 30;
    answered = false;

    nextButton.classList.add("hidden");
    feedback.textContent = "";
    progressBar.style.width = "0%";
    progressText.textContent = "0%";
    scoreDisplay.textContent = "⭐ 0 XP";
}


// ==========================================
// START PAST TENSE QUESTIONS
// ==========================================

function startPastTense() {
    startScreen.classList.add("hidden");
    pastPlayArea.classList.remove("hidden");
    document.getElementById("question-info").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}


// ==========================================
// LOAD QUESTION
// ==========================================

function loadQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = 30;

    const question = pastTenseQuestions[currentQuestion];

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${pastTenseQuestions.length}`;

    scoreDisplay.textContent = `⭐ ${score} XP`;

    questionText.textContent = question.question;

    feedback.textContent = "Select your answer!";
    feedback.className = "feedback";

    nextButton.classList.add("hidden");

    const progress =
        (currentQuestion / pastTenseQuestions.length) * 100;

    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}%`;

    answerButtons.forEach((button, index) => {
        button.textContent = question.answers[index];
        button.disabled = false;
        button.className = "";
        button.onclick = () => checkAnswer(index);
    });

    updateTimerDisplay();
    startTimer();
}


// ==========================================
// TIMER
// ==========================================

function updateTimerDisplay() {
    timerDisplay.textContent = `00:${String(timeLeft).padStart(2, "0")}`;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);

            if (!answered) {
                timeIsUp();
            }
        }
    }, 1000);
}

function timeIsUp() {
    answered = true;

    answerButtons.forEach(button => {
        button.disabled = true;
    });

    const correctAnswer =
        pastTenseQuestions[currentQuestion].correct;

    answerButtons[correctAnswer].classList.add("correct");

    feedback.textContent = "Time is up! Let's move on.";
    feedback.className = "feedback wrong-feedback";

    nextButton.classList.remove("hidden");
}


// ==========================================
// CHECK ANSWER
// ==========================================

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correctAnswer =
        pastTenseQuestions[currentQuestion].correct;

    answerButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctAnswer) {
        score += 10;

        answerButtons[selectedIndex].classList.add("correct");

        feedback.textContent = "Correct! You earned 10 XP!";
        feedback.className = "feedback correct-feedback";
    } else {
        answerButtons[selectedIndex].classList.add("wrong");
        answerButtons[correctAnswer].classList.add("correct");

        feedback.textContent = "Not quite! Check the correct answer.";
        feedback.className = "feedback wrong-feedback";
    }

    scoreDisplay.textContent = `⭐ ${score} XP`;

    nextButton.classList.remove("hidden");
}


// ==========================================
// NEXT QUESTION
// ==========================================

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < pastTenseQuestions.length) {
        loadQuestion();
    } else {
        finishPastTense();
    }
});


// ==========================================
// FINISH PAST TENSE GAME
// ==========================================

function finishPastTense() {
    clearInterval(timerInterval);

    progressBar.style.width = "100%";
    progressText.textContent = "100%";

    const correctCount = score / 10;
    const accuracy = (correctCount / pastTenseQuestions.length) * 100;

    saveLeaderboard(score);

    showResult(
        "Past Tense Challenge Completed!",
        "🎉",
        "Great job! You have completed the Past Tense Challenge.",
        score,
        `${correctCount}/5`,
        `${accuracy}%`
    );
}


// ==========================================
// TIME-ORDER DETECTIVE
// ==========================================

const beachEvents = [
    "We went swimming.",
    "We arrived at the beach.",
    "We went home.",
    "We ate lunch together."
];

const correctEventOrder = [
    "We arrived at the beach.",
    "We went swimming.",
    "We ate lunch together.",
    "We went home."
];

function playTimeOrder() {
    clearInterval(timerInterval);

    document.getElementById("game-title").innerHTML =
        'Time-Order <span>Detective</span>';

    document.getElementById("question-info").classList.add("hidden");
    startScreen.classList.remove("hidden");
    pastPlayArea.classList.add("hidden");
    document.getElementById("time-order-area").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");

    document.getElementById("start-title").textContent =
        "Become a Time Detective!";

    document.getElementById("start-description").textContent =
        "Arrange the events and write your own short recount paragraph.";

    document.getElementById("start-details").innerHTML = `
        <div>🔎 Arrange four events</div>
        <div>✍️ Write a short recount paragraph</div>
        <div>⏱ Around 5 minutes</div>
    `;

    document.getElementById("start-game-button").textContent =
        "START ACTIVITY →";

    document.getElementById("start-game-button").onclick =
        startTimeOrder;

    showPage("past-game");
}


// ==========================================
// START TIME-ORDER ACTIVITY
// ==========================================

function startTimeOrder() {
    startScreen.classList.add("hidden");
    document.getElementById("time-order-area").classList.remove("hidden");

    document.getElementById("time-order-feedback").classList.add("hidden");
    document.getElementById("recount-answer").value = "";

    const fields = document.getElementById("event-order-fields");

    fields.innerHTML = "";

    const shuffledEvents = [...beachEvents].sort(
        () => Math.random() - 0.5
    );

    for (let i = 0; i < 4; i++) {
        const row = document.createElement("div");
        row.className = "event-order-row";

        const label = document.createElement("label");
        label.textContent = `Event ${i + 1}`;

        const select = document.createElement("select");
        select.className = "event-select";

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Choose an event...";
        select.appendChild(placeholder);

        shuffledEvents.forEach(event => {
            const option = document.createElement("option");
            option.value = event;
            option.textContent = event;
            select.appendChild(option);
        });

        row.appendChild(label);
        row.appendChild(select);
        fields.appendChild(row);
    }

    document.getElementById("submit-time-order").disabled = false;
}


// ==========================================
// SUBMIT TIME-ORDER ANSWER
// ==========================================

document.getElementById("submit-time-order").addEventListener(
    "click",
    submitTimeOrder
);

function submitTimeOrder() {
    const selects = document.querySelectorAll(".event-select");

    const selectedEvents = Array.from(selects).map(
        select => select.value
    );

    const paragraph =
        document.getElementById("recount-answer").value.trim();

    const feedbackBox =
        document.getElementById("time-order-feedback");

    const submitButton =
        document.getElementById("submit-time-order");

    if (selectedEvents.some(event => event === "")) {
        alert("Please arrange all four events first.");
        return;
    }

    if (new Set(selectedEvents).size !== 4) {
        alert("Please choose each event only once.");
        return;
    }

    if (paragraph.length < 10) {
        alert("Please write your recount paragraph before submitting.");
        return;
    }

    const orderIsCorrect = selectedEvents.every(
        (event, index) => event === correctEventOrder[index]
    );

    feedbackBox.classList.remove("hidden");

    feedbackBox.innerHTML = `
        <h3>✓ Activity Submitted!</h3>

        <p><strong>Your event order:</strong></p>
        <ol>
            ${selectedEvents.map(event => `<li>${event}</li>`).join("")}
        </ol>

        <p><strong>Order check:</strong> ${
            orderIsCorrect
                ? "All events are in the correct order."
                : "Some events are not in the correct order. Compare them with the correct sequence below."
        }</p>

        <p><strong>Correct sequence:</strong></p>
        <ol>
            ${correctEventOrder.map(event => `<li>${event}</li>`).join("")}
        </ol>

        <p><strong>Your submitted paragraph:</strong></p>
        <p class="submitted-paragraph"></p>

        <p><em>Teacher's review: Check the event order, past tense, and sequence words in the paragraph.</em></p>

        <button id="time-order-result-button" class="start-game-button">
            SEE MY RESULT →
        </button>
    `;

    feedbackBox.querySelector(".submitted-paragraph").textContent =
        paragraph;

    selects.forEach(select => {
        select.disabled = true;
    });

    document.getElementById("recount-answer").disabled = true;
    submitButton.disabled = true;

    document.getElementById("time-order-result-button").onclick =
        finishTimeOrder;
}


// ==========================================
// TIME-ORDER RESULT
// ==========================================

function finishTimeOrder() {
    showResult(
        "Time-Order Detective Completed!",
        "🕵️",
        "You have completed the activity. Your teacher can review your paragraph and event order.",
        "Submitted",
        "4 Events",
        "Writing"
    );
}


// ==========================================
// GENERAL RESULT SCREEN
// ==========================================

function showResult(title, icon, description, xp, statOne, statTwo) {
    startScreen.classList.add("hidden");
    pastPlayArea.classList.add("hidden");
    document.getElementById("time-order-area").classList.add("hidden");

    const resultScreen =
        document.getElementById("result-screen");

    resultScreen.classList.remove("hidden");

    resultScreen.innerHTML = `
        <div class="result-icon">${icon}</div>

        <h2>${title}</h2>

        <p>${description}</p>

        <div class="result-stats">
            <div class="stat-box">
                <strong>${xp}</strong>
                <span>${typeof xp === "number" ? "TOTAL XP" : "STATUS"}</span>
            </div>

            <div class="stat-box">
                <strong>${statOne}</strong>
                <span>${typeof xp === "number" ? "CORRECT ANSWERS" : "EVENTS"}</span>
            </div>

            <div class="stat-box">
                <strong>${statTwo}</strong>
                <span>${typeof xp === "number" ? "ACCURACY" : "ACTIVITY"}</span>
            </div>
        </div>

        <div class="result-actions">
            <button class="page-navigation-button" onclick="showLeaderboard()">
                VIEW LEADERBOARD
            </button>

            <button class="plain-navigation-button" onclick="showGames()">
                BACK TO GAMES
            </button>
        </div>
    `;

    showPage("past-game");
}


// ==========================================
// LEADERBOARD - LOCAL STORAGE
// ==========================================

function saveLeaderboard(xp) {
    let playerName = localStorage.getItem("mindlabzPlayerName");

    if (!playerName) {
        playerName = prompt("Enter your name for the leaderboard:");

        if (!playerName || !playerName.trim()) {
            playerName = "Anonymous";
        }

        playerName = playerName.trim().slice(0, 25);

        localStorage.setItem("mindlabzPlayerName", playerName);
    }

    let leaderboard = JSON.parse(
        localStorage.getItem("mindlabzLeaderboard") || "[]"
    );

    leaderboard.push({
        name: playerName,
        xp: xp
    });

    leaderboard.sort((a, b) => b.xp - a.xp);

    localStorage.setItem(
        "mindlabzLeaderboard",
        JSON.stringify(leaderboard)
    );
}


// ==========================================
// SHOW LEADERBOARD
// ==========================================

function showLeaderboard() {
    const list = document.getElementById("leaderboard-list");

    const leaderboard = JSON.parse(
        localStorage.getItem("mindlabzLeaderboard") || "[]"
    );

    if (leaderboard.length === 0) {
        list.innerHTML = `
            <p class="empty-leaderboard">
                No players yet. Be the first to play!
            </p>
        `;
    } else {
        list.innerHTML = leaderboard.map((player, index) => `
            <div class="leaderboard-row">
                <span>${index + 1}</span>
                <span>${escapeHTML(player.name)}</span>
                <span>${player.xp} XP</span>
            </div>
        `).join("");
    }

    showPage("leaderboard");
}


// ==========================================
// SAFE TEXT DISPLAY
// ==========================================

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

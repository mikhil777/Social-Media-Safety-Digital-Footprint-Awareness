
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =========================
   PRIVACY CHECKLIST
========================= */

const privacyChecks = document.querySelectorAll(".privacy-check");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");

function updatePrivacyProgress() {

    let completed = 0;

    privacyChecks.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    const total = privacyChecks.length;
    const percentage = (completed / total) * 100;

    progressFill.style.width = percentage + "%";

    progressText.textContent = completed + " / " + total;

    if (completed === total) {
        progressMessage.textContent =
            "Excellent! You have completed all safety checks.";
    } else if (completed >= 4) {
        progressMessage.textContent =
            "Good job! Keep improving your online safety.";
    } else {
        progressMessage.textContent =
            "Continue checking your online safety habits.";
    }
}

privacyChecks.forEach(function (checkbox) {
    checkbox.addEventListener("change", updatePrivacyProgress);
});


/* =========================
   QUIZ QUESTIONS
========================= */

const questions = [
    {
        question: "What is a digital footprint?",
        options: [
            "A mark left by shoes",
            "A record of your online activities",
            "A computer virus",
            "A mobile application"
        ],
        answer: 1,
        explanation:
            "A digital footprint is the information trail created by your online activities."
    },

    {
        question: "What should you do before sharing a personal photo?",
        options: [
            "Share it with everyone",
            "Check privacy and audience settings",
            "Share your location too",
            "Send it to strangers"
        ],
        answer: 1,
        explanation:
            "Always think about your audience and privacy before posting personal photos."
    },

    {
        question: "Which is an example of a strong password?",
        options: [
            "123456",
            "password",
            "Your birth date",
            "A unique long password with mixed characters"
        ],
        answer: 3,
        explanation:
            "A long, unique password is harder to guess. Use a different password for each account."
    },

    {
        question: "What should you do if someone cyberbullies you?",
        options: [
            "Save evidence and report the account",
            "Share your password",
            "Reply with threats",
            "Ignore all support options"
        ],
        answer: 0,
        explanation:
            "Keep evidence, block and report the person, and seek help from someone you trust."
    },

    {
        question: "What is a passive digital footprint?",
        options: [
            "Posting a photo",
            "Writing a comment",
            "Information collected about your online activity",
            "Uploading a video"
        ],
        answer: 2,
        explanation:
            "A passive digital footprint can include information collected through browsing and tracking."
    }
];


/* =========================
   QUIZ FUNCTIONALITY
========================= */

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const quizFeedback = document.getElementById("quizFeedback");
const nextBtn = document.getElementById("nextBtn");
const quizProgressFill = document.getElementById("quizProgressFill");
const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    quizScore.textContent = "Score: " + score;

    questionElement.textContent = current.question;

    optionsElement.innerHTML = "";

    quizFeedback.textContent = "";

    nextBtn.disabled = true;
    nextBtn.style.opacity = "0.5";

    quizProgressFill.style.width =
        (currentQuestion / questions.length) * 100 + "%";

    current.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-btn";

        button.addEventListener("click", function () {
            checkAnswer(index, button);
        });

        optionsElement.appendChild(button);
    });
}


function checkAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const current = questions[currentQuestion];

    const allOptions =
        document.querySelectorAll(".option-btn");

    allOptions.forEach(function (button) {
        button.disabled = true;
    });

    if (selectedIndex === current.answer) {

        score++;

        selectedButton.classList.add("correct");

        quizFeedback.textContent = "Correct answer! ✓";

        quizFeedback.style.color = "#159653";

    } else {

        selectedButton.classList.add("wrong");

        allOptions[current.answer].classList.add("correct");

        quizFeedback.textContent = "Not quite! " + current.explanation;

        quizFeedback.style.color = "#d04444";
    }

    quizScore.textContent = "Score: " + score;

    nextBtn.disabled = false;
    nextBtn.style.opacity = "1";

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "View Result →";
    }
}


nextBtn.addEventListener("click", function () {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showQuizResult();

    }
});


function showQuizResult() {

    questionElement.style.display = "none";
    optionsElement.style.display = "none";
    nextBtn.style.display = "none";
    quizFeedback.style.display = "none";

    quizResult.hidden = false;

    quizProgressFill.style.width = "100%";

    finalScore.textContent =
        "You scored " + score + " out of " +
        questions.length + " questions.";

    if (score === questions.length) {
        finalScore.textContent += " Excellent work!";
    } else if (score >= 3) {
        finalScore.textContent += " Good job! Keep learning.";
    } else {
        finalScore.textContent +=
            " Keep practising your online safety knowledge.";
    }
}


// Restart quiz
restartBtn.addEventListener("click", function () {

    currentQuestion = 0;
    score = 0;

    questionElement.style.display = "block";
    optionsElement.style.display = "grid";
    nextBtn.style.display = "inline-block";
    quizFeedback.style.display = "block";

    quizResult.hidden = true;

    nextBtn.textContent = "Next Question →";

    showQuestion();
});


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    formMessage.textContent =
        "Thank you, " + name +
        "! Your demo message has been validated.";

    contactForm.reset();

});


/* =========================
   COPYRIGHT YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


// Load first quiz question
showQuestion();


const quizData = {
    web: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which tag is used to create a link?",
            options: ["<p>", "<a>", "<h1>", "<img>"],
            answer: 1
        },
        {
            question: "Which language is used for styling web pages?",
            options: ["HTML", "Python", "CSS", "C"],
            answer: 2
        }
    ],

    python: [
        {
            question: "Which keyword is used to define a function?",
            options: ["function", "define", "def", "fun"],
            answer: 2
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "<!--"],
            answer: 1
        },
        {
            question: "Which data type stores True or False?",
            options: ["String", "Integer", "Boolean", "List"],
            answer: 2
        }
    ],

    c: [
        {
            question: "Who developed the C language?",
            options: [
                "James Gosling",
                "Dennis Ritchie",
                "Bjarne Stroustrup",
                "Guido van Rossum"
            ],
            answer: 1
        },
        {
            question: "Which symbol ends a C statement?",
            options: [".", ":", ";", ","],
            answer: 2
        },
        {
            question: "Which function is the starting point of a C program?",
            options: ["start()", "main()", "run()", "begin()"],
            answer: 1
        }
    ]
};

let currentQuiz = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let currentSubject = "";

const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

function startQuiz(subject) {
    currentQuiz = quizData[subject];
    currentSubject = subject;
    currentQuestion = 0;
    score = 0;

    document.querySelector(".quiz-selection").classList.add("hidden");
    resultArea.classList.add("hidden");
    quizArea.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;
    nextButton.disabled = true;

    const question = currentQuiz[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${currentQuiz.length}`;

    document.getElementById("score").textContent = `Score: ${score}`;

    questionElement.textContent = question.question;
    optionsElement.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-btn";

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsElement.appendChild(button);
    });
}

function selectAnswer(index, button) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
    });

    button.classList.add("selected");

    if (index === currentQuiz[currentQuestion].answer) {
        score++;
    }

    document.getElementById("score").textContent = `Score: ${score}`;
    nextButton.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < currentQuiz.length) {
        showQuestion();
    } else {
        showResult();
    }
}


function showResult() {
    quizArea.classList.add("hidden");
    resultArea.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${currentQuiz.length}`;

    // SAVE QUIZ RESULT
    let results = {};

    try {
        results = JSON.parse(
            localStorage.getItem("skillmap-quiz-results") || "{}"
        );
    } catch (error) {
        results = {};
    }

    if (!results[currentSubject]) {
        results[currentSubject] = {
            attempts: 0,
            lastScore: 0,
            total: currentQuiz.length
        };
    }

    results[currentSubject].attempts++;
    results[currentSubject].lastScore = score;
    results[currentSubject].total = currentQuiz.length;

    localStorage.setItem(
        "skillmap-quiz-results",
        JSON.stringify(results)
    );
}

function restartQuiz() {
    resultArea.classList.add("hidden");
    quizArea.classList.add("hidden");
    document.querySelector(".quiz-selection").classList.remove("hidden");
}

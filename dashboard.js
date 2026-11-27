
/* SKILLMAP - PHASE 4 DASHBOARD */

// 1. LEARNING PATH CONFIGURATION

const learningPaths = [
    { key: "web", name: "Web Development", total: 12 },
    { key: "python", name: "Python Programming", total: 12 },
    { key: "c", name: "C Programming", total: 12 }
];


// 2. GET LEARNING PROGRESS

function getLearningProgress(path) {
    try {
        const savedData = JSON.parse(
            localStorage.getItem("skillmap-" + path) || "{}"
        );

        let completed = 0;

        for (let i = 0; i < 12; i++) {
            if (savedData[i] === true) {
                completed++;
            }
        }

        return completed;

    } catch (error) {
        console.error("Error reading learning progress:", error);
        return 0;
    }
}


// 3. UPDATE LEARNING DASHBOARD

function updateLearningDashboard() {
    let totalTopics = 0;
    let totalCompleted = 0;

    learningPaths.forEach(function(path) {
        const completed = getLearningProgress(path.key);
        const percentage = Math.round(
            (completed / path.total) * 100
        );

        totalTopics += path.total;
        totalCompleted += completed;

        document.getElementById(path.key + "-count").textContent =
            completed + " of " + path.total + " topics completed";

        document.getElementById(path.key + "-percent").textContent =
            percentage + "%";

        document.getElementById(path.key + "-bar").style.width =
            percentage + "%";
    });

    const overallPercentage = Math.round(
        (totalCompleted / totalTopics) * 100
    );

    document.getElementById("total-topics").textContent =
        totalTopics;

    document.getElementById("completed-topics").textContent =
        totalCompleted;

    document.getElementById("overall-progress").textContent =
        overallPercentage + "%";
}


// 4. GET QUIZ RESULTS

function getQuizResults() {
    try {
        return JSON.parse(
            localStorage.getItem("skillmap-quiz-results") || "{}"
        );
    } catch (error) {
        console.error("Error reading quiz results:", error);
        return {};
    }
}


// 5. UPDATE QUIZ DASHBOARD

function updateQuizDashboard() {
    const results = getQuizResults();

    let totalAttempts = 0;

    learningPaths.forEach(function(path) {
        const result = results[path.key];

        const scoreElement = document.getElementById(
            path.key + "-score"
        );

        const detailElement = document.getElementById(
            path.key + "-quiz-detail"
        );

        if (result && result.attempts > 0) {
            totalAttempts += result.attempts;

            const percentage = Math.round(
                (result.lastScore / result.total) * 100
            );

            scoreElement.textContent =
                result.lastScore + " / " + result.total;

            detailElement.textContent =
                "Latest score: " + percentage + "% | Attempts: " +
                result.attempts;

        } else {
            scoreElement.textContent = "No attempts";
            detailElement.textContent = "Take your first quiz";
        }
    });

    document.getElementById("quiz-attempts").textContent =
        totalAttempts;
}


// 6. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("show");

        const isExpanded = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isExpanded);
    });
}


// 7. LOAD DASHBOARD

function loadDashboard() {
    updateLearningDashboard();
    updateQuizDashboard();
}

loadDashboard();

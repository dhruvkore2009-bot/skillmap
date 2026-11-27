
// SkillMap - Phase 1 JavaScript

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A NAVIGATION LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
// HOME PAGE PROGRESS TRACKING

function updateHomeProgress() {

    const progress = JSON.parse(
        localStorage.getItem("skillmap-web")
    ) || {};

    const totalTopics = 12;

    const completedTopics = Object.values(progress)
        .filter(value => value === true).length;

    const percentage = Math.round(
        (completedTopics / totalTopics) * 100
    );

    const progressText = document.getElementById("web-progress-text");
    const progressBar = document.getElementById("web-progress-bar");

    if (progressText) {
        progressText.textContent = percentage + "%";
    }

    if (progressBar) {
        progressBar.style.width = percentage + "%";
    }
}

updateHomeProgress();
// HOME PAGE PROGRESS TRACKING

function updateHomeProgress() {

    const totalTopics = 12;

    // WEB DEVELOPMENT
    const webProgress = JSON.parse(
        localStorage.getItem("skillmap-web")
    ) || {};

    const webCompleted = Object.values(webProgress)
        .filter(value => value === true).length;

    const webPercentage = Math.round(
        (webCompleted / totalTopics) * 100
    );

    document.getElementById("web-progress-text").textContent =
        webPercentage + "%";

    document.getElementById("web-progress-bar").style.width =
        webPercentage + "%";


    // PYTHON
    const pythonProgress = JSON.parse(
        localStorage.getItem("skillmap-python")
    ) || {};

    const pythonCompleted = Object.values(pythonProgress)
        .filter(value => value === true).length;

    const pythonPercentage = Math.round(
        (pythonCompleted / totalTopics) * 100
    );

    document.getElementById("python-progress-text").textContent =
        pythonPercentage + "%";

    document.getElementById("python-progress-bar").style.width =
        pythonPercentage + "%";


    // C PROGRAMMING
    const cProgress = JSON.parse(
        localStorage.getItem("skillmap-c")
    ) || {};

    const cCompleted = Object.values(cProgress)
        .filter(value => value === true).length;

    const cPercentage = Math.round(
        (cCompleted / totalTopics) * 100
    );

    document.getElementById("c-progress-text").textContent =
        cPercentage + "%";

    document.getElementById("c-progress-bar").style.width =
        cPercentage + "%";

}

updateHomeProgress();
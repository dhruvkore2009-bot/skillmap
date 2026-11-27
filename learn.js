
/* SKILLMAP - PHASE 2 */

// 1. LEARNING ROADMAP DATA

const roadmaps = {

    web: {
        title: "Web Development Roadmap",
        topics: [
            {
                level: "Beginner",
                name: "HTML Fundamentals",
                description: "Learn headings, paragraphs, links, images and lists."
            },
            {
                level: "Beginner",
                name: "HTML Forms and Tables",
                description: "Understand forms, input fields and tables."
            },
            {
                level: "Beginner",
                name: "CSS Fundamentals",
                description: "Learn colors, fonts, margins, padding and borders."
            },
            {
                level: "Beginner",
                name: "CSS Flexbox and Grid",
                description: "Create professional website layouts."
            },
            {
                level: "Intermediate",
                name: "Responsive Web Design",
                description: "Make websites work on mobile and desktop."
            },
            {
                level: "Intermediate",
                name: "JavaScript Fundamentals",
                description: "Learn variables, data types and operators."
            },
            {
                level: "Intermediate",
                name: "Conditions and Loops",
                description: "Understand if-else, for and while loops."
            },
            {
                level: "Intermediate",
                name: "Functions and Arrays",
                description: "Learn reusable functions and arrays."
            },
            {
                level: "Intermediate",
                name: "DOM Manipulation",
                description: "Make web pages interactive with JavaScript."
            },
            {
                level: "Advanced",
                name: "JavaScript ES6+",
                description: "Learn modern JavaScript features."
            },
            {
                level: "Advanced",
                name: "APIs and Async JavaScript",
                description: "Understand fetch, promises and async code."
            },
            {
                level: "Advanced",
                name: "Final Website Project",
                description: "Build and publish a complete website."
            }
        ]
    },


    python: {
        title: "Python Programming Roadmap",
        topics: [
            {
                level: "Beginner",
                name: "Introduction to Python",
                description: "Understand Python and its uses."
            },
            {
                level: "Beginner",
                name: "Variables and Data Types",
                description: "Learn strings, numbers and Boolean values."
            },
            {
                level: "Beginner",
                name: "Operators and Input",
                description: "Work with operators and user input."
            },
            {
                level: "Beginner",
                name: "Conditions",
                description: "Learn if, elif and else statements."
            },
            {
                level: "Intermediate",
                name: "Loops",
                description: "Understand for and while loops."
            },
            {
                level: "Intermediate",
                name: "Lists and Tuples",
                description: "Store and manage collections of data."
            },
            {
                level: "Intermediate",
                name: "Functions",
                description: "Create reusable blocks of code."
            },
            {
                level: "Intermediate",
                name: "Dictionaries and Sets",
                description: "Learn important Python data structures."
            },
            {
                level: "Intermediate",
                name: "File Handling",
                description: "Read and write files using Python."
            },
            {
                level: "Advanced",
                name: "Object-Oriented Programming",
                description: "Understand classes and objects."
            },
            {
                level: "Advanced",
                name: "Modules and Exceptions",
                description: "Organize code and handle errors."
            },
            {
                level: "Advanced",
                name: "Final Python Project",
                description: "Build a useful Python application."
            }
        ]
    },


    c: {
        title: "C Programming Roadmap",
        topics: [
            {
                level: "Beginner",
                name: "Introduction to C",
                description: "Understand C language and program structure."
            },
            {
                level: "Beginner",
                name: "Variables and Data Types",
                description: "Learn int, float, char and other data types."
            },
            {
                level: "Beginner",
                name: "Input and Output",
                description: "Understand printf and scanf."
            },
            {
                level: "Beginner",
                name: "Operators and Conditions",
                description: "Learn operators, if-else and switch."
            },
            {
                level: "Intermediate",
                name: "Loops",
                description: "Understand for, while and do-while loops."
            },
            {
                level: "Intermediate",
                name: "Arrays and Strings",
                description: "Store and process multiple values."
            },
            {
                level: "Intermediate",
                name: "Functions",
                description: "Create and use functions."
            },
            {
                level: "Intermediate",
                name: "Pointers",
                description: "Understand pointers and memory addresses."
            },
            {
                level: "Intermediate",
                name: "Structures",
                description: "Group related data using structures."
            },
            {
                level: "Advanced",
                name: "Dynamic Memory Allocation",
                description: "Understand dynamic memory concepts."
            },
            {
                level: "Advanced",
                name: "File Handling",
                description: "Read and write files in C."
            },
            {
                level: "Advanced",
                name: "Final C Project",
                description: "Build a complete C programming project."
            }
        ]
    }

};


// 2. SELECTED LEARNING PATH

let currentPath = "";


// 3. SHOW SELECTED ROADMAP

function showRoadmap(path) {

    currentPath = path;

    const roadmap = roadmaps[path];

    if (!roadmap) {
        return;
    }

    document.getElementById("roadmap-title").textContent =
        roadmap.title;

    const container =
        document.getElementById("topics-container");

    container.innerHTML = "";

    let currentLevel = "";

    roadmap.topics.forEach(function(topic, index) {

        // Show level heading
        if (currentLevel !== topic.level) {

            currentLevel = topic.level;

            const levelHeading = document.createElement("h3");

            levelHeading.className = "level-heading";

            levelHeading.textContent = currentLevel;

            container.appendChild(levelHeading);
        }


        // Create topic card
        const item = document.createElement("div");

        item.className = "topic-item";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = getProgress(path, index);

        if (checkbox.checked) {
            item.classList.add("completed");
        }


        // Topic information
        const info = document.createElement("div");

        info.className = "topic-info";

        const heading = document.createElement("h3");

        heading.textContent =
            (index + 1) + ". " + topic.name;

        const description = document.createElement("p");

        description.textContent = topic.description;


        info.appendChild(heading);

        info.appendChild(description);


        // Checkbox event
        checkbox.addEventListener("change", function() {

            saveProgress(path, index, checkbox.checked);

            item.classList.toggle(
                "completed",
                checkbox.checked
            );

            updateProgress(path);

        });


        item.appendChild(checkbox);

        item.appendChild(info);

        container.appendChild(item);

    });


    updateProgress(path);


    // Scroll to roadmap
    document.getElementById("roadmap-section")
        .scrollIntoView({ behavior: "smooth" });

}


// 4. SAVE PROGRESS

function saveProgress(path, index, completed) {

    const key = "skillmap-" + path;

    let progress = JSON.parse(
        localStorage.getItem(key) || "{}"
    );

    progress[index] = completed;

    localStorage.setItem(
        key,
        JSON.stringify(progress)
    );

}


// 5. GET SAVED PROGRESS

function getProgress(path, index) {

    const key = "skillmap-" + path;

    const progress = JSON.parse(
        localStorage.getItem(key) || "{}"
    );

    return progress[index] === true;

}


// 6. UPDATE PROGRESS BAR

function updateProgress(path) {

    const total = roadmaps[path].topics.length;

    let completed = 0;

    roadmaps[path].topics.forEach(function(topic, index) {

        if (getProgress(path, index)) {
            completed++;
        }

    });

    const percentage = Math.round(
        (completed / total) * 100
    );

    document.getElementById("progress-text").textContent =
        percentage + "% Completed (" +
        completed + "/" + total + ")";

    document.getElementById("progress-bar").style.width =
        percentage + "%";

}


// 7. AUTOMATICALLY OPEN SELECTED ROADMAP FROM URL

const urlParams = new URLSearchParams(
    window.location.search
);

const selectedPath = urlParams.get("path");

if (selectedPath && roadmaps[selectedPath]) {

    showRoadmap(selectedPath);

}

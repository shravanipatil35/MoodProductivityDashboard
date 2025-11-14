// ====== TASK TRACKER ======

let addBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", () => {
    let input = document.getElementById("taskInput");

    if (input.value.trim() !== "") {
        let li = document.createElement("li");
        li.innerHTML = `
            ${input.value}
            <button class="deleteBtn">✖</button>
        `;
        taskList.appendChild(li);

        input.value = "";
        saveTasks();
    }
});

// Delete task (using event delegation)
taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("deleteBtn")) {
        event.target.parentElement.remove();
        saveTasks();
    }
});

// Save tasks to browser
function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load saved tasks on page load
taskList.innerHTML = localStorage.getItem("tasks") || "";


// ====== MOOD TRACKING ======

let moodDisplay = document.getElementById("selectedMood");

// Add click event to all mood buttons
document.querySelectorAll(".moodBtn").forEach(button => {
    button.addEventListener("click", () => {
        let mood = button.textContent;
        moodDisplay.textContent = "Selected Mood: " + mood;

        // Save mood in browser
        localStorage.setItem("todayMood", mood);
    });
});

// Load saved mood when page opens
let savedMood = localStorage.getItem("todayMood");
if (savedMood) {
    moodDisplay.textContent = "Selected Mood: " + savedMood;
}

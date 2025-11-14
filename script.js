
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

taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("deleteBtn")) {
        event.target.parentElement.remove();
        saveTasks();
    }
});

taskList.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("completed");
        saveTasks();
    }
});

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

taskList.innerHTML = localStorage.getItem("tasks") || "";

let moodDisplay = document.getElementById("selectedMood");

document.querySelectorAll(".moodBtn").forEach(button => {
    button.addEventListener("click", () => {
        let mood = button.textContent;
        moodDisplay.textContent = "Selected Mood: " + mood;

        localStorage.setItem("todayMood", mood);
    });
});

let savedMood = localStorage.getItem("todayMood");
if (savedMood) {
    moodDisplay.textContent = "Selected Mood: " + savedMood;
}

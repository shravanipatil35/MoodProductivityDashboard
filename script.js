let addBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  let input = document.getElementById("taskInput");

  if (input.value.trim() !== "") {
    let li = document.createElement("li");
    li.textContent = input.value;
    taskList.appendChild(li);

    input.value = "";
  }
});

let moodDisplay = document.getElementById("selectedMood");

document.querySelectorAll(".moodBtn").forEach((button) => {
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

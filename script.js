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

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function(e){
    if (e.key === "Enter") {
        addTask();
    }
});
 function addTask() {
    const text = input.value.trim();

    if (text ==="") {
        alert("Digite uma tarefa!")
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const doneBtn = document.createElement("button")
    doneBtn.textContent = "Concluir";
    doneBtn.style.background = "#2196F3";
    doneBtn.onclick = () => {
        li.classList.toggle("completed");
    };
    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Excluir";
    deleteBtn.style.background = "#f44336";
    deleteBtn.onclick = () => {
        li.remove();
    }
    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";
 }
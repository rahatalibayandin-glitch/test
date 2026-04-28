 function addTask() {
        const input = document.getElementById("taskInput");
        const text = input.value.trim();

        if (text === "") return;

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = text;

        // Отметка выполнено
        span.onclick = () => {
            span.classList.toggle("done");
        };

        // Кнопка удаления
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.className = "delete";
        delBtn.onclick = () => li.remove();

        li.appendChild(span);
        li.appendChild(delBtn);

        document.getElementById("taskList").appendChild(li);

        input.value = "";
    }
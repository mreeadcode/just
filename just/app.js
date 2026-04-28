const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const count = document.getElementById("count");
const clearDoneBtn = document.getElementById("clearDone");
const filterButtons = document.querySelectorAll(".filters button");

let todos = [];
let currentFilter = "all";

/* ---------- ADD TODO ---------- */
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Boş todo əlavə etmək olmaz!");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        done: false
    };

    todos.push(todo);
    input.value = "";

    render();
});

/* ---------- RENDER ---------- */
function render() {
    list.innerHTML = "";

    let filtered = todos;

    if (currentFilter === "active") {
        filtered = todos.filter(t => !t.done);
    } else if (currentFilter === "done") {
        filtered = todos.filter(t => t.done);
    }

    filtered.forEach(todo => {
        const div = document.createElement("div");
        div.className = "todo";

        const span = document.createElement("span");
        span.innerText = todo.text;

        if (todo.done) {
            span.classList.add("done");
        }

        /* Buttons */
        const actions = document.createElement("div");
        actions.className = "actions";

        const doneBtn = document.createElement("button");
        doneBtn.innerText = "Done";
        doneBtn.className = "done-btn";

        doneBtn.onclick = () => {
            todo.done = !todo.done;
            render();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = () => {
            todos = todos.filter(t => t.id !== todo.id);
            render();
        };

        actions.appendChild(doneBtn);
        actions.appendChild(deleteBtn);

        div.appendChild(span);
        div.appendChild(actions);

        list.appendChild(div);
    });

    updateCount();
}

/* ---------- COUNT ---------- */
function updateCount() {
    const total = todos.length;
    count.innerText = `${total} tasks`;
}

/* ---------- CLEAR DONE ---------- */
clearDoneBtn.addEventListener("click", () => {
    todos = todos.filter(t => !t.done);
    render();
});

/* ---------- FILTER ---------- */
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentFilter = btn.dataset.filter;
        render();
    });
});
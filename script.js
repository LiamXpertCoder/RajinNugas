const todoForm = document.getElementById('todoForm');
const todoTitleInput = document.getElementById('todoTitle');
const todoDescInput = document.getElementById('todoDesc');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const taskCounter = document.getElementById('taskCounter');
const clearAllBtn = document.getElementById('clearAllBtn');

let todos = JSON.parse(localStorage.getItem('taskflow_todos')) || [];

function saveTodos() {
  localStorage.setItem('taskflow_todos', JSON.stringify(todos));
}

function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderTodos() {
  todoList.innerHTML = '';

  taskCounter.textContent = `${todos.length} Tugas`;

  if (todos.length === 0) {
    emptyState.hidden = false;
    clearAllBtn.hidden = true;
    return;
  }

  emptyState.hidden = true;
  clearAllBtn.hidden = false;

  todos.forEach((todo) => {
    const card = document.createElement('article');
    card.className = 'todo-item';

    const descriptionText = todo.description.trim()
      ? escapeHTML(todo.description)
      : '<em>Tidak ada deskripsi tambahan.</em>';

    card.innerHTML = `
      <div>
        <h3>${escapeHTML(todo.title)}</h3>
        <p>${descriptionText}</p>
      </div>
      <div class="todo-footer">
        <span class="todo-date">${todo.createdAt}</span>
        <button class="btn-delete" onclick="deleteTodo(${todo.id})">Hapus</button>
      </div>
    `;

    todoList.appendChild(card);
  });
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = todoTitleInput.value.trim();
  const description = todoDescInput.value.trim();

  if (!title) return;

  const now = new Date();
  const formattedDate = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const newTodo = {
    id: Date.now(),
    title: title,
    description: description,
    createdAt: formattedDate
  };

  todos.unshift(newTodo); 
  saveTodos();
  renderTodos();

  // Reset formulir
  todoForm.reset();
  todoTitleInput.focus();
});

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

clearAllBtn.addEventListener('click', () => {
  if (confirm('Yakin ingin menghapus semua daftar tugas?')) {
    todos = [];
    saveTodos();
    renderTodos();
  }
});

renderTodos();

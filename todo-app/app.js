'use strict';

const STORAGE_KEY = 'todo-app.todos';
const MAX_LENGTH = 200;

const FILTERS = {
  all: () => true,
  active: (todo) => !todo.completed,
  completed: (todo) => todo.completed,
};

const EMPTY_MESSAGES = {
  all: 'TODOはまだありません',
  active: '未完了のTODOはありません',
  completed: '完了済みのTODOはありません',
};

const form = document.getElementById('new-todo-form');
const input = document.getElementById('new-todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');
const footer = document.getElementById('footer');
const count = document.getElementById('todo-count');
const clearCompletedButton = document.getElementById('clear-completed');
const filterButtons = document.querySelectorAll('[data-filter]');

let todos = load();
let currentFilter = 'all';

// ---- 保存 / 読み込み（localStorage） ----

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.warn('TODOを保存できませんでした', error);
  }
}

// ---- 状態の変更 ----

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function commit() {
  save();
  render();
}

function addTodo(title) {
  todos.push({ id: createId(), title, completed: false });
  commit();
}

function updateTodo(id, changes) {
  todos = todos.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo));
  commit();
}

function removeTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  commit();
}

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  commit();
}

// ---- 描画 ----

function createItem(todo) {
  const item = document.createElement('li');
  item.className = 'todo-item';
  item.classList.toggle('completed', todo.completed);
  item.dataset.id = todo.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'toggle';
  checkbox.checked = todo.completed;
  checkbox.setAttribute('aria-label', `「${todo.title}」を完了にする`);

  // ユーザー入力は textContent で入れる（HTML として解釈させない）
  const title = document.createElement('span');
  title.className = 'title';
  title.textContent = todo.title;

  const destroy = document.createElement('button');
  destroy.type = 'button';
  destroy.className = 'destroy';
  destroy.textContent = '×';
  destroy.setAttribute('aria-label', `「${todo.title}」を削除`);

  item.append(checkbox, title, destroy);
  return item;
}

function render() {
  const visible = todos.filter(FILTERS[currentFilter]);
  list.replaceChildren(...visible.map(createItem));

  emptyMessage.hidden = visible.length > 0;
  emptyMessage.textContent = EMPTY_MESSAGES[currentFilter];

  const remaining = todos.filter(FILTERS.active).length;
  footer.hidden = todos.length === 0;
  count.textContent = `残り ${remaining} 件`;
  clearCompletedButton.disabled = remaining === todos.length;

  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === currentFilter));
  });
}

// ---- 編集 ----

// 日本語入力の変換確定の Enter / Esc を、確定・取り消しと誤認しないための判定
// （Safari は compositionend の後に keydown が来るため keyCode 229 も見る）
function isComposing(event) {
  return event.isComposing || event.keyCode === 229;
}

function startEditing(item) {
  const todo = todos.find((t) => t.id === item.dataset.id);
  if (!todo) return;

  const editor = document.createElement('input');
  editor.type = 'text';
  editor.className = 'edit';
  editor.value = todo.title;
  editor.maxLength = MAX_LENGTH;
  editor.setAttribute('aria-label', 'TODOを編集');

  item.classList.add('editing');
  item.append(editor);
  editor.focus();
  editor.setSelectionRange(editor.value.length, editor.value.length);

  // Enter・Esc の後に blur も発生しうるので、確定処理は一度だけ行う
  let finished = false;
  const finish = (shouldSave) => {
    if (finished) return;
    finished = true;

    if (!shouldSave) {
      render();
      return;
    }
    const newTitle = editor.value.trim();
    if (newTitle) {
      updateTodo(todo.id, { title: newTitle });
    } else {
      removeTodo(todo.id); // 空にしたら削除
    }
  };

  editor.addEventListener('keydown', (event) => {
    if (isComposing(event)) return;
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
  editor.addEventListener('blur', () => finish(true));
}

// ---- イベント ----

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  addTodo(title);
  input.value = '';
});

list.addEventListener('change', (event) => {
  if (!event.target.matches('.toggle')) return;
  const { id } = event.target.closest('.todo-item').dataset;
  updateTodo(id, { completed: event.target.checked });
});

list.addEventListener('click', (event) => {
  if (!event.target.matches('.destroy')) return;
  removeTodo(event.target.closest('.todo-item').dataset.id);
});

list.addEventListener('dblclick', (event) => {
  if (!event.target.matches('.title')) return;
  startEditing(event.target.closest('.todo-item'));
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener('click', clearCompleted);

render();

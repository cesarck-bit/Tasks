const input = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const list = document.querySelector('#task-list');

// Mensaje de lista vacía, insertado justo después de la lista
const emptyMsg = document.createElement('p');
emptyMsg.textContent = 'Nothing to do 🎉';
emptyMsg.style.textAlign = 'center';
emptyMsg.style.color = '#6b7280';
list.after(emptyMsg);

const STORAGE_KEY = 'tareas';

function updateEmpty() {
  emptyMsg.style.display = list.children.length === 0 ? 'block' : 'none';
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#task-list .task').forEach((li) => {
    tasks.push({
      text: li.querySelector('span').textContent,
      done: li.classList.contains('done'),
    });
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Crea una fila de tarea con su texto, su estado y su botón ✕
function createTask(text, done = false) {
  const li = document.createElement('li');
  li.classList.add('task');
  if (done) li.classList.add('done');

  const span = document.createElement('span');
  span.textContent = text;

  const del = document.createElement('button');
  del.textContent = '✕';
  del.classList.add('delete-btn');
  del.addEventListener('click', (e) => {
    e.stopPropagation(); // evita que el clic también marque la tarea como hecha
    li.remove();
    updateEmpty();
    saveTasks();
  });

  li.append(span, del);
  li.addEventListener('click', () => {
    li.classList.toggle('done');
    saveTasks();
  });

  list.append(li);
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  createTask(text);

  input.value = '';
  input.focus();
  updateEmpty();
  saveTasks();
}

// Lee las tareas guardadas y las vuelve a pintar en la pantalla
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const tasks = JSON.parse(saved);
    tasks.forEach((task) => createTask(task.text, task.done));
  } catch (err) {
    console.error('No se pudieron leer las tareas guardadas:', err);
  }
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Clear completed
const clearDoneBtn = document.querySelector('#clear-done-btn');

clearDoneBtn.addEventListener('click', () => {
  const doneItems = document.querySelectorAll('#task-list .task.done');
  doneItems.forEach((li) => li.remove());
  updateEmpty();
  saveTasks();
});

// Total del super
const priceInput = document.querySelector('#price-input');
const addPriceBtn = document.querySelector('#add-price-btn');
const totalEl = document.querySelector('#total');
const resetTotalBtn = document.querySelector('#reset-total-btn');
let total = 0;

function addPrice() {
  const value = parseFloat(priceInput.value);
  if (isNaN(value) || value < 0) return;

  total += value;
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
  priceInput.value = '';
  priceInput.focus();
}

addPriceBtn.addEventListener('click', addPrice);

priceInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addPrice();
});

resetTotalBtn.addEventListener('click', () => {
  total = 0;
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
  priceInput.value = '';
});

// Arranque: cargar tareas guardadas y revisar el mensaje de lista vacía
loadTasks();
updateEmpty();
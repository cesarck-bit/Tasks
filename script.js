const input = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const list = document.querySelector('#task-list');

// Mensaje de lista vacía, insertado justo después de la lista
const emptyMsg = document.createElement('p');
emptyMsg.textContent = 'Nothing to do 🎉';
emptyMsg.style.textAlign = 'center';
emptyMsg.style.color = '#6b7280';
list.after(emptyMsg);

function updateEmpty() {
  emptyMsg.style.display = list.children.length === 0 ? 'block' : 'none';
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.classList.add('task');

  const span = document.createElement('span');
  span.textContent = text;

  const del = document.createElement('button');
  del.textContent = '✕';
  del.classList.add('delete-btn');
  del.addEventListener('click', (e) => {
    e.stopPropagation(); // evita que el clic también marque la tarea como hecha
    li.remove();
    updateEmpty();
  });

  li.append(span, del);
  li.addEventListener('click', () => li.classList.toggle('done'));
  list.append(li);

  input.value = '';
  input.focus();
  updateEmpty();
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

updateEmpty();

const priceInput = document.querySelector('#price-input');
const addPriceBtn = document.querySelector('#add-price-btn');
const totalEl = document.querySelector('#total');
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

const resetTotalBtn = document.querySelector('#reset-total-btn');

resetTotalBtn.addEventListener('click', () => {
  total = 0;
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
  priceInput.value = '';
});

const clearDoneBtn = document.querySelector('#clear-done-btn');

clearDoneBtn.addEventListener('click', () => {
  const doneItems = document.querySelectorAll('#task-list .task.done');
  doneItems.forEach((li) => li.remove());
  updateEmpty();
});
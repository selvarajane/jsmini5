// STUDENT GRADE
function calculateGrade() {
  let marks = [
    m1.value, m2.value, m3.value, m4.value
  ].map(Number);

  let total = marks.reduce((a, b) => a + b, 0);
  let avg = total / marks.length;

  let grade = "F";
  if (avg >= 90) grade = "A";
  else if (avg >= 75) grade = "B";
  else if (avg >= 50) grade = "C";

  gradeResult.innerText =
    `Total: ${total}, Average: ${avg.toFixed(2)}, Grade: ${grade}`;
}

// GROCERY LIST
let items = [];

function addItem() {
  let item = itemInput.value.trim();
  if (item) {
    items.push(item);
    displayItems();
    itemInput.value = "";
  }
}

function displayItems() {
  itemList.innerHTML = "";
  items.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = item;
    li.onclick = () => {
      items.splice(index, 1);
      displayItems();
    };
    itemList.appendChild(li);
  });
}

// TIP CALCULATOR
function calculateTip() {
  let billAmount = Number(bill.value);
  let tipPercent = Number(tip.value);
  let tipAmount = (billAmount * tipPercent) / 100;
  let total = billAmount + tipAmount;

  tipResult.innerText =
    `Tip: ₹${tipAmount.toFixed(2)} | Total: ₹${total.toFixed(2)}`;
}

// TODO LIST
let tasks = [];

function addTask() {
  let task = taskInput.value.trim();
  if (task) {
    tasks.push(task);
    showTasks();
    taskInput.value = "";
  }
}

function showTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => {
      tasks.splice(index, 1);
      showTasks();
    };
    taskList.appendChild(li);
  });
}

// BILL SPLIT
function splitBill() {
  let total = Number(totalBill.value);
  let persons = Number(people.value);
  let perPerson = total / persons;

  splitResult.innerText =
    `Each Person Pays: ₹${perPerson.toFixed(2)}`;
}

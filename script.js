const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

let expenses = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  addExpense();
});

function addExpense() {
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (title === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter valid title and amount");
    return;
  }

  const expense = { title, amount };
  expenses.push(expense);

  titleInput.value = "";
  amountInput.value = "";

  renderExpenses();
  calculateTotal();
}

function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach((expense, index) => {
    const li = document.createElement("li");
    li.textContent = `${expense.title} - $${expense.amount}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteExpense(index);

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  });
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
  calculateTotal();
}

function calculateTotal() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalDisplay.textContent = total.toFixed(2);
}


const budgetInput = document.getElementById("budgetInput");
const expenseDesc = document.getElementById("expenseDesc");
const expenseAmount = document.getElementById("expenseAmount");
const setBudgetBtn = document.getElementById("setBudgetBtn");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const totalBudget = document.getElementById("totalBudget");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");
const expenseTable = document.getElementById("expenseTable").querySelector("tbody");


let budget = 0;
let expenses = [];
let expenseId = 1;

// Load data from localStorage on page load
function loadFromLocalStorage() {
  const storedBudget = localStorage.getItem("budget");
  const storedExpenses = localStorage.getItem("expenses");

  if (storedBudget) {
    budget = parseFloat(storedBudget);
  }

  if (storedExpenses) {
    expenses = JSON.parse(storedExpenses);
    expenseId = expenses.length > 0 ? expenses[expenses.length - 1].id + 1 : 1;
  }

  updateUI();
  renderExpenseRows();
}

// Save budget and expenses to localStorage
function saveToLocalStorage() {
  localStorage.setItem("budget", budget.toString());
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Update the UI
function updateUI() {
  const totalExpenseAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalBudget.textContent = `$${budget.toFixed(2)}`;
  totalExpenses.textContent = `$${totalExpenseAmount.toFixed(2)}`;
  balance.textContent = `$${(budget - totalExpenseAmount).toFixed(2)}`;
}

// Render expense rows
function renderExpenseRows() {
  expenseTable.innerHTML = ""; // Clear the table
  expenses.forEach((expense) => addExpenseRow(expense));
}

// Add an expense row
function addExpenseRow(expense) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${expense.id}</td>
    <td>${expense.description}</td>
    <td>$${expense.amount.toFixed(2)}</td>
    <td class="actions">
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </td>
  `;

  // Add Edit and Delete functionality
  const editBtn = row.querySelector(".edit");
  const deleteBtn = row.querySelector(".delete");

  // Edit button: Alert and functionality
  editBtn.addEventListener("click", () => {
    alert(`Edit functionality coming soon for: ${expense.description}`);
    // Placeholder for edit functionality
  });

  // Delete button
  deleteBtn.addEventListener("click", () => {
    expenses = expenses.filter((exp) => exp.id !== expense.id);
    row.remove();
    saveToLocalStorage();
    updateUI();
  });

  expenseTable.appendChild(row);
}

// Event Listeners
setBudgetBtn.addEventListener("click", () => {
  const budgetValue = parseFloat(budgetInput.value);
  if (isNaN(budgetValue) || budgetValue <= 0) {
    alert("Please enter a valid budget amount!");
    return;
  }
  budget = budgetValue;
  budgetInput.value = "";
  saveToLocalStorage();
  updateUI();
});

addExpenseBtn.addEventListener("click", () => {
  const desc = expenseDesc.value.trim();
  const amount = parseFloat(expenseAmount.value);

  if (!desc || isNaN(amount) || amount <= 0) {
    alert("Please enter valid expense details!");
    return;
  }

  const newExpense = { id: expenseId++, description: desc, amount };
  expenses.push(newExpense);
  addExpenseRow(newExpense);

  expenseDesc.value = "";
  expenseAmount.value = "";
  saveToLocalStorage();
  updateUI();
});

// Load data when the page loads
window.addEventListener("load", loadFromLocalStorage);


let totalBudget = 10000;
let totalExpenses = 0;

// Get HTML elements
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const category = document.getElementById("category");
const customCategory = document.getElementById("customCategory");
const addButton = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
const budgetInput = document.getElementById("budgetInput");
const updateBudgetBtn = document.getElementById("updateBudget");

// Show custom category
category.addEventListener("change", function () {
    if (category.value === "Others") {
        customCategory.style.display = "inline-block";
    } else {
        customCategory.style.display = "none";
        customCategory.value = "";
    }
});

// Update dashboard
function updateBalance() {
    document.getElementById("budget").innerText =
        "₹" + totalBudget.toLocaleString("en-IN");

    document.getElementById("totalExpense").innerText =
        "₹" + totalExpenses.toLocaleString("en-IN");

    document.getElementById("balance").innerText =
        "₹" + (totalBudget - totalExpenses).toLocaleString("en-IN");
}

// Add expense
addButton.addEventListener("click", function () {

    let name = expenseName.value.trim();
    let amount = Number(expenseAmount.value);
    let selectedCategory = category.value;

    if (selectedCategory === "Others") {
        selectedCategory = customCategory.value.trim();
    }

    if (
        name === "" ||
        expenseAmount.value === "" ||
        amount <= 0 ||
        selectedCategory === ""
    ) {
        alert("Please enter valid details!");
        return;
    }

    if (amount > totalBudget - totalExpenses) {
        alert("Expense exceeds your remaining budget!");
        return;
    }

    totalExpenses += amount;

    // Create expense item
    let listItem = document.createElement("li");

    let expenseText = document.createElement("span");

    expenseText.innerText =
        name + " - ₹" + amount.toLocaleString("en-IN") +
        " (" + selectedCategory + ") ";

    // Delete button
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";

    deleteButton.addEventListener("click", function () {
        totalExpenses -= amount;
        listItem.remove();
        updateBalance();
    });

    listItem.appendChild(expenseText);
    listItem.appendChild(deleteButton);

    expenseList.appendChild(listItem);

    updateBalance();

    // Clear inputs
    expenseName.value = "";
    expenseAmount.value = "";
    customCategory.value = "";
    category.value = "Food";
    customCategory.style.display = "none";
});

// Update budget
updateBudgetBtn.addEventListener("click", function () {

    let newBudget = Number(budgetInput.value);

    if (budgetInput.value.trim() === "" || newBudget <= 0) {
        alert("Please enter a valid budget!");
        return;
    }

    if (newBudget < totalExpenses) {
        alert("Budget cannot be less than total expenses!");
        return;
    }

    totalBudget = newBudget;

    updateBalance();

    alert("Budget updated successfully!");
});

// Initial display
updateBalance();


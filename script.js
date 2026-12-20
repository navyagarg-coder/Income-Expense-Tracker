
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");

const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const filterDate = document.getElementById("filterDate");

const addButton = document.getElementById("addButton");
const cancelButton = document.getElementById("cancelButton");

let transactions = [];

let editIndex = -1;


// Load saved transactions

try {
    transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    if (!Array.isArray(transactions)) {
        transactions = [];
    }

} catch (error) {
    transactions = [];
}


// Set today's date and current time

const now = new Date();

dateInput.value = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

timeInput.value = [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0")
].join(":");


// Save data in Local Storage

const saveTransactions = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};


// Show error message

const showError = (message) => {
    errorMessage.textContent = message;
};


// Clear error message

const clearError = () => {
    errorMessage.textContent = "";
};


// Add or Update Transaction

const addTransaction = (event) => {

    event.preventDefault();

    const type = typeInput.value;
    const description = descriptionInput.value.trim();
    const category = categoryInput.value;
    const amount = Number(amountInput.value);
    const date = dateInput.value;
    const time = timeInput.value;

    // Form Validation

    if (
        description === "" ||
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        date === "" ||
        time === ""
    ) {
        showError("Please fill all fields and enter a valid positive amount.");
        return;
    }

    const transaction = {
        type,
        description,
        category,
        amount,
        date,
        time
    };

    if (editIndex === -1) {

        transactions.push(transaction);

    } else {

        transactions[editIndex] = transaction;

    }

    saveTransactions();

    calculateBalance();

    displayTransactions();

    resetForm();

};


// Reset Form

const resetForm = () => {

    transactionForm.reset();

    dateInput.value = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    timeInput.value = [
        String(now.getHours()).padStart(2, "0"),
        String(now.getMinutes()).padStart(2, "0")
    ].join(":");

    editIndex = -1;

    addButton.textContent = "Add Transaction";

    cancelButton.hidden = true;

    document.getElementById("formHeading").textContent = "Add Transaction";

    clearError();

};


// Calculate Summary

const calculateBalance = () => {

    const { income, expenses } = transactions.reduce(
        (totals, transaction) => {

            if (transaction.type === "Income") {
                totals.income += transaction.amount;
            } else {
                totals.expenses += transaction.amount;
            }

            return totals;

        },
        { income: 0, expenses: 0 }
    );

    const balance = income - expenses;

    document.getElementById("totalIncome").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("totalExpenses").textContent =
        "₹" + expenses.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

};


// Display Transactions

const displayTransactions = () => {

    transactionList.innerHTML = "";

    const search = searchInput.value.toLowerCase().trim();

    const category = filterCategory.value;

    const date = filterDate.value;

    const filteredTransactions = transactions
        .map((transaction, index) => ({ ...transaction, index }))
        .filter(({ description, category: transactionCategory, date: transactionDate }) => {

            return (
                description.toLowerCase().includes(search) &&
                (category === "All" || transactionCategory === category) &&
                (date === "" || transactionDate === date)
            );

        });

    // Show empty message

    if (filteredTransactions.length === 0) {

        emptyMessage.hidden = false;

        if (transactions.length === 0) {
            emptyMessage.innerHTML = `
                <h3>No transactions yet</h3>
                <p>Add your first income or expense to get started.</p>
            `;
        } else {
            emptyMessage.innerHTML = `
                <h3>No matching transactions</h3>
                <p>Try changing your search or filters.</p>
            `;
        }

        return;

    }

    emptyMessage.hidden = true;

    // Display each transaction

    filteredTransactions.forEach((transaction) => {

        const row = document.createElement("tr");

        const values = [
            transaction.date,
            transaction.time,
            transaction.description,
            transaction.category
        ];

        values.forEach((value) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const typeCell = document.createElement("td");

        typeCell.textContent = transaction.type;

        typeCell.className =
            transaction.type === "Income" ? "type-income" : "type-expense";

        row.appendChild(typeCell);

        const amountCell = document.createElement("td");

        amountCell.textContent = "₹" + transaction.amount.toFixed(2);

        row.appendChild(amountCell);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-button";

        editButton.type = "button";

        editButton.addEventListener("click", () => {
            editTransaction(transaction.index);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.index);
        });

        actionCell.append(editButton, deleteButton);

        row.appendChild(actionCell);

        transactionList.appendChild(row);

    });

};


// Edit Transaction

const editTransaction = (index) => {

    const transaction = transactions[index];

    typeInput.value = transaction.type;

    descriptionInput.value = transaction.description;

    categoryInput.value = transaction.category;

    amountInput.value = transaction.amount;

    dateInput.value = transaction.date;

    timeInput.value = transaction.time;

    editIndex = index;

    addButton.textContent = "Update Transaction";

    cancelButton.hidden = false;

    document.getElementById("formHeading").textContent = "Edit Transaction";

    clearError();

    document.getElementById("formHeading").scrollIntoView({
        behavior: "smooth"
    });

};


// Delete Transaction

const deleteTransaction = (index) => {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) {
        return;
    }

    transactions.splice(index, 1);

    saveTransactions();

    if (editIndex === index) {
        resetForm();
    } else if (editIndex > index) {
        editIndex--;
    }

    calculateBalance();

    displayTransactions();

};


// Clear Filters

const clearFilters = () => {

    searchInput.value = "";

    filterCategory.value = "All";

    filterDate.value = "";

    displayTransactions();

};


// Export CSV

const exportCSV = () => {

    const search = searchInput.value.toLowerCase().trim();

    const category = filterCategory.value;

    const date = filterDate.value;

    const filteredTransactions = transactions.filter((transaction) => {

        return (
            transaction.description.toLowerCase().includes(search) &&
            (category === "All" || transaction.category === category) &&
            (date === "" || transaction.date === date)
        );

    });

    if (filteredTransactions.length === 0) {

        alert("No transactions available to export.");

        return;

    }

    const headings = [
        "Date",
        "Time",
        "Description",
        "Category",
        "Type",
        "Amount"
    ];

    const rows = filteredTransactions.map((transaction) => {

        return [
            transaction.date,
            transaction.time,
            transaction.description,
            transaction.category,
            transaction.type,
            transaction.amount
        ];

    });

    const csvContent = [headings, ...rows]
        .map((row) => {

            return row.map((value) => {

                return '"' + String(value).replace(/"/g, '""') + '"';

            }).join(",");

        })
        .join("\n");

    const file = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Income-Expense-Statement.csv";

    link.click();

    URL.revokeObjectURL(url);

};


// Event Listeners

transactionForm.addEventListener("submit", addTransaction);

cancelButton.addEventListener("click", resetForm);

searchInput.addEventListener("input", displayTransactions);

filterCategory.addEventListener("change", displayTransactions);

filterDate.addEventListener("change", displayTransactions);

document.getElementById("clearButton").addEventListener("click", clearFilters);

document.getElementById("exportButton").addEventListener("click", exportCSV);


// Initial Display

calculateBalance();

displayTransactions();

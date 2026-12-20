
const transactionForm = document.getElementById("transactionForm");

const typeInput = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

const totalIncome = document.getElementById("totalIncome");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");

const submitButton = document.getElementById("addButton");
const cancelButton = document.getElementById("cancelButton");

const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("filterCategory");
const dateFilter = document.getElementById("filterDate");
const clearFilters = document.getElementById("clearButton");

const exportButton = document.getElementById("exportButton");
const themeButton = document.getElementById("themeButton");

function loadTransactions() {
    try {
        const savedData = localStorage.getItem("transactions");
        const data = savedData ? JSON.parse(savedData) : [];
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

let transactions = loadTransactions();
let editId = null;

const setCurrentDateTime = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;
    timeInput.value = `${hours}:${minutes}`;
};

const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
};

const saveTransactions = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};

const updateSummary = () => {
    let income = 0;
    let expenses = 0;

    transactions.forEach(({ type, amount }) => {
        if (type === "Income") {
            income += Number(amount);
        } else if (type === "Expense") {
            expenses += Number(amount);
        }
    });

    totalIncome.textContent = formatAmount(income);
    totalExpenses.textContent = formatAmount(expenses);
    balance.textContent = formatAmount(income - expenses);
};

const getFilteredTransactions = () => {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedDate = dateFilter.value;

    return transactions.filter(({ description, category, date }) => {
        const matchesSearch = description.toLowerCase().includes(searchValue);
        const matchesCategory = selectedCategory === "" || category === selectedCategory;
        const matchesDate = selectedDate === "" || date === selectedDate;

        return matchesSearch && matchesCategory && matchesDate;
    });
};

const displayTransactions = () => {
    transactionList.textContent = "";

    const filteredTransactions = getFilteredTransactions().sort((a, b) => {
        const dateTimeA = new Date(`${a.date}T${a.time}`);
        const dateTimeB = new Date(`${b.date}T${b.time}`);

        return dateTimeB - dateTimeA;
    });

    if (filteredTransactions.length === 0) {
        emptyMessage.textContent = transactions.length === 0
            ? "No transactions added yet."
            : "No transactions match your search.";

        emptyMessage.hidden = false;
    } else {
        emptyMessage.hidden = true;
    }

    filteredTransactions.forEach((transaction) => {
        const { id, type, description, amount, category, date, time } = transaction;

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = date;

        const timeCell = document.createElement("td");
        timeCell.textContent = time;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = description;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = category;

        const typeCell = document.createElement("td");
        typeCell.textContent = type;

        const amountCell = document.createElement("td");
        amountCell.textContent = formatAmount(amount);

        if (type === "Income") {
            typeCell.className = "income-text";
            amountCell.className = "income-text";
        } else {
            typeCell.className = "expense-text";
            amountCell.className = "expense-text";
        }

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";
        editButton.type = "button";
        editButton.addEventListener("click", () => editTransaction(id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.addEventListener("click", () => deleteTransaction(id));

        actionCell.append(editButton, deleteButton);

        row.append(
            dateCell,
            timeCell,
            descriptionCell,
            categoryCell,
            typeCell,
            amountCell,
            actionCell
        );

        transactionList.appendChild(row);
    });
};

const resetForm = () => {
    transactionForm.reset();
    editId = null;

    submitButton.textContent = "Add Transaction";
    cancelButton.hidden = true;
    errorMessage.textContent = "";

    setCurrentDateTime();
};

transactionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = typeInput.value;
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;
    const time = timeInput.value;

    if (
        !type ||
        !description ||
        !category ||
        !date ||
        !time ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {
        errorMessage.textContent = "Please fill all fields with valid details.";
        return;
    }

    errorMessage.textContent = "";

    const transaction = {
        id: editId || `${Date.now()}-${Math.random()}`,
        type,
        description,
        amount,
        category,
        date,
        time
    };

    if (editId === null) {
        transactions.push(transaction);
    } else {
        transactions = transactions.map((item) =>
            item.id === editId ? transaction : item
        );
    }

    saveTransactions();
    updateSummary();
    displayTransactions();
    resetForm();
});

const editTransaction = (id) => {
    const transaction = transactions.find((item) => item.id === id);

    if (!transaction) return;

    typeInput.value = transaction.type;
    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;
    timeInput.value = transaction.time;

    editId = id;

    submitButton.textContent = "Update Transaction";
    cancelButton.hidden = false;
    errorMessage.textContent = "";

    transactionForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};

cancelButton.addEventListener("click", resetForm);

const deleteTransaction = (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this transaction?");

    if (!confirmDelete) return;

    transactions = transactions.filter((item) => item.id !== id);

    if (editId === id) {
        resetForm();
    }

    saveTransactions();
    updateSummary();
    displayTransactions();
};

searchInput.addEventListener("input", displayTransactions);
categoryFilter.addEventListener("change", displayTransactions);
dateFilter.addEventListener("change", displayTransactions);

clearFilters.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "";
    dateFilter.value = "";

    displayTransactions();
});

exportButton.addEventListener("click", () => {
    const filteredTransactions = getFilteredTransactions().sort((a, b) => {
        return new Date(`${b.date}T${b.time}`) -
               new Date(`${a.date}T${a.time}`);
    });

    if (filteredTransactions.length === 0) {
        alert("There are no transactions to export.");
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

    const rows = filteredTransactions.map(({
        date,
        time,
        description,
        category,
        type,
        amount
    }) => [
        date,
        time,
        description,
        category,
        type,
        amount
    ]);

    const makeCSVValue = (value) =>
        `"${String(value).replace(/"/g, '""')}"`;

    const csvContent = [headings, ...rows]
        .map((row) => row.map(makeCSVValue).join(","))
        .join("\n");

    const file = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "income-expense-transactions.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkModeEnabled ? "Light Mode" : "Dark Mode";

    localStorage.setItem("theme", darkModeEnabled ? "dark" : "light");
});

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "Light Mode";
} else {
    themeButton.textContent = "Dark Mode";
}

setCurrentDateTime();
updateSummary();
displayTransactions();

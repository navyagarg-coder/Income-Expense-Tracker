# Income & Expense Tracker

A simple and responsive web application built using HTML, CSS, and JavaScript to help users manage their daily income and expenses. The application allows users to record transactions, monitor their financial balance, and maintain a clear history of their money activities.

The project focuses on JavaScript fundamentals, DOM manipulation, form validation, responsive web design, and browser Local Storage.

---

## 1. Project Overview

Managing daily expenses can be difficult, especially for students who want to keep track of their pocket money, savings, and spending habits.

The Income & Expense Tracker provides a simple way to record income and expenses in one place. Users can add new transactions, view their total income and expenses, calculate their remaining balance, and manage their transaction history.

All transaction records are stored in the browser using Local Storage, so the data remains available even after refreshing or reopening the page in the same browser.

## 2. Objectives

The main objectives of this project are:

- To develop a simple and user-friendly financial tracking application.
- To understand the practical use of HTML, CSS, and JavaScript.
- To implement form handling and input validation.
- To perform calculations dynamically using JavaScript.
- To understand DOM manipulation and event handling.
- To store and retrieve data using browser Local Storage.
- To create a responsive layout that works across different screen sizes.

## 3. Features

### Core Features

**1. Add Transaction**
- Add income and expense records.
- Enter transaction description and amount.
- Select a transaction category.
- Choose the transaction date and time.
- Validate the form before saving data.

**2. Account Summary**
- Displays Total Income.
- Displays Total Expenses.
- Calculates the Available Balance automatically.
- Updates the summary whenever a transaction is added, edited, or deleted.

**3. Transaction History**
- Displays all saved transactions in a table.
- Shows date, time, description, category, type, and amount.
- Uses green text for income and red text for expenses.

**4. Edit Transaction**
- Update an existing transaction.
- Modify its description, amount, category, type, date, and time.
- Automatically recalculate the account summary.

**5. Delete Transaction**
- Remove unwanted transactions.
- Shows a confirmation message before deletion.
- Updates the transaction history and account summary.

**6. Search and Filter**
- Search transactions using their descriptions.
- Filter records by category.
- Filter transactions using a specific date.
- Clear filters to display all matching records again.

**7. Local Storage**
- Saves transaction records in the browser.
- Retrieves saved data when the application is reopened.
- Maintains records without requiring a database or backend server.

### Additional Features

**8. Export CSV**
- Export transaction records into a CSV file.
- Open the exported file using spreadsheet applications such as Microsoft Excel.

**9. Responsive Design**
- Supports desktop, laptop, tablet, and mobile screens.
- Uses CSS Grid and media queries to adjust the layout.

**10. Empty State**
- Displays a friendly message when no transactions are available.
- Shows a separate message when search or filter results are empty.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic and functionality |
| DOM Manipulation | Dynamically updating page content |
| Local Storage | Saving transaction records |
| Git | Version control |
| GitHub | Source code hosting |

No external JavaScript frameworks or libraries have been used.

## 5. Project Structure

```text
Income-Expense-Tracker/
│
├── index.html
│   └── Main HTML structure
│
├── style.css
│   └── Styling and responsive design
│
├── script.js
│   └── Application logic and functionality
│
└── README.md
    └── Project documentation
```

## 6. How the Application Works

The application follows a simple workflow:

1. The user opens the application in a web browser.
2. The user selects Income or Expense.
3. The user enters the transaction details.
4. JavaScript validates the entered information.
5. The transaction is added to the transaction array.
6. The updated data is saved in Local Storage.
7. The account summary is recalculated.
8. The transaction history is updated dynamically.

### Balance Calculation

The application calculates the remaining balance using the following formula:

**Balance = Total Income − Total Expenses**

For example:

| Description | Amount |
|---|---:|
| Total Income | ₹10,000 |
| Total Expenses | ₹2,500 |
| Available Balance | ₹7,500 |

The values are updated automatically whenever a transaction is added, edited, or deleted.

## 7. Input Validation

The application includes basic form validation to maintain correct transaction records.

- Description cannot be empty.
- Amount must be a positive number.
- Date must be selected.
- Time must be selected.
- Invalid entries are not saved.
- Clear error messages are displayed when validation fails.

## 8. Responsive Design

The application uses CSS Grid, Flexbox, and media queries to provide a consistent experience across different devices.

- **Desktop:** Summary cards and form fields are displayed in multiple columns.
- **Tablet:** Layout adjusts to available screen width.
- **Mobile:** Form fields and summary cards are arranged vertically, while the transaction table can be scrolled horizontally.

## 9. Installation and Setup

Follow these steps to run the project locally:

**Step 1: Clone the Repository**

```bash
git clone https://github.com/navyagarg-coder/Income-Expense-Tracker.git
```

**Step 2: Open the Project Folder**

```bash
cd Income-Expense-Tracker
```

**Step 3: Run the Application**

Open the `index.html` file in any modern web browser.

No additional installation, database setup, or server configuration is required.

## 10. How to Use

1. Open the application.
2. Select the transaction type.
3. Enter the description.
4. Enter the amount.
5. Select a category.
6. Choose the date and time.
7. Click **Add Transaction**.
8. Check the updated account summary.
9. Use the transaction history to search, filter, edit, or delete records.
10. Click **Export CSV** to download the transaction statement.

## 11. Learning Outcomes

While developing this project, the following concepts were practised:

- Creating semantic HTML structures.
- Designing responsive layouts using CSS Grid and Flexbox.
- Handling form submissions and browser events.
- Using variables, functions, arrays, and objects in JavaScript.
- Applying ES6+ features such as arrow functions, template literals, destructuring, spread syntax, and array methods.
- Working with DOM elements and dynamically creating table rows.
- Validating user input.
- Using Local Storage to maintain application data.
- Understanding Git and GitHub for project management.

## 12. Future Improvements

The application can be extended with additional features in the future:

- Dark and light theme support.
- Monthly and yearly expense reports.
- Category-wise expense charts.
- Budget limits and spending alerts.
- Currency conversion using a free exchange-rate API.
- Cloud-based data storage and user authentication.

## 13. Limitations

- Transaction data is stored locally in the browser.
- Data is not automatically synchronised across different devices.
- There is currently no user login or authentication system.
- Clearing the browser's Local Storage can remove saved transaction records.

## 14. AI Assistance

AI tools were used during the development process for generating project ideas, debugging assistance, improving code structure, and understanding HTML, CSS, and JavaScript concepts.

The project was reviewed and tested by the student, and the implementation is being studied to understand its functionality and working.

## 15. Author

**Navya Garg**

B.Tech Computer Science Student

GitHub: [github.com/navyagarg-coder](https://github.com/navyagarg-coder)

---

## Conclusion

The Income & Expense Tracker is a beginner-level web development project that demonstrates how HTML, CSS, and JavaScript can be combined to build a practical application.

It provides an organised way to manage income and expenses while demonstrating important concepts such as DOM manipulation, event handling, validation, responsive design, array operations, and Local Storage.

The project helped strengthen practical web development skills and provided experience in building and managing a complete frontend application.
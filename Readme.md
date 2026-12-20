
# SpendWise - Income & Expense Tracker

SpendWise is a simple web-based application developed to manage daily income and expenses. It helps users record their transactions, check their available balance and keep track of where their money is being spent.

The project is developed using HTML, CSS and Vanilla JavaScript. It works directly in a web browser without requiring any additional software or database.

## Project Overview

Managing daily expenses can sometimes become difficult, especially for students. SpendWise provides a simple way to record income and expenses in one place.

Users can add transactions, view their financial summary, edit or delete records and search for specific transactions.

## Features

### 1. Dashboard Summary
- Displays total income.
- Displays total expenses.
- Calculates the available balance automatically.
- Updates the summary whenever a transaction is added, edited or deleted.

### 2. Transaction Management
- Add new income and expense transactions.
- Enter description, amount, category, date and time.
- Edit existing transactions.
- Delete unwanted transactions.
- View all transactions in a table.

### 3. Search and Filters
- Search transactions using their description.
- Filter transactions by category.
- Filter transactions by date.
- Clear all filters with one click.

### 4. Form Validation
- All required fields must be filled.
- Amount must be a positive number.
- Empty or invalid entries are not accepted.
- Clear error messages are displayed when the entered information is invalid.

### 5. Data Storage
- Uses browser LocalStorage to save transaction details.
- Previously saved transactions are loaded when the application is opened again.
- Data remains available after refreshing the page in the same browser.

### 6. Additional Features
- Dark mode and light mode toggle.
- Export transaction records as a CSV file.
- Automatically fills the current date and time in the form.
- Responsive design for different screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the structure of the application |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application functionality and DOM manipulation |
| LocalStorage | Saving transaction data in the browser |
| Git and GitHub | Version control and project hosting |

## Project Structure

```text
SpendWise/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### File Description

- **index.html:** Contains the structure, forms, summary cards and transaction table.
- **style.css:** Contains the styling, layout, colours and responsive design.
- **script.js:** Handles transactions, calculations, validation, filters, LocalStorage and other functionality.
- **README.md:** Contains project information and instructions.

## How to Run the Project

Follow these steps to run the application:

1. Download or clone the project repository.
2. Open the project folder in your computer.
3. Make sure all three files are present in the same folder.
4. Open `index.html` in any modern web browser.
5. The application will start running.

No additional installation or database setup is required.

## How to Use the Application

1. Open SpendWise in your browser.
2. Select the transaction type: Income or Expense.
3. Enter the transaction description.
4. Enter the amount.
5. Select the appropriate category.
6. Choose the date and time.
7. Click on the Add Transaction button.
8. The transaction will appear in the transaction history.
9. Use the Edit button to update an existing transaction.
10. Use the Delete button to remove a transaction.
11. Use the search and filter options to find specific records.
12. Click on Export CSV to download transaction details.

## Balance Calculation

The application calculates the available balance using the following formula:

**Available Balance = Total Income - Total Expenses**

Whenever a transaction is added, edited or deleted, the summary cards are updated automatically.

## Data Storage

SpendWise uses the browser's LocalStorage feature to store transaction records.

Transaction details are converted into JSON format before being saved.

When the application is opened again, the saved data is retrieved from LocalStorage and displayed on the dashboard.

The data is stored locally in the browser. It is not connected to an online database or cloud storage.

Clearing browser data or LocalStorage may remove the saved transactions.

## Responsive Design

The application uses CSS Flexbox, Grid and media queries to adjust its layout according to different screen sizes.

It is designed to work on:

- Desktop and laptop screens.
- Tablets.
- Mobile phones.

The transaction table can be scrolled horizontally on smaller screens.

## Screenshots

Add screenshots of your actual running project in this section.

### 1. Main Dashboard

Add a screenshot showing the dashboard and summary cards.

### 2. Transaction Form

Add a screenshot showing the transaction form.

### 3. Transaction History

Add a screenshot showing the transaction table with sample records.

### 4. Dark Mode

Add a screenshot showing the application in dark mode.

### 5. Mobile View

Add a screenshot showing the responsive mobile layout.

## Learning Outcomes

During the development of this project, I practised the following concepts:

- Creating web pages using semantic HTML5 elements.
- Designing layouts using CSS Grid and Flexbox.
- Using CSS media queries for responsive design.
- Working with JavaScript variables, functions and objects.
- Using arrays and array methods such as `map()`, `filter()` and `find()`.
- Understanding arrow functions and template literals.
- Using destructuring in JavaScript.
- Handling form submissions and button events.
- Performing DOM manipulation.
- Validating user input.
- Saving and retrieving data using LocalStorage.
- Generating and downloading CSV files.
- Organising project files and using Git/GitHub.

## Challenges Faced

While developing this project, some of the important areas that required attention were:

- Updating the summary whenever transaction data changed.
- Managing existing records while editing transactions.
- Keeping transaction data saved after refreshing the page.
- Applying search and filters without changing the original transaction data.
- Making the application usable on smaller screens.

## Future Improvements

The project can be improved further by adding:

- Monthly income and expense reports.
- Category-wise expense charts.
- Budget planning and spending limits.
- Currency conversion using an external API.
- User login and cloud-based data storage.
- Downloadable monthly financial reports.

## AI Assistance

AI tools were used during the development of this project for:

- Getting ideas for the application layout and design.
- Understanding JavaScript concepts and DOM manipulation.
- Getting help with debugging and improving code.
- Understanding LocalStorage, form validation and CSV export.
- Reviewing the project structure and documentation.

The code and features were reviewed during development to understand how the application works. I am also learning the purpose of the functions and JavaScript concepts used in the project so that I can explain them during the project viva.

## Author

**Navya Garg**

## Project Information

**Project Name:** SpendWise - Income & Expense Tracker

**Project Type:** Frontend Web Development Project

**Technologies:** HTML5, CSS3 and Vanilla JavaScript

**Project Level:** Beginner / Student Project

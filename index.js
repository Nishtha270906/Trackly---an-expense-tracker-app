const date = document.querySelector('#date');
date.value = new Date().toISOString().split('T')[0];

const amount = document.querySelector('#amount');
const category = document.querySelector('#category');
const button = document.getElementById('add-btn');
const tbody = document.querySelector('tbody');

const balanceCard = document.querySelector('#one');
const incomeCard = document.querySelector('#two');
const expenseCard = document.querySelector('#three');

let totalBalance = 0;
let totalIncome = 0;
let totalExpense = 0;

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function updateCards() {
    balanceCard.textContent = `Total Balance: ₹${totalBalance}`;
    incomeCard.textContent = `Monthly Income: ₹${totalIncome}`;
    expenseCard.textContent = `Monthly Expense: ₹${totalExpense}`;
}

function createRow(transaction) {
    const row = document.createElement('tr');

    const tdDate = document.createElement('td');
    tdDate.textContent = transaction.date;

    const tdCategory = document.createElement('td');
    tdCategory.textContent = transaction.category;

    const tdAmount = document.createElement('td');
    if (transaction.category === 'Salary') {
        tdAmount.classList.add('income');
        tdAmount.textContent = `+ ₹${transaction.amount}`;
    } else {
        tdAmount.classList.add('expense');
        tdAmount.textContent = `- ₹${transaction.amount}`;
    }

    const tdAction = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener('click', () => {
        if (transaction.category === 'Salary') {
            totalBalance -= transaction.amount;
            totalIncome -= transaction.amount;
        } else {
            totalExpense -= transaction.amount;
            totalBalance += transaction.amount;
        }

        updateCards();

        transactions = transactions.filter(t => t.id !== transaction.id);
        updateLocalStorage();

        row.remove();
    });

    tdAction.appendChild(deleteBtn);

    row.appendChild(tdCategory);
    row.appendChild(tdDate);
    row.appendChild(tdAmount);
    row.appendChild(tdAction);

    tbody.prepend(row);
}

function loadSavedData() {
    transactions.forEach(transaction => {
        if (transaction.category === 'Salary') {
            totalBalance += transaction.amount;
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
            totalBalance -= transaction.amount;
        }
        createRow(transaction);
    });
    updateCards();
}

loadSavedData();

button.addEventListener('click', (e) => {
    e.preventDefault();
    const amountVal = amount.value.trim();
    const categoryType = category.value;
    const selectedDate = date.value;

    if (selectedDate === '' || amountVal === '' || categoryType === '') {
        alert("Please enter a valid input");
        return;
    }

    const numAmount = Number(amountVal);

    const transaction = {
        id: Date.now(),
        date: selectedDate,
        category: categoryType,
        amount: numAmount
    };

    transactions.push(transaction);
    updateLocalStorage();

    if (categoryType === 'Salary') {
        totalBalance += numAmount;
        totalIncome += numAmount;
    } else {
        totalExpense += numAmount;
        totalBalance -= numAmount;
    }

    updateCards();
    createRow(transaction);

    date.value = new Date().toISOString().split('T')[0];
    amount.value = '';
    category.value = '';
});
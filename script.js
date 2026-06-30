const addbtn = document.querySelector('.add-btn');
const expenseInput = document.querySelector('.expense-input');
const numberInput = document.querySelector('.amount-input');
const box = document.querySelector('.expense-container');
const totalExpense = document.querySelector('.total-expense');

let expenses = [];



addbtn.addEventListener('click', () => {
    const expenseName =
        expenseInput.value.trim();

    const finalExpenseName =
        expenseName.charAt(0).toUpperCase() +
        expenseName.slice(1).toLowerCase();
    const expenseAmount = Number(numberInput.value);

    expenseInput.value = "";
    numberInput.value = "";

    if (
        finalExpenseName.trim() === "" || expenseAmount <= 0) {
        return;
    }
    const expenseObject = {
        name: finalExpenseName,
        amount: expenseAmount
    }
    expenses.push(expenseObject);
    addExpense(expenseObject);
    updateTotal();
    localStorage.setItem("expenses", JSON.stringify(expenses));

})

function addExpense(expenseObject) {
    // ui update
    const div = document.createElement('div');
    box.appendChild(div);
    div.classList.add('expense-item');
    const span = document.createElement('span');
    div.append(span);
    span.classList.add('expense-text');
    span.textContent = `${expenseObject.name}: ₹${expenseObject.amount}`;


    // delete button
    const deleteBtn = document.createElement('button');
    div.appendChild(deleteBtn);
    deleteBtn.textContent = "delete";
    deleteBtn.classList.add('delete-btn')

    deleteBtn.addEventListener('click', () => {

        const index = expenses.indexOf(expenseObject);
        const final = expenses.splice(index, 1);
        div.remove();
        updateTotal();

        localStorage.setItem("expenses", JSON.stringify(expenses));



    })
}
// update amount
function updateTotal() {
    let total = 0;

    expenses.forEach(expense => {

        total += expense.amount;
    })
    totalExpense.textContent = `Total: ₹${total}`;
}

const savedExpenses = localStorage.getItem("expenses");
const expenseRecvie = JSON.parse(savedExpenses);



if (expenseRecvie) {

    expenses = expenseRecvie;

    expenseRecvie.forEach(recive => {

        addExpense(recive);

    });
    updateTotal();

}


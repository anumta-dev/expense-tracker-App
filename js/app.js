const balanceEl = document.getElementById("balance-amount");
const totalIncome = document.getElementById("total-income");
const category = document.getElementById("category");
const totalExpense = document.getElementById("total-expense");
const transList = document.getElementById("transaction-list");
const input = document.getElementById("name");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("add-btn");
let transactions = [];
let idCounter = 1;
function addTransaction() {
  let readName = input.value.trim();
  let readAmount = parseFloat(amount.value.trim());
  if (readName === "" || isNaN(readAmount)) {
    alert("please fill in all fields correctly");
    return;
  }
  if (!isNaN(readName)) {
    alert("Transaction name must be text, not a number");
    return;
  }
  const transObj = {
    id: idCounter,
    name: readName,
    amount: readAmount,
        date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    }),
     category: category.value
  };
  transactions.push(transObj);
  idCounter++;
  localStorage.setItem("transactions", JSON.stringify(transactions));
  input.value = "";
  amount.value = "";
  category.value = "💰 Salary";

  updateDOM();
  updateSummary();
}
addBtn.addEventListener("click", addTransaction);

function updateDOM() {
    transList.innerHTML="";
  
  if (transactions.length===0) {
    let para = document.createElement("p");
    para.classList.add("empty-state");
    para.textContent = "No Transactions Yet. Add one above!";
    transList.appendChild(para);
  } else {
    transactions.forEach((transaction) => {
      let li = document.createElement("li");
      if (transaction.amount >= 0) {
        li.classList.add("income-item");
      } else {
        li.classList.add("expense-item");
      }
      li.innerHTML = `
        <span class="trans-name">${transaction.name}</span>
        <span class="trans-category">${transaction.category || "Others"}</span>
        <span class="trans-date">${transaction.date}</span>
            <span class="trans-amount">${transaction.amount > 0 ? "+" : ""}${transaction.amount}</span>
    <button class="delete-btn" data-id="${transaction.id}">✕</button>
        `;
      transList.appendChild(li);
    });
  }
}
function updateSummary() {
  // this adds up all positive amounts
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((total, t) => total + t.amount, 0);
  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((total, t) => total + t.amount, 0);
  const calculateBalance = income + expense;
  balanceEl.textContent = `$${calculateBalance.toFixed(2)}`;
  totalIncome.textContent = `$${income.toFixed(2)}`;
  totalExpense.textContent = `$${Math.abs(expense).toFixed(2)}`;
}
transList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
            console.log("delete clicked"); // does this appear?
        console.log("taskId:", e.target.dataset.id); // what id?
        console.log("transactions before:", transactions.length);

    let taskId = Number(e.target.dataset.id);
    // reassign the filtered array
    transactions = transactions.filter((t) => t.id !== taskId);
            console.log("transactions after:", transactions.length); // did it change?

    updateDOM();
    updateSummary();
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }
});

const saved = localStorage.getItem("transactions");
if (saved) {
    try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
            transactions = parsed;
            idCounter = Math.max(...transactions.map((t) => t.id)) + 1;
        } else {
            transactions = [];
        }
    } catch(e) {
        transactions = [];
        localStorage.clear();
    }
}
// ✅ always runs — shows empty state or loaded transactions
updateDOM();
updateSummary();
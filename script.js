let transactions = JSON.parse(localStorage.getItem("data")) || [];

function saveData() {
    localStorage.setItem("data", JSON.stringify(transactions));
}

function addTransaction() {
    let desc = document.getElementById("desc").value.trim();
    let amount = Number(document.getElementById("amount").value);
   

    // validation
    if (desc === "" || isNaN(amount)) {
        alert("First fill all feilds");
        return;
    }

    let transaction = {
        id: Date.now(),
        desc: desc,
        amount: amount,
        date: new Date().toLocaleString()
    };

    transactions.push(transaction);
    saveData();
    showData();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveData();
    showData();
}

function showData() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        let li = document.createElement("li");


        let isExpense = t.amount < 0;
        let color = isExpense ? "red" : "green";
        let sign = isExpense ? "-" : "+";

        li.innerHTML = `
        <div class="item">

    <div class="left">
        <div class="desc">${t.desc}</div>
        <div class="date">${t.date}</div>
    </div>

    <div class="right">
        <span class="amount" style="color:${t.amount < 0 ? 'red' : 'green'}">
            ${t.amount < 0 ? '-' : '+'}$${Math.abs(t.amount)}
        </span>

        <button onclick="deleteTransaction(${t.id})">🗑️</button>
    </div>

</div>
`;

        list.appendChild(li);

        
        if (t.amount > 0) {
            income += t.amount;
        } else {
            expense += Math.abs(t.amount);
        }
    });

    document.getElementById("income").textContent = income;
    document.getElementById("expense").textContent = expense;
    document.getElementById("balance").textContent = income - expense;

    // clear inputs
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

showData();
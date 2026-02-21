let friends = [];
let expenses = [];

function addFriend() {
    let name = document.getElementById("friendName").value;

    if (name === "") return;

    friends.push({ name: name, paid: 0 });

    document.getElementById("friendName").value = "";
    displayFriends();
}

function displayFriends() {
    let list = document.getElementById("friendList");
    let select = document.getElementById("paidBy");

    list.innerHTML = "";
    select.innerHTML = "";

    friends.forEach((friend, index) => {
        list.innerHTML += `<li>${friend.name}</li>`;
        select.innerHTML += `<option value="${index}">${friend.name}</option>`;
    });
}

function addExpense() {
    let amount = Number(document.getElementById("amount").value);
    let index = document.getElementById("paidBy").value;

    if (amount <= 0) return;

    friends[index].paid += amount;

    expenses.push({
        name: friends[index].name,
        amount: amount
    });

    document.getElementById("amount").value = "";
    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach(exp => {
        list.innerHTML += `<li>${exp.name} paid ₹${exp.amount}</li>`;
    });

}

function calculate() {
    let total = 0;

    friends.forEach(friend => {
        total += friend.paid;
    });

    let share = total / friends.length;

    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `<p>Total: ₹${total}</p>`;
    resultDiv.innerHTML += `<p>Each Should Pay: ₹${share.toFixed(2)}</p>`;

    friends.forEach(friend => {
        let difference = friend.paid - share;

        if (difference > 0) {
            resultDiv.innerHTML += `<p>${friend.name} will receive ₹${difference.toFixed(2)}</p>`;
        } else if (difference < 0) {
            resultDiv.innerHTML += `<p>${friend.name} owes ₹${Math.abs(difference).toFixed(2)}</p>`;
        } else {
            resultDiv.innerHTML += `<p>${friend.name} is settled</p>`;
        }
        });
       resultDiv.innerHTML += `
    <hr style="margin:15px 0; opacity:0.3;">
    <p style="color:#222; font-weight:500;">
    ✨ All calculations completed successfully.<br>
    Thank you for using Smart Expense Splitter 🙌
    </p>
`;
        
    
}
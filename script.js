function addSubject() {
    let subject = document.getElementById("subject").value;
    let total = Number(document.getElementById("total").value);
    let attended = Number(document.getElementById("attended").value);

    if (subject === "" || total <= 0 || attended < 0 || attended > total) {
        alert("Enter valid details");
        return;
    }

    let percentage = ((attended / total) * 100).toFixed(2);

    let minRequired = Math.ceil(0.75 * total);

    let infoText = "";
    let status = "";
    let statusClass = "";

    if (attended < minRequired) {
        let needAttend = minRequired - attended;
        infoText = `Attend more ${needAttend}`;
        status = "Shortage ❌";
        statusClass = "shortage";
    } else {
    let canBunk = total - attended;
    infoText = `Can bunk ${canBunk}`;
    status = "Safe ✅";
    statusClass = "safe";
    }


    // ✅ Create row first
    let row = document.createElement("tr");

    // ✅ Apply row coloring
    if (percentage < 75) {
        row.classList.add("shortage-row");
    } else {
        row.classList.add("safe-row");
    }

    // ✅ Insert data
    row.innerHTML = `
        <td>${subject}</td>
        <td>${total}</td>
        <td>${attended}</td>
        <td>${percentage}%</td>
        <td>${infoText}</td>
        <td class="${statusClass}">${status}</td>
        <td><button class="delete-btn" onclick="deleteRow(this)">🗑</button></td>
    `;

    document.getElementById("tableBody").appendChild(row);

    // ✅ Clear input fields
    document.getElementById("subject").value = "";
    document.getElementById("total").value = "";
    document.getElementById("attended").value = "";
}

function deleteRow(btn) {
    btn.parentElement.parentElement.remove();
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    let btn = document.getElementById("themeBtn");
    btn.innerText = document.body.classList.contains("dark-mode")
        ? "🌞 Light Mode"
        : "🌙 Dark Mode";
}

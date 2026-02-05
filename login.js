const powerBtn = document.getElementById("powerBtn");
const loginCard = document.getElementById("loginCard");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

let lampOn = false;

// Toggle LAMP ON/OFF
powerBtn.addEventListener("click", function() {
    lampOn = !lampOn;
    if(lampOn) {
        document.body.style.backgroundColor = "#f5f6fa"; // LAMP ON = soft background
        loginCard.classList.add("active");
        powerBtn.textContent = "Turn Off LAMP";
    } else {
        document.body.style.backgroundColor = "#000000"; // LAMP OFF = black
        loginCard.classList.remove("active");
        powerBtn.textContent = "Turn On LAMP";
        message.textContent = ""; // clear any messages
    }
});

// Demo login
loginBtn.addEventListener("click", function() {
    if(!lampOn) return; // prevent login if lamp is off

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if(username === "admin" && password === "1234") {
        message.style.color = "#27ae60";
        message.textContent = "Login successful! ✅";
    } else {
        message.style.color = "#c0392b";
        message.textContent = "Invalid username or password ❌";
    }
});

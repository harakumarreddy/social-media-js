let currentUser = localStorage.getItem("currentUser");
if (!currentUser) location.href = "index.html";

let key = `notifications_${currentUser}`;
let notifications = JSON.parse(localStorage.getItem(key)) || [];

let list = document.getElementById("notifList");

if (notifications.length === 0) {
    list.innerHTML = "<p>No notifications yet</p>";
}

notifications.reverse().forEach(n => {
    list.innerHTML += `
        <div class="notification">
            <p>${n.text}</p>
            <span class="time">${n.time}</span>
        </div>
    `;
});

/* CLEAR AFTER VIEW */
localStorage.setItem(key, JSON.stringify([]));

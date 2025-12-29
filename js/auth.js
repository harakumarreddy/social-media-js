function signup() {
    let user = newUser.value.trim();
    let pass = newPass.value.trim();

    if (!user || !pass) {
        alert("All fields required");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.username === user)) {
        alert("User already exists");
        return;
    }

    users.push({ username: user, password: pass });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");
    window.location.href = "index.html";
}

function login() {
    let user = username.value.trim();
    let pass = password.value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let found = users.find(u => u.username === user && u.password === pass);

    if (found) {
        localStorage.setItem("currentUser", user);
        window.location.href = "feed.html";
        alert("login in succesfullyy")
    } else {
        alert("Invalid credentials");
    }
}

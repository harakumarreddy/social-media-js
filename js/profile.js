// document.getElementById("user").innerText =
//     "Username: " + localStorage.getItem("currentUser");

// function logout() {
//     localStorage.removeItem("currentUser");
//     window.location.href = "index.html";
// }


let currentUser = localStorage.getItem("currentUser");

/* PROTECT PAGE */
if (!currentUser) {
    window.location.href = "index.html";
}

/* USERNAME */
document.getElementById("profileName").innerText = currentUser;

/* POST COUNT */
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let myPosts = posts.filter(p => p.user === currentUser);
document.getElementById("postCount").innerText = myPosts.length;

/* PROFILE PIC */
let profilePic = document.getElementById("profilePic");
let savedPic = localStorage.getItem(`profilePic_${currentUser}`);

profilePic.src = savedPic || "https://via.placeholder.com/150";

/* UPLOAD PIC */
document.getElementById("profilePicInput").addEventListener("change", function () {
    let file = this.files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = () => {
        localStorage.setItem(`profilePic_${currentUser}`, reader.result);
        profilePic.src = reader.result;
    };
    reader.readAsDataURL(file);
});

/* LOGOUT */
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

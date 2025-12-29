

let currentUser = localStorage.getItem("currentUser");

/* SAFETY CHECK */
if (!currentUser) {
    window.location.href = "index.html";
}

/* LOAD POSTS */
let posts = JSON.parse(localStorage.getItem("posts")) || [];

/* 🔥 FORCE DEMO POSTS (RUN ONLY ONCE EVER) */
if (!localStorage.getItem("demoSeeded")) {

    posts = [
        {
            user: "alex",
            text: "Beautiful evening vibes 🌆",
            images: ["https://picsum.photos/600/400?random=11"],
            likes: 12,
            liked: false,
            comments: [
                { user: "maria", text: "Amazing view 😍" }
            ]
        },
        {
            user: "maria",
            text: "Coffee + code = perfect day ☕💻",
            images: ["https://picsum.photos/600/400?random=12"],
            likes: 20,
            liked: false,
            comments: [
                { user: "alex", text: "Absolutely true!" }
            ]
        },
        {
            user: "john",
            text: "Travel memories ✈️🌍",
            images: [
                "https://picsum.photos/600/400?random=13",
                "https://picsum.photos/600/400?random=14"
            ],
            likes: 30,
            liked: false,
            comments: []
        }
    ];

    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.setItem("demoSeeded", "true");
}

/* ADD POST */
function addPost() {
    let text = postText.value.trim();
    let images = [...imageInput.files];
    if (!text && images.length === 0) return;

    let promises = images.map(img => {
        return new Promise(res => {
            let reader = new FileReader();
            reader.onload = () => res(reader.result);
            reader.readAsDataURL(img);
        });
    });

    Promise.all(promises).then(imgs => {
        posts.unshift({
            user: currentUser,
            text,
            images: imgs,
            likes: 0,
            liked: false,
            comments: []
        });

        save();
        postText.value = "";
        imageInput.value = "";
        displayPosts();
    });
}

/* DISPLAY POSTS */
function displayPosts() {
    let div = document.getElementById("posts");
    div.innerHTML = "";

    posts.forEach((p, i) => {
        div.innerHTML += `
        <div class="post">
            <div class="post-header">
                <strong>${p.user}</strong>
                ${p.user === currentUser ? `<button onclick="deletePost(${i})">🗑</button>` : ""}
            </div>

            ${p.images.map(img => `<img src="${img}">`).join("")}

            <div class="post-content">
                <p>${p.text}</p>

                <button class="like-btn ${p.liked ? "liked" : ""}"
                        onclick="likePost(${i})">
                    ❤️ ${p.likes}
                </button>

                <div class="comment-box">
                    <input id="c${i}" placeholder="Add comment">
                    <button onclick="addComment(${i})">Post</button>
                </div>

                ${p.comments.map(c =>
                    `<p>💬 <b>${c.user}:</b> ${c.text}</p>`
                ).join("")}
            </div>
        </div>`;
    });
}
///----------add notification-----------////
function addNotification(toUser, message) {
    let key = `notifications_${toUser}`;
    let notifs = JSON.parse(localStorage.getItem(key)) || [];

    notifs.push({
        text: message,
        time: new Date().toLocaleString()
    });

    localStorage.setItem(key, JSON.stringify(notifs));
}
// ---------like-----//
function likePost(i) {
    let post = posts[i];

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    if (post.liked && post.user !== currentUser) {
        addNotification(
            post.user,
            `❤️ ${currentUser} liked your post`
        );
    }

    save();
    displayPosts();
}

function addComment(i) {
    let input = document.getElementById(`c${i}`);
    if (!input.value.trim()) return;

    posts[i].comments.push({
        user: currentUser,
        text: input.value
    });

    if (posts[i].user !== currentUser) {
        addNotification(
            posts[i].user,
            `💬 ${currentUser} commented on your post`
        );
    }

    input.value = "";
    save();
    displayPosts();
}




/* LIKE */
function likePost(i) {
    posts[i].liked = !posts[i].liked;
    posts[i].likes += posts[i].liked ? 1 : -1;
    save();
    displayPosts();
}

/* COMMENT */
function addComment(i) {
    let input = document.getElementById(`c${i}`);
    if (!input.value.trim()) return;

    posts[i].comments.push({
        user: currentUser,
        text: input.value
    });

    save();
    displayPosts();
}
/* SIMULATED LOADING (Professional UX) */
const loader = document.getElementById("loader");
const skeletons = document.getElementById("skeletons");
const postsDiv = document.getElementById("posts");

setTimeout(() => {
    loader.style.display = "none";
    skeletons.style.display = "none";
    postsDiv.style.display = "block";
    displayPosts();
}, 1200); // 1.2 sec loading


/* DELETE */
function deletePost(i) {
    if (confirm("Delete this post?")) {
        posts.splice(i, 1);
        save();
        displayPosts();
    }
}

/* DARK MODE */
function toggleTheme() {
    document.body.classList.toggle("dark");
}

/* SAVE */
function save() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

/* INITIAL LOAD */
displayPosts();





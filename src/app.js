// HTML CLASSES:
const container = document.querySelector(".postsContainer")

// Отримання списку постів

async function getPosts() {
    try {
        return await fetch(`http://localhost:3000/posts/`)
    } catch (error) {

        return console.error(error);

    }

}

// Створення нового поста

async function createPost(post) {

    const options = {
        method: "POST",
        body: JSON.stringify(post),
        headers: {
            "Content-Type": "application/json; charset=UTF-8",
        },
    };
    try {
        return await fetch("http://localhost:3000/posts/", options)
    }catch(error) {
        return error
    }

}

// Оновлення поста

async function updatePost(id, object) {
const options = {
        method: "PUT",
        body: JSON.stringify(object),
        headers: {
            "Content-Type": "application/json; charset=UTF-8",
        },
    };
    try {
        return await fetch(`http://localhost:3000/posts/${id}`, options)
    }catch(error) {
        return error
    }

}

// Видалення поста

async function deletePost(id) {

    try {
        return await fetch(`http://localhost:3000/posts/${id}`, { method: "DELETE", })
    }catch(error) {
        return error
    }

}

// Додавання коментаря до поста

async function createComment(postId, comment) {
    const options = {
        method: "POST",
        body: JSON.stringify(comment),
        headers: {
            "Content-Type": "application/json; charset=UTF-8",
        },
    };
    try {
        return await fetch("http://localhost:3000/posts/1/comments", options)
    }catch(error) {
        return error
    }
}

// Оновлення відображення постів на сторінці

function renderPosts(posts) {
    console.log(posts)
    const posthMap = posts.map(post => {
        const commentsHtml = post.comments.map(comment => {
            const htmlComment = `
            <li class="comment">${comment}</li>
            `
            return htmlComment
        }).join(``)
        const html = `
        <li class="post">

<h2 class="headline">${post.headline}</h2>

<p class="insideText">${post.insideText}</p>

<button class="editPostButton" id="edit">Редагувати</button>

<button class="deletePostButton" id="delete">Видалити</button>

<div class="commentsContainer" id="comments-container">

<h3>Коментарі:</h3>

<ul class="comments">

${commentsHtml}

</ul>

<form class="createCommentForm">

<input type="text" class="commentInput" placeholder="Новий коментар" required>

<button type="submit">Додати коментар</button>

</form>

</div>

</li>
        `
        return html
    })
    const string = posthMap.join(``)
    container.insertAdjacentHTML("beforeend", string)
}

// Обробник події для створення поста

// document.getElementById('createPostForm').addEventListener('submit', cb);

// Обробник події для редагування поста

// document.addEventListener('click', cb);

// Обробник події для видалення поста

// document.addEventListener('click', cb);

// Обробник події для додавання коментаря

// document.addEventListener('submit', cb);

// Запуск додатку

async function startApp() {

    const posts = await getPosts().then((result) => result.json()).then((resultdata) => renderPosts(resultdata));
    renderPosts(posts)
}

startApp();
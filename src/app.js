// HTML CLASSES:
const container = document.querySelector(".postsContainer")
const form = document.getElementById("createPostForm")
const modal = document.querySelector(".modal")
const backdrop = document.querySelector(".backdrop")
const closeBtn = document.querySelector(".close-modal")
const modalForm = document.querySelector(".modal-form")

// END

closeBtn.addEventListener("click", (event) => {
    backdrop.classList.add("hidden")
    document.querySelector(".title").value = "";
    document.querySelector(".content").value = "";
})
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

async function updatePost(object, id) {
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
    const posthMap = posts.map(post => {
        const commentsHtml = (post.comments || []).map(comment => {
            const htmlComment = `
            <li class="comment">${comment}</li>
            `
            return htmlComment
        }).join(``)
        const html = `
        <li class="post">
<p class="id">${post.id}</p>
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

form.addEventListener("submit", (event) => {
    event.preventDefault()
    // container.innerHTML = "";
    const title = event.target.elements.title.value;
    const content = event.target.elements.content.value;
    const object = {
        "headline": `${title}`,
        "insideText": `${content}`,
            "comments": [

            ]
    }
    createPost(object)
                    // setTimeout(() => {
                    //     getPosts().then((result) => result.json()).then((resultdata) => renderPosts(resultdata))
                    // }, 5)
})

// Обробник події для редагування поста

// document.addEventListener('click', cb);

// Обробник події для видалення поста



// Обробник події для додавання коментаря

// document.addEventListener('submit', cb);

// Запуск додатку

async function startApp() {

    const posts = await getPosts().then((result) => result.json()).then((resultdata) => {
                renderPosts(resultdata)
        const deletebtns = document.querySelectorAll(".deletePostButton")
        const updatebtns = document.querySelectorAll(".editPostButton")
        deletebtns.forEach(button => {
            button.addEventListener("click", (event) => {
                // container.innerHTML = "";
                const theid = button.parentElement.querySelector(".id").textContent;
                deletePost(theid)
                    // setTimeout(() => {
                    //     getPosts().then((result) => result.json()).then((resultdata) => renderPosts(resultdata))
                    // }, 5)
            })
        })
        updatebtns.forEach(button => {
            button.addEventListener("click", (event) => {
                backdrop.classList.remove("hidden")
                modalForm.addEventListener("submit", (event) => {
                    event.preventDefault()
                    // container.innerHTML = "";
                    backdrop.classList.add("hidden")
                    const theid = button.parentElement.querySelector(".id").textContent;
                    const title = event.target.elements.title.value;
                    const content = event.target.elements.content.value;
                    console.log(content)
                    const object = {
                        "headline": `${title}`,
                        "insideText": `${content}`
                    }
                    updatePost(object, theid)
                    // setTimeout(() => {
                    //     getPosts().then((result) => result.json()).then((resultdata) => renderPosts(resultdata))
                    // }, 5)
                })
            })
        })
    });
    renderPosts(posts)
}

startApp();
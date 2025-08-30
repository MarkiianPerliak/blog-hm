const u=document.querySelector(".postsContainer");async function t(){try{return await fetch("http://localhost:3000/posts/")}catch(u){return console.error(u)}}function e(t){console.log(t);let e=t.map(u=>{let t=u.comments.map(u=>`
            <li class="comment">${u}</li>
            `).join("");return`
        <li class="post">

<h2 class="headline">${u.headline}</h2>

<p class="insideText">${u.insideText}</p>

<button class="editPostButton" id="edit">\u{420}\u{435}\u{434}\u{430}\u{433}\u{443}\u{432}\u{430}\u{442}\u{438}</button>

<button class="deletePostButton" id="delete">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>

<div class="commentsContainer" id="comments-container">

<h3>\u{41A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}\u{456}:</h3>

<ul class="comments">

${t}

</ul>

<form class="createCommentForm">

<input type="text" class="commentInput" placeholder="\u{41D}\u{43E}\u{432}\u{438}\u{439} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}" required>

<button type="submit">\u{414}\u{43E}\u{434}\u{430}\u{442}\u{438} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}</button>

</form>

</div>

</li>
        `}).join("");u.insertAdjacentHTML("beforeend",e)}!async function(){let u=await t().then(u=>u.json()).then(u=>e(u));e(u)}();
//# sourceMappingURL=blog-hm.3dc58f90.js.map

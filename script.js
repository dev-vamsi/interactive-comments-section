function loadComments() {
    let storedComments = localStorage.getItem("comments");
    let currentUser = localStorage.getItem("current_user");
    if (storedComments) {
        renderComments({
            comments: storedComments,
            currentUser,
        });
    } else {
        fetch("./data.json")
            .then((res) => res.json())
            .then((data) => {
                renderComments(data);
            });
    }
}

function getCommentHTML(commentDetails) {
    return `
        <div class="comment">
            <div class="score">
                <button class="button_plus">
                    <img src="./images/icon-plus.svg" alt="plus icon"/>
                </button>
                <p class="score-value">${commentDetails.score}</p>
                <button class="button_minus">
                    <img src="./images/icon-minus.svg" alt="minus icon"/>
                </button>
            </div>
            <div class="comment-details">
                <div class="comment-header">
                    <div class="author-details">
                        <img src="${commentDetails.user.image.png}" alt="amyrobson" class="author-avatar"/>
                        <p class="author-name">${commentDetails.user.username}</p>
                        <p>${commentDetails.createdAt}</p>
                    </div>
                    <div class="reply">
                        <img src="./images/icon-reply.svg" alt="reply icon"/>
                        <button>
                            <span>Reply</span>
                        </button>
                    </div>
                </div>
                <p class="comment-description">${commentDetails.content}</p>
            </div>
        </div>
    `;
}

function renderComments(commentsData) {
    const commentsContainer = document.getElementById("comments-container");
    console.log(commentsData);
    commentsData.comments.forEach((comment) => {
        const commentElem = document.createElement("div");
        commentElem.classList.add("comment");
        commentElem.innerHTML = getCommentHTML(comment);

        commentsContainer.appendChild(commentElem);
    });
}

loadComments();

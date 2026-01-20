let books = [
    {
        name: "Die Geheimnisse des Ozeans",
        author: "Clara Meer",
        likes: 1250,
        liked: true,
        price: 19.99,
        publishedYear: 2018,
        genre: "Fantasy",
        comments: [
            {
                name: "Leser123",
                comment:
                    "Ein faszinierendes Abenteuerbuch, das mich von der ersten Seite an gefesselt hat.",
            },
            {
                name: "Bookworm84",
                comment:
                    "Eine romantische Geschichte, die mein Herz berührt und mich zum Nachdenken gebracht hat.",
            },
            {
                name: "FantasyFanatic",
                comment:
                    "Eine spannende Fantasiewelt, die ich nur schwer aus der Hand legen konnte.",
            },
            {
                name: "SciFiGuru",
                comment:
                    "Ein cleverer Science-Fiction-Roman mit interessanten Zeitreise-Konzepten und Charakteren.",
            },
            {
                name: "NovelLover",
                comment:
                    "Ein Buch, das voller magischer Überraschungen steckt und mich begeistert hat.",
            },
        ],
    },
    {
        name: "Der vergessene Pfad",
        author: "Maximilian Schwarz",
        likes: 980,
        liked: false,
        price: 14.5,
        publishedYear: 2021,
        genre: "Fantasy",
        comments: [],
    },
    {
        name: "Die Farben des Himmels",
        author: "Laura Blau",
        likes: 1520,
        liked: true,
        price: 22.95,
        publishedYear: 2019,
        genre: "Romantik",
        comments: [
            {
                name: "LeserPeter",
                comment:
                    "Die Handlung war fesselnd und die Charaktere unglaublich lebendig dargestellt.",
            },
            {
                name: "BookLover21",
                comment:
                    "Ein romantisches Meisterwerk, das mich tief berührt und bewegt hat.",
            },
            {
                name: "FantasyNerd",
                comment:
                    "Fantastische Welten und epische Abenteuer - genau mein Geschmack!",
            },
            {
                name: "SciFiEnthusiast",
                comment:
                    "Die Zeitreise-Elemente waren genial und haben die Story spannend gemacht.",
            },
            {
                name: "ReadingAddict",
                comment:
                    "Ein unvergessliches Buch, das mich auf eine magische Reise mitgenommen hat.",
            },
        ],
    },
    {
        name: "Das Rätsel der Zeit",
        author: "Alexander Weiss",
        likes: 750,
        liked: false,
        price: 18.0,
        publishedYear: 2020,
        genre: "Science-Fiction",
        comments: [
            {
                name: "BuchKenner",
                comment:
                    "Ein spannendes Abenteuer, das mich von Anfang an mitgerissen hat.",
            },
            {
                name: "LeseWurm",
                comment:
                    "Die Liebesgeschichte war herzergreifend und wunderschön geschrieben.",
            },
        ],
    },
    {
        name: "Der letzte Wächter",
        author: "Sabine Grün",
        likes: 1300,
        liked: true,
        price: 16.75,
        publishedYear: 2017,
        genre: "Fantasy",
        comments: [],
    },
    {
        name: "Im Schatten des Mondes",
        author: "Philipp Silber",
        likes: 890,
        liked: false,
        price: 12.3,
        publishedYear: 2022,
        genre: "Science-Fiction",
        comments: [
            {
                name: "BücherLiebhaber",
                comment:
                    "Eine magische Reise durch eine faszinierende Fantasiewelt, absolut fesselnd.",
            },
            {
                name: "Leseratte",
                comment:
                    "Ein packender Science-Fiction-Roman, der mich zum Nachdenken gebracht hat.",
            },
        ],
    },
    {
        name: "Jenseits der Sterne",
        author: "Oliver Schwarz",
        likes: 1450,
        liked: true,
        price: 21.0,
        publishedYear: 2015,
        genre: "Science-Fiction",
        comments: [
            {
                name: "Leser123",
                comment:
                    "Ein fesselndes Abenteuer, das mich von Anfang bis Ende mitgerissen hat.",
            },
        ],
    },
    {
        name: "Das verborgene Königreich",
        author: "Elena Gold",
        likes: 920,
        liked: false,
        price: 17.5,
        publishedYear: 2020,
        genre: "Fantasy",
        comments: [
            {
                name: "Bookworm92",
                comment:
                    "Ein faszinierendes Buch, das mich von der ersten Seite an gefesselt hat.",
            },
        ],
    },
    {
        name: "Liebe in Zeiten des Krieges",
        author: "Emilia Rot",
        likes: 1800,
        liked: true,
        price: 19.99,
        publishedYear: 2016,
        genre: "Romantik",
        comments: [
            {
                name: "Bibliophile23",
                comment:
                    "Die Fantasiewelt war so lebendig, ich konnte das Buch kaum aus der Hand legen.",
            },
            {
                name: "StorySeeker",
                comment:
                    "Eine unglaublich berührende Liebesgeschichte, die mich tief bewegt hat.",
            },
            {
                name: "SciFiExplorer",
                comment:
                    "Spannende Zukunftsvisionen und interessante Charaktere machten diesen Roman einzigartig.",
            },
        ],
    },
];

function init() {
    renderBook();
}

function renderBook() {
    const contentRef = document.getElementById("contentBook");
    contentRef.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        const book = books[i];

        const renderArticleBooks = document.getElementById("contentBook");
        renderArticleBooks.innerHTML += /*html*/ `

        <article id="bookContent">
            <h2 id="head">${books[i].name}</h2>
            <img src="" alt="" />
            <div class="priceLike">
                <p>${books[i].price}</p>
                <div id="bookLike${i}"></div>
            </div>


            <table id="tableBook">
                <tr>
                    <td>Author</td>
                    <td>${books[i].author}</td>
                </tr>
                <tr>
                    <td>Erscheinungsjahr:</td>
                    <td>${books[i].publishedYear}</td>
                </tr>
                <tr>
                    <td>Genre:</td>
                    <td>${books[i].genre}</td>
                </tr>
            </table>
            <div class="commentBook">
            <span>Kommentare</span>
            <div class="CommentarArea" id="commentarArea${i}">
            <div class="commentSection">

            </div>
            </div>
        <form action="">
            <div>
            <input id="commentName${i}" placeholder="Name">
            <input id="commentText${i}" placeholder="Kommentar">
            <button type="button" onclick="clickCommentBtn(${i})">
            <img src="./assets/sendArrow.png" alt="Senden">
            </button>
            </div>
    </form>
    </div>
        </article>
    
    `;
        renderComment(i);
        renderLikeBtn(i);
    }
}

function renderComment(bookIndex) {
    let commentAreaRef = document.getElementById("commentarArea" + bookIndex);

    if (!commentAreaRef) return;

    commentAreaRef.innerHTML = "";

    for (let i = 0; i < books[bookIndex].comments.length; i++) {
        commentAreaRef.innerHTML += commentTemplate(bookIndex, i);
    }
}

function clickCommentBtn(bookIndex) {
    let nameRef = document.getElementById("commentName" + bookIndex);
    let commentRef = document.getElementById("commentText" + bookIndex);

    if (nameRef.value === "" || commentRef.value === "") return;

    let newComment = {
        name: nameRef.value,
        comment: commentRef.value,
    };

    books[bookIndex].comments.push(newComment);
    renderComment(bookIndex);

    nameRef.value = "";
    commentRef.value = "";
}

function commentTemplate(bookIndex, commentIndex) {
    let comment = books[bookIndex].comments[commentIndex];

    return /*html*/ `
        <p class="commentName"><strong>[${books[bookIndex].comments[commentIndex].name}]</strong></p>
        <p class="commentText">[${books[bookIndex].comments[commentIndex].comment}]</p>
    `;
}

function clickLikeBtn(bookIndex) {
    if (books[bookIndex].liked == true) {
        books[bookIndex].likes++;
    } else {
        books[bookIndex].likes--;
    }

    books[bookIndex].liked = !books[bookIndex].liked;

    renderLikeBtn(bookIndex);
    renderLikeCounter(bookIndex);
}

function renderLikeBtn(bookIndex) {
    let likeAreaRef = document.getElementById("bookLike" + bookIndex);
    let imageString = "";

    imageString = books[bookIndex].liked
        ? "./assets/unlike.png"
        : "./assets/like.png";
    likeAreaRef.innerHTML = likeTemplate(bookIndex, imageString);
}

function renderLikeCounter(bookIndex) {
    let textRef = document.getElementById("bookLikeCounter" + bookIndex);
    textRef.innerText = books[bookIndex].likes.toString();
}

function likeTemplate(bookIndex, srcString) {
    return /*html*/ `
        <span id="bookLikeCounter${bookIndex}">
            ${books[bookIndex].likes}
        </span>
        <button class="bookLikeBtn" onclick="clickLikeBtn(${bookIndex})">
            <img id="bookLikesImg${bookIndex}" src="${srcString}" alt="Like">
        </button>
    `;
}

let input = document.querySelector("input");
let textarea = document.querySelector("textarea");
let button = document.querySelector("button");
let date = new Date();
let formatDate = date.toLocaleDateString("it-IT");


button.addEventListener("click", () => {
    let title = input.value;
    let content = textarea.value;

    if (title && content) {
        let article = document.createElement("article");
        article.innerHTML = `<h2>${title}</h2><p>${content}</p>`;
        date = new Date();
        formatDate = date.toLocaleDateString("it-IT");
        article.innerHTML += `<span>${formatDate}</span>`;
        document.body.appendChild(article);
    }
    if (input.value && textarea.value) {
        input.value = "";
        textarea.value = "";
    }
});

button.addEventListener("click", () => {
    if (title === "" || content === "") {
        alert("Per favore, compila entrambi i campi.");
        return;
    }
});


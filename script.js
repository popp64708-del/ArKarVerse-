
const search = document.getElementById("search");

const articles = document.querySelectorAll(".article");

search.addEventListener("input", function() {

    const keyword = search.value.toLowerCase();

    articles.forEach(function(article) {

        const content = article.innerText.toLowerCase();

        if (content.includes(keyword)) {
            article.style.display = "block";
        } else {
            article.style.display = "none";
        }

        });

});

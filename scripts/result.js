(function () {
    const Result = {
        correctAnswersLink: null,
        init() {
            const url = new URL(location.href);
            document.getElementById("result-score").innerText = url.searchParams.get("score") + "/"
                + url.searchParams.get("total");
            this.rightAnswers();
        },
        rightAnswers() {
            this.correctAnswersLink = document.getElementById("correct-answers-link");
            this.correctAnswersLink.onclick = function() {
                location.href = "answers.html" + location.search;
            }
        }
    }

    Result.init();
})();
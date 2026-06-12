(function () {
    const Answers = {
        init() {
            checkUserData();
            const url = new URL(location.href);
            const testId = url.searchParams.get("id");
            if (testId) {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", "https://testologia.ru/get-quiz-right?id=" + testId, false);
                xhr.send();
                this.showQuiz();
                if (xhr.status === 200 && xhr.responseText) {
                    try {
                        this.quiz = JSON.parse(xhr.responseText);
                    } catch (e) {
                        location.href = "index.html";
                    }
                    this.showQuiz();
                } else {
                    location.href = "index.html";
                }
            } else {
                location.href = "index.html";
            }
        },
        showQuiz() {
            console.log(this.quiz);
        }
    }
    Answers.init();
}());
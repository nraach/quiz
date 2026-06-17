(function () {
    const Answers = {
        backToResultLink: null,
        questionOption: null,
        testId: null,
        init() {
            this.testId = sessionStorage.getItem("testId");
            if (this.testId) {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", "http://testologia.site/get-quiz?id=" + this.testId, false);
                xhr.send();
                if (xhr.status === 200 && xhr.responseText) {
                    try {
                        this.quiz = JSON.parse(xhr.responseText);
                        console.log(this.quiz);
                    } catch (e) {
                        location.href = "index.html";
                    }
                } else {
                    location.href = "index.html";
                }
            } else {
                location.href = "index.html";
            }
            this.showAnswers();
            this.backToTest();
        },
        backToTest() {
            this.backToResultLink = document.getElementById('back-to-result-link');
            this.backToResultLink.onclick = function () {
                location.href = "result.html" + location.search;
            }
        },
        showAnswers() {
            document.getElementById("test-number").innerText = this.quiz.name;
            const answersQuestions = document.getElementById("answers-questions");
            const questions = this.quiz.questions;
            answersQuestions.innerHTML = "";
            for (let i = 0; i < questions.length; i++) {
                const answersQuestion = document.createElement("div");
                answersQuestion.className = "answers-question"

                const questionTitle = document.createElement("div");
                questionTitle.className = "question-title";
                questionTitle.innerHTML = "<span>Вопрос " + (i + 1)
                    + ":</span> " + questions[i].question;

                const questionOptions = document.createElement("div");
                questionOptions.className = "answers-question-options";

                answersQuestion.appendChild(questionTitle);
                answersQuestion.appendChild(questionOptions);


                questions[i].answers.forEach(answer => {
                    this.questionOption = document.createElement("div");
                    this.questionOption.className = "question-option";

                    const inputId = "answer-" + answer.id;
                    const inputElement = document.createElement("input");
                    inputElement.className = "option-answer";
                    inputElement.setAttribute("id", inputId);
                    inputElement.setAttribute("type", "radio");
                    inputElement.setAttribute("name", "answer");
                    inputElement.setAttribute("value", answer.id);

                    const labelElement = document.createElement("label");
                    labelElement.setAttribute("for", inputId);
                    labelElement.innerText = answer.answer;

                    this.questionOption.appendChild(inputElement);
                    this.questionOption.appendChild(labelElement);

                    questionOptions.appendChild(this.questionOption);
                });

                answersQuestions.appendChild(answersQuestion);
            }
            this.correctAnswers(this.testId);
        },
        correctAnswers() {
            let userResult = sessionStorage.getItem("userResult");
            userResult = JSON.parse(userResult)
            if (this.testId) {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", "https://testologia.ru/get-quiz-right?id=" + this.testId, false);
                xhr.send();
                if (xhr.status === 200 && xhr.responseText) {
                    try {
                        this.quiz = JSON.parse(xhr.responseText);
                    } catch (e) {
                        location.href = "index.html";
                    }
                } else {
                    location.href = "index.html";
                }
            } else {
                location.href = "index.html";
            }
            for (i = 0; i < this.quiz.length; i++) {
                if (userResult[i].chosenAnswerId && this.quiz[i] === userResult[i].chosenAnswerId) {
                    const trueAnswer = document.getElementById("answer-" + userResult[i].chosenAnswerId)
                    trueAnswer.closest('.question-option').classList.add("true");
                } else if (userResult[i].chosenAnswerId && this.quiz[i] !== userResult[i].chosenAnswerId) {
                    const wrongAnswer = document.getElementById("answer-" + userResult[i].chosenAnswerId)
                    wrongAnswer.closest('.question-option').classList.add("wrong");
                }
            }
        }
    }
    Answers.init();
}());
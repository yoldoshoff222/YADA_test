// ===== GLOBAL =====
let questions = [];
let current = 0;
let score = 0;

// ===== TEST BOSHLASH =====
function startTest(fanName) {

    const text = window[fanName];

    if (!text || typeof text !== "string") {
        alert("Fan topilmadi!");
        console.error("Fan topilmadi:", fanName);
        return;
    }

    questions = parseText(text);

    if (questions.length === 0) {
        alert("Savollar topilmadi!");
        return;
    }

    current = 0;
    score = 0;

    document.getElementById("menu").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    const fanTitle = document.getElementById("fanTitle");

    if (fanName === "fan1") fanTitle.innerText = "📘 Tabiatshunoslik";
    else if (fanName === "fan2") fanTitle.innerText = "📗 Fan 2";
    else if (fanName === "fan3") fanTitle.innerText = "📙 Fan 3";
    else if (fanName === "fan4") fanTitle.innerText = "📕 Fan 4";

    showQuestion();
}

// ===== SAVOLLARNI O'QISH =====
function parseText(text) {

    const blocks = text.split("++++");
    let result = [];

    blocks.forEach(block => {

        block = block.trim();

        if (!block) return;

        const parts = block
            .split("====")
            .map(x => x.trim())
            .filter(x => x.length);

        if (parts.length < 5) return;

        const question = parts[0];

        let correct = "";
        let options = [];

        for (let i = 1; i < parts.length; i++) {

            let item = parts[i];

            if (item.startsWith("#")) {
                item = item.substring(1).trim();
                correct = item;
            }

            options.push(item);
        }

        if (question && options.length >= 2) {
            result.push({
                question,
                options,
                correct
            });
        }

    });

    // SAVOLLARNI ARALASHTIRADI
    result = shuffle(result);

    // FAQAT 30 TA SAVOL OLADI
    return result.slice(0, 30);
}

// ===== SAVOLNI CHIQARISH =====
function showQuestion() {

    const q = questions[current];

    document.getElementById("question").innerText =
        q.question;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    const mixedAnswers = shuffle([...q.options]);

    mixedAnswers.forEach(option => {

        const btn = document.createElement("button");

        btn.innerText = option;

        btn.onclick = () =>
            selectAnswer(btn, q.correct);

        answers.appendChild(btn);
    });

    document.getElementById("progress").innerText =
        `${current + 1} / ${questions.length}`;

    document.getElementById("liveScore").innerText =
        `Ball: ${score}`;
}

// ===== JAVOB TANLASH =====
function selectAnswer(button, correct) {

    const allButtons =
        document.querySelectorAll("#answers button");

    allButtons.forEach(btn => {

        btn.disabled = true;

        if (btn.innerText === correct) {
            btn.classList.add("correct");
        }

    });

    if (button.innerText === correct) {

        score++;

    } else {

        button.classList.add("wrong");

    }

    document.getElementById("liveScore").innerText =
        `Ball: ${score}`;

    setTimeout(() => {

        current++;

        if (current < questions.length) {

            showQuestion();

        } else {

            finishTest();

        }

    }, 600);
}

// ===== NATIJA =====
function finishTest() {

    document.getElementById("quiz")
        .classList.add("hidden");

    document.getElementById("result")
        .classList.remove("hidden");

    const percent =
        Math.round((score / questions.length) * 100);

    document.getElementById("score").innerHTML =
        `
        To'g'ri javoblar: ${score}<br>
        Jami savollar: ${questions.length}<br>
        Natija: ${percent}%
        `;
}

// ===== RANDOM =====
function shuffle(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] =
            [array[j], array[i]];
    }

    return array;
}
document.addEventListener("DOMContentLoaded", () => {
    const zodiacNames = [
        "♈ 牡羊座", "♉ 牡牛座", "♊ 双子座", "♋ 蟹座",
        "♌ 獅子座", "♍ 乙女座", "♎ 天秤座", "♏ 蠍座",
        "♐ 射手座", "♑ 山羊座", "♒ 水瓶座", "♓ 魚座"
    ];

    let selectedMyZodiac = null;
    let selectedPartnerZodiac = null;

    const myButtons = document.querySelectorAll("#my-zodiac-buttons .zodiac-btn");
    const partnerButtons = document.querySelectorAll("#partner-zodiac-buttons .zodiac-btn");

    const resultContainer = document.getElementById("result-container");
    const myZodiacDisplay = document.getElementById("my-zodiac-display");
    const partnerZodiacDisplay = document.getElementById("partner-zodiac-display");
    const totalScore = document.getElementById("total-score");
    const catchphrase = document.getElementById("catchphrase");
    const loveScore = document.getElementById("love-score");
    const friendScore = document.getElementById("friend-score");
    const workScore = document.getElementById("work-score");

    const generalText = document.getElementById("general-text");
    const loveText = document.getElementById("love-text");
    const friendText = document.getElementById("friend-text");
    const luckyText = document.getElementById("lucky-text");

    const swapBtn = document.getElementById("swap-btn");
    const resetBtn = document.getElementById("reset-btn");

    function updateButtonHighlight() {
        myButtons.forEach(btn => {
            const id = parseInt(btn.getAttribute("data-zodiac"));
            btn.classList.toggle("selected", id === selectedMyZodiac);
        });
        partnerButtons.forEach(btn => {
            const id = parseInt(btn.getAttribute("data-zodiac"));
            btn.classList.toggle("selected", id === selectedPartnerZodiac);
        });
    }

    function showMatchResult(shouldScroll = true) {
        if (selectedMyZodiac === null || selectedPartnerZodiac === null) return;

        const key = `${selectedMyZodiac}_${selectedPartnerZodiac}`;
        const data = matchData[key];
        if (!data) return;

        myZodiacDisplay.innerText = zodiacNames[selectedMyZodiac];
        partnerZodiacDisplay.innerText = zodiacNames[selectedPartnerZodiac];
        totalScore.innerText = `${data.score}%`;
        catchphrase.innerText = `「${data.catchphrase}」`;
        loveScore.innerText = `${data.subScores.love}%`;
        friendScore.innerText = `${data.subScores.friend}%`;
        workScore.innerText = `${data.subScores.work}%`;

        generalText.innerText = data.general;
        loveText.innerText = data.love;
        friendText.innerText = data.friend;
        luckyText.innerText = data.lucky;

        resultContainer.classList.remove("hidden");
        if (shouldScroll) {
            resultContainer.scrollIntoView({ behavior: "smooth" });
        }
    }

    myButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            selectedMyZodiac = parseInt(btn.getAttribute("data-zodiac"));
            updateButtonHighlight();
            showMatchResult(true);
        });
    });

    partnerButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            selectedPartnerZodiac = parseInt(btn.getAttribute("data-zodiac"));
            updateButtonHighlight();
            showMatchResult(true);
        });
    });

    // 自分と相手を入れ替えるボタン
    swapBtn.addEventListener("click", () => {
        if (selectedMyZodiac === null || selectedPartnerZodiac === null) return;
        const temp = selectedMyZodiac;
        selectedMyZodiac = selectedPartnerZodiac;
        selectedPartnerZodiac = temp;
        updateButtonHighlight();
        showMatchResult(false);
    });

    // リセットボタン
    resetBtn.addEventListener("click", () => {
        selectedMyZodiac = null;
        selectedPartnerZodiac = null;
        updateButtonHighlight();
        resultContainer.classList.add("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

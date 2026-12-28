
// Scroll to the birthday letter
function scrollToMessage() {
    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });
}


// Floating hearts animation
function createHeart() {
    const container = document.getElementById("hearts");
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 800);


// Blow out birthday candles
function blowCandles() {
    const flames = document.querySelectorAll(".flame");

    flames.forEach(flame => {
        flame.style.display = "none";
    });

    document.getElementById("wishMessage").innerText =
        "Let the magic happen ♡";

    document.getElementById("wishButton").innerText =
        "Wish made ❤️";
}


// Reveal final message
function showFinalMessage() {
    const message = document.getElementById("finalMessage");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

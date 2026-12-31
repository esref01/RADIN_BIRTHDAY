window.addEventListener("load", () => {
    const title = document.querySelector("body > h1");
    const name = document.querySelector("body > h2");
    const message = document.querySelector("body > p");

    [title, name, message].forEach(element => {
        element.style.opacity = "0";
    });

    setTimeout(() => {
        title.style.transition = "2s";
        title.style.opacity = "1";
    }, 500);

    setTimeout(() => {
        name.style.transition = "2s";
        name.style.opacity = "1";
    }, 1500);

    setTimeout(() => {
        message.style.transition = "2s";
        message.style.opacity = "1";
    }, 2500);
});

const button = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surpriseMessage");
const countdown = document.getElementById("countdown");
const welcome = document.getElementById("welcome");

document.getElementById("enterBtn").addEventListener("click", () => {
    welcome.classList.add("hide");

    setTimeout(() => {
        welcome.style.display = "none";
    }, 1000);
});

button.addEventListener("click", () => {
    button.disabled = true;
    button.style.display = "none";

    let number = 5;
    countdown.style.display = "block";
    countdown.textContent = number;

    const timer = setInterval(() => {
        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);
            countdown.style.display = "none";
            surprise.style.display = "block";

            const finalMessage = document.querySelector(".final-message");
            finalMessage.style.display = "block";

            const finalText = finalMessage.querySelector("p");
            const messageText = finalText.textContent.trim();

            finalText.textContent = "";
            let charIndex = 0;

            const typing = setInterval(() => {
                finalText.textContent += messageText.charAt(charIndex);
                charIndex++;

                if (charIndex >= messageText.length) {
                    clearInterval(typing);
                }
            }, 45);

            for (let i = 0; i < 20; i++) {
                setTimeout(createFirework, i * 100);
            }
        }
    }, 1000);
});

function createStar() {
    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";
    star.style.left = Math.random() * 100 + "vw";
    star.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(star);
    setTimeout(() => star.remove(), 7000);
}

setInterval(createStar, 300);

function createFirework() {
    const firework = document.createElement("div");
    firework.className = "firework";
    firework.textContent = "✨";
    firework.style.left = Math.random() * 90 + "vw";
    firework.style.top = Math.random() * 70 + "vh";

    document.body.appendChild(firework);
    setTimeout(() => firework.remove(), 1500);
}

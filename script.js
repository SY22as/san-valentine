const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
let timer; // para controlar el temporizador

noBtn.addEventListener("click", () => {
    message.innerHTML = "Creo que te equivocaste, querías poner que sí. Inténtalo de nuevo ❤️";
    message.classList.remove("hidden");

    // limpiar temporizador previo si lo hubiera
    clearTimeout(timer);

    // ocultar mensaje después de 5 segundos
    timer = setTimeout(() => {
        message.classList.add("hidden");
    }, 3000);
});

yesBtn.addEventListener("click", () => {
    message.innerHTML = "¡Me haces la persona más feliz del mundo!, Nos vemos a las 12:30 Te amo ❤️✨";
    message.classList.remove("hidden");

    // animación de corazones
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (2 + Math.random() * 3) + "s";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }
});

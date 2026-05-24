const counter = document.getElementById("counter");

const startDate = new Date("May 24, 2025 00:00:00");

function updateCounter(){

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
    );

    counter.innerHTML = `
        ${days} días 
        ${hours} horas 
        ${minutes} minutos 
        ${seconds} segundos
    `;
}

setInterval(updateCounter, 1000);
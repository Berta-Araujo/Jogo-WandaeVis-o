const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const gameArea = document.getElementById('gameArea');
const statusColisao = document.getElementById('statusColisao');
const gameOver = document.getElementById('gameOver');
const counstep = document.getElementById('counstep');
const chegada = document.getElementById('chegada');
const vitoria = document.getElementById('vitoria');

let posX = 150;
let posY = 0;
const velocidade = 20;

let jogoAtivo = true;

window.addEventListener('keydown', (e) => {

    if (!jogoAtivo) return;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
    }

    const areaWidth = gameArea.clientWidth;
    const areaHeight = gameArea.clientHeight;
    const playerWidth = player.offsetWidth;
    const playerHeight = player.offsetHeight;


    switch (e.key) {

        case 'ArrowUp':
            if (posY - velocidade >= 0) posY -= velocidade;
            break;

        case 'ArrowDown':
            if (posY + playerHeight + velocidade <= areaHeight)
                posY += velocidade;
            break;

        case 'ArrowLeft':
            if (posX - velocidade >= 0) posX -= velocidade;
            break;

        case 'ArrowRight':
            if (posX + playerWidth + velocidade <= areaWidth)
                posX += velocidade;
            break;

    }

    counstep.textContent = Number(counstep.textContent) + 1;

    player.style.left = `${posX}px`;
    player.style.top = `${posY}px`;

    checarColisao();

});


function checarColisao() {

    const r1 = player.getBoundingClientRect();
    const r2 = obstacle.getBoundingClientRect();
    const r3 = chegada.getBoundingClientRect();


    const colidiu = !(
        r1.right < r2.left ||
        r1.left > r2.right ||
        r1.bottom < r2.top ||
        r1.top > r2.bottom
    );


    const salvouVisao = !(
        r1.right < r3.left ||
        r1.left > r3.right ||
        r1.bottom < r3.top ||
        r1.top > r3.bottom
    );


    if (colidiu) {

        jogoAtivo = false;

        statusColisao.textContent = "GAME OVER!";
        statusColisao.className = "alert alert-danger mt-3 text-center fw-bold";

        obstacle.classList.add("agathaParada");

        player.classList.add("virarPo");

        gameOver.style.display = "block";

    }


    else if (salvouVisao) {

        jogoAtivo = false;

        statusColisao.textContent = "Wanda encontrou o Visão!";
        statusColisao.className = "alert alert-success mt-3 text-center fw-bold";

        obstacle.classList.add("agathaParada");

        vitoria.style.display = "block";

    }

    else {

        statusColisao.textContent = "Corre Wanda, salve o Visão!";
        statusColisao.className = "alert alert-secondary mt-3 text-center fw-bold";

    }
}
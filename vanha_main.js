// Draws a 16:9 ratio canvas to screen based on the size of a single tile
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
const tileSize = 64;
// tileSize = palikkakoko
canvas.width = tileSize * 16;
canvas.height = tileSize * 9

const collisionData = collisionsExampleLevel1.parse2D(); 

// Luo pelin tason palikoille collisionit 2D datasta
const collisionBlocks = collisionData.createObjectsFrom2D();

const level1Background = new Sprite({
    position: {
        x: 0,
        y: 0
    },
    imageSrc: './Assets/backgroundLevel1.png'
})

//Luodaan uusi pelaaja
const player = new Player({
    collisionBlocks,
    imageSrc: "./Assets/king/idle.png",
    frames: 11
})

const maxJumps = 2

const keys = {
    w: {
        pressed: false
    },
    a: {
        pressed: false
    },
    d: {
        pressed: false
    },
}
console.log("A: ennen kolikkoa");
const coin = new Kolikko();
console.log("B: kolikon jälkeen");

//animaatio looppi
//let bottom = y + 100;
function animate() {
    window.requestAnimationFrame(animate)
    //c.fillStyle = "white";
    //c.fillRect(0, 0, canvas.width, canvas.height);

    // Piirtää näytölle tason sekä palikoiden collisionit
    level1Background.draw();
    collisionBlocks.forEach(CollisionBlock => {
        CollisionBlock.draw();
    })

    // Pelaajan nopeus
    player.velocity.x = 0
    if (keys.d.pressed) player.velocity.x = 5
    else if (keys.a.pressed) player.velocity.x = -5

    // kutsuu metodeja, jotka löytyy pelaajaluokasta
    player.draw()
    player.update()
    coin.sprite.draw()
}

animate()
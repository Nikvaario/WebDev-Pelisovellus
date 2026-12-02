// Draws a 16:9 ratio canvas to screen based on the size of a single tile
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
const tileSize = 64;
// tileSize = palikkakoko
canvas.width = tileSize * 16;
canvas.height = tileSize * 9

const level1Background = new Sprite({
    position: {
        x: 0,
        y: 0
    },
    imageSrc: './Assets/backgroundLevel1.png'
})

//Luodaan uusi pelaaja
const player = new Player()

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

// kamera
const camera = {
    x: 0
}

// Taustan leveys pikseleinä
const levelWidth = 2048

function updateCamera() {

    // Pelaaja ruudun keskelle
    camera.x = player.position.x + player.width / 2 - canvas.width / 2

    // Jotta kamera pysyy kentässä
    camera.x = Math.max(0, Math.min(camera.x, levelWidth -canvas.width))
}

//animaatio looppi
//let bottom = y + 100;
function animate() {
    window.requestAnimationFrame(animate)
    //c.fillStyle = "white";
    //c.fillRect(0, 0, canvas.width, canvas.height);

    // Pelaajan nopeus
    player.velocity.x = 0
    if (keys.d.pressed) player.velocity.x = 5
    else if (keys.a.pressed) player.velocity.x = -5

    // kutsuu metodia, joka löytyy pelaajaluokasta
    player.update()

    // kutsuu kamera funktiota
    updateCamera()

    c.clearRect(0, 0, canvas.width, canvas.height)

    c.save()
    c.translate(-camera.x, 0)

    level1Background.draw()
    player.draw()

    c.restore()
}

animate()
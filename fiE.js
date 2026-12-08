// Draws a 16:9 ratio canvas to screen based on the size of a single tile
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
// ikkunakoko
const tileSize = 100;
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
    frames: 11,
    animations: {
        idleRight: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "./Assets/king/idle.png",
        },
        idleLeft: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "./Assets/king/idleLeft.png",
        },
        runRight: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "./Assets/king/runRight.png",
        },
        runLeft: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "./Assets/king/runLeft.png",
        },
    }
    })

// Luodaan ovi
const doors = [
    new Sprite({
        position: {
            x: 0,
            y: 0
        },
        imageSrc: "./Assets/doorOpen.png",
    })
]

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
    
    // Piirtää näytölle tason sekä palikoiden collisionit
    level1Background.draw();
    collisionBlocks.forEach(CollisionBlock => {
        CollisionBlock.draw();
    })

    doors.forEach((door) => {
        door.draw()
    })

    // Pelaajan nopeus
    player.velocity.x = 0
    if (keys.d.pressed) {
        player.switchSprite('runRight')
        player.velocity.x = 5
        player.lastDirection = 'right'
    } else if (keys.a.pressed) {
        player.switchSprite('runLeft')
        player.velocity.x = -5
        player.lastDirection = 'left'
    } else {
        if (player.lastDirection === 'left') player.switchSprite('idleLeft')
    else player.switchSprite('idleRight')
    }

    // kutsuu metodia, joka löytyy pelaajaluokasta
    player.update()

    // kutsuu kamera funktiota, siirretään pelaajaa kameran mukana
    updateCamera()

    c.clearRect(0, 0, canvas.width, canvas.height)

    c.save()
    c.translate(-camera.x, 0)

    level1Background.draw()
    player.draw()

    c.restore()
}

animate()
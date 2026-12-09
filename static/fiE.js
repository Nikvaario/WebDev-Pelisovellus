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
    imageSrc: '../Assets/backgrounds/backgroundLevel1.png'
})
//Luodaan uusi pelaaja
const player = new Player({
    collisionBlocks,
    imageSrc: "../Assets/king/idle.png",
    frames: 11,
    animations: {
        idleRight: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "../Assets/king/idle.png",
        },
        idleLeft: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "../Assets/king/idleLeft.png",
        },
        runRight: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "../Assets/king/runRight.png",
        },
        runLeft: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "../Assets/king/runLeft.png",
        },
        enterDoor: {
            frames: 8,
            frameBuffer: 10,
            loop: false,
            imageSrc: "../Assets/king/enterDoor.png",
        }
    }
    })

// Luodaan ovi
const doors = [
    new Sprite({
        position: {
            x: 767,
            y: 270,
        },
        imageSrc: "../Assets/doorOpen.png",
        frames: 5,
        frameBuffer: 5,
        loop: false,
        autoplay: false,
    })]

// Luodaan arkku 
const chest = new Chest({ x: 600, y: 324 })

// Luodaan kolikko
const coin = new Kolikko();
player.coin = coin;
let coinCount = 0;
coin.collectCoin();

//Luo laskurin viereen kolikko kuvan
const coinIcon = new Image();
coinIcon.src = '../kolikko/kolikko-edestä.png';

// Paina e
window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'e' && !event.repeat) {
        if (chest.near(player)) chest.open();
    }
});

const health = [
    new Hearts({
        x: 20,
        y: 20,
        width: 32,
        height: 32,
        imageSrc: '../Assets/hearts.png',
        spriteCropbox: {
            x: 0,
            y: 0,
            width: 21,
            height: 18,
            frames: 6,
        },
    }),
    new Hearts({
        x: 55,
        y: 20,
        width: 32,
        height: 32,
        imageSrc: '../Assets/hearts.png',
        spriteCropbox: {
            x: 0,
            y: 0,
            width: 21,
            height: 18,
            frames: 6,
        },
    }),
    new Hearts({
        x: 90,
        y: 20,
        width: 32,
        height: 32,
        imageSrc: '../Assets/hearts.png',
        spriteCropbox: {
            x: 0,
            y: 0,
            width: 21,
            height: 18,
            frames: 6,
        },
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
    if (player.preventInput)
        return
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

    // Piirtää näytölle tason sekä palikoiden collisionit
    level1Background.draw();
    collisionBlocks.forEach(CollisionBlock => {
        CollisionBlock.draw();
    })
    doors.forEach((door) => {
        door.draw()
    })
    chest.draw(c)
    player.draw()
    c.restore()

// canvaksella näkyvä kolikko laskuri
if (coinIcon.complete && coinIcon.naturalWidth > 0) {
    c.drawImage(coinIcon, canvas.width - 785, 20, 25, 25);
}
c.fillStyle = 'white';
c.font = '24px Arial';
c.textAlign = 'left';
c.fillText(coinCount, canvas.width - 750, 42);

    coin.sprite.draw()
    coin.update()
    
    health.forEach((heart, i) => {
        heart.depleted = i >= state.lives
        heart.draw(c)
    })

    if (!chest.opened && chest.near(player)) {
        c.fillStyle = 'white'
        c.strokeStyle = 'black'
        c.lineWidth = 4
        c.font = '20px sans-serif'
        c.textAlign = 'center'

        const textX = chest.x + chest.width / 2 - camera.x
        const textY = chest.y - 15

        c.strokeText('Paina E', textX, textY)
        c.fillText('Paina E', textX, textY)
    }
}

animate()
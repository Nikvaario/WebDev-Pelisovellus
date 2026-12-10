// Draws a 16:9 ratio canvas to screen based on the size of a single tile
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
// ikkunakoko
const tileSize = 100;
// tileSize = palikkakoko
canvas.width = tileSize * 16;
canvas.height = tileSize * 9;

// Pelaajan nimen asetus
let url_string = document.location.href;
let url = new URL(url_string);
let playerName = url.searchParams.get("name");

// Yksittäisen maailman muuttujat
let collisionData
let collisionBlocks
let background
let doors
let chest
let coin
let coinCoordinates
let coins

//Luodaan uusi pelaaja
const player = new Player({
    imageSrc: "static/Assets/king/idle.png",
    frames: 11,
    animations: {
        idleRight: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "static/Assets/king/idle.png",
        },
        idleLeft: {
            frames: 11,
            frameBuffer: 10,
            loop: true,
            imageSrc: "static/Assets/king/idleLeft.png",
        },
        runRight: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "static/Assets/king/runRight.png",
        },
        runLeft: {
            frames: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: "static/Assets/king/runLeft.png",
        },
        enterDoor: {
            frames: 8,
            frameBuffer: 10,
            loop: false,
            imageSrc: "static/Assets/king/enterDoor.png",
            onComplete: () => {
                console.log("Suoritettu");
                overlay.opacity = 1;
                level++;
                sendData(playerName, level, lives)
                levels[level].init();
                player.switchSprite('idleRight');
                overlay.opacity = 0;
                player.preventInput = false;
                console.log('Pelaajan reppu:', player.coins);
                console.log('Kolikoita yhteensä:', player.coins.length);
            },
        },
    }
})

let level = url.searchParams.get("level");
let levels = {
    1: {
        init: () => {
            // Luo pelin tason palikoille collisionit 2D datasta
            collisionData = collisionsExampleLevel1.parse2D(); 
            collisionBlocks = collisionData.createObjectsFrom2D();

            // Luodaan tausta
            background = new Sprite({
                position: {
                    x: 0,
                    y: 0
                },
                imageSrc: 'static/Assets/backgrounds/backgroundLevel1.png'
            })

            // Luodaan ovi
            doors = [
                new Sprite({
                position: {
                    x: 767,
                    y: 270,
                },
                imageSrc: "static/Assets/doorOpen.png",
                frames: 5,
                frameBuffer: 5,
                loop: false,
                autoplay: false,
            })]

            // Luodaan arkku 
            chest = new Chest({ x: 600, y: 324 })

            // Luodaan kolikot
            coinCoordinates = level1Coins;
            coins = coinCoordinates.createObjectsFrom2D();

            // Alustetaan pelaaja
            player.collisionBlocks = collisionBlocks;
            player.coinHitboxes = coins;
            player.position.x = 96
            player.position.y = 140

            if (player.currentAnimation){
                player.currentAnimation.isActive = false;
            }
        }
    },    
    2: {
        init: () => {
            // Luo pelin tason palikoille collisionit 2D datasta
            collisionData = collisionsExampleLevel2.parse2D(); 
            collisionBlocks = collisionData.createObjectsFrom2D();

            // Alustetaan pelaaja
            player.collisionBlocks = collisionBlocks;
            player.position.x = 96
            player.position.y = 140

            if (player.currentAnimation){
                player.currentAnimation.isActive = false;
            }

            // Luodaan tausta
            background = new Sprite({
                position: {
                    x: 0,
                    y: 0
                },
                imageSrc: 'static/Assets/backgrounds/backgroundLevel2.png'
            })

            // Luodaan ovi
            doors = [
                new Sprite({
                position: {
                    x: 772,
                    y: 336,
                },
                imageSrc: "static/Assets/doorOpen.png",
                frames: 5,
                frameBuffer: 5,
                loop: false,
                autoplay: false,
            })]

            // Luodaan arkku
            chest = new Chest({ x: 600, y: 324 })

            // Luodaan kolikot
            coinCoordinates = level2Coins;
            coins = coinCoordinates.createObjectsFrom2D();
        }
    },
    3: {
        init: () => {
            // Luo pelin tason palikoille collisionit 2D datasta
            collisionData = Level3Collisions;
            collisionBlocks = collisionData.createObjectsFrom2D();
            console.log(collisionBlocks);

            // Luodaan tausta
            background = new Sprite({
                position: {
                    x: 0,
                    y: 0
                },
                imageSrc: '../Assets/backgrounds/testitasokuva.png',
            })

            // Luodaan ovi
            doors = [
                new Sprite({
                position: {
                    x: 772,
                    y: 336,
                },
                imageSrc: "../Assets/doorOpen.png",
                frames: 5,
                frameBuffer: 5,
                loop: false,
                autoplay: false,
            })]

            // Luodaan arkku
            chest = new Chest({ x: 600, y: 324 })

            // Luodaan kolikot
            coinCoordinates = level3Coins;
            coins = coinCoordinates.createObjectsFrom2D();

            // Alustetaan pelaaja
            player.collisionBlocks = collisionBlocks;
            player.coinHitboxes = coins;
            player.position.x = 96
            player.position.y = 140

            if (player.currentAnimation){
                player.currentAnimation.isActive = false;
            }
        }
    },
    3: {
        init: () => {
            changeToEnd(player.coins.length)
        }
    },
    4: {
    }
}

// // Luodaan kolikko
// const coin = new Kolikko();
// player.coin = coin;
// let coinCount = 0;
// coin.collectCoin();

//Luo laskurin viereen kolikko kuvan
const coinIcon = new Image();
coinIcon.src = 'static/Assets/kolikko/kolikko-edestä.png';

// Paina e
window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'e' && !event.repeat) {
        if (chest.near(player)) {
            chest.open();
        }
    }
});

const health = [
    new Hearts({
        x: 20,
        y: 20,
        width: 32,
        height: 32,
        imageSrc: 'static/Assets/hearts.png',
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
        imageSrc: 'static/Assets/hearts.png',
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
        imageSrc: 'static/Assets/hearts.png',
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

const overlay = {
    opacity: 0,
}

//animaatio looppi
//let bottom = y + 100;
function animate() {
    window.requestAnimationFrame(animate)
    //c.fillStyle = "white";
    //c.fillRect(0, 0, canvas.width, canvas.height);

    // Pelaajan nopeus
    player.handleInput(keys);

    // kutsuu metodia, joka löytyy pelaajaluokasta
    player.update()

    // kutsuu kamera funktiota, siirretään pelaajaa kameran mukana
    updateCamera()

    c.clearRect(0, 0, canvas.width, canvas.height)

    c.save()
    c.translate(-camera.x, 0)

    // Piirtää näytölle tason sekä palikoiden collisionit
    background.draw();

    collisionBlocks.forEach(CollisionBlock => {
        CollisionBlock.draw();
    })

    coins.forEach(kolikko => {
        kolikko.sprite.draw();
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
c.fillText(player.coins.length, canvas.width - 750, 42);

    //coin.sprite.draw()
    //coin.update()
    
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

    c.save();
    c.globalAlpha = overlay.opacity;
    c.fillStyle = 'black';
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.restore();
}

levels[level].init();
animate()
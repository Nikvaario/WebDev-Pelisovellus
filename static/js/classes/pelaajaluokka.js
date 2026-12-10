// Luodaan pelaaja luokka, jossa annetaan ominaisuudet pelaajalle
class Player extends Sprite {
    constructor({collisionBlocks = [], imageSrc, frames = 1, animations, loop, coinHitboxes = []}) {
        super({imageSrc, frames, animations, loop});
        this.position = {
            x: 200,
            y: 200
        }

        this.velocity = {
            x: 0,
            y: 0,
        }

        this.sides = {
            bottom: this.position.y
        }

        // Max hypyt ja hyppylaskuri, cravity määrittää hyppyä
        this.cravity = 0.45

        this.collisionBlocks = collisionBlocks;

        this.jumpCount = 0
        this.maxJumps = 2
        this.lastDirection = 'right'

        this.coinHitboxes = coinHitboxes;

        this.url_string = document.location.href;
        this.url = new URL(url_string);
        this.coins = url.searchParams.get("coins");
        
    }

    // Päivittää pelaajan sijaintia
    update() {

        // Pitää pelaajan määritellyn alueen sisällä
        if (!this.height) return

        this.position.x += this.velocity.x

        this.updateHitbox();

        this.checkForHorizontalCollisions();
        this.applyGravity();

        this.updateHitbox();

        this.checkForCoinCollisions();

        //tää näyttää sen hitboxin, voi poistaa ku on valmis.
        c.fillStyle = 'rgba(0,0,255,0.5)'
        c.fillRect(
            this.hitbox.position.x,
            this.hitbox.position.y,
            this.hitbox.width,
            this.hitbox.height
        )
        this.checkForVerticalCollisions();

        // Fixi: Päivittää pelaajan alareunaa
        this.sides.bottom = this.position.y + this.height

                    // pohjan päällä/yläpuolella
        if (this.sides.bottom + this.velocity.y < canvas.height) {
            // velocity hyppyihin
            if (this.velocity.y > 15) this.velocity.y = 15
        } else {
        this.velocity.y = 0
        this.position.y = canvas.height - this.height
        this.jumpCount = 0
        }
    }

    handleInput(keys){// Pelaajan nopeus ja animaatio// ATM ei kutsuta missää
        if (this.preventInput)
            return;
        this.velocity.x = 0
        if (keys.d.pressed) {
            this.switchSprite('runRight')
            this.velocity.x = 5
            this.lastDirection = 'right'
        } else if (keys.a.pressed) {
            this.switchSprite('runLeft')
            this.velocity.x = -5
            this.lastDirection = 'left'
        } else {
            if (this.lastDirection === 'left') this.switchSprite('idleLeft')
        else this.switchSprite('idleRight')
        }
    }

    checkCollisions(collisionBlock) {
        let collision = false;
        if (this.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.position.x + this.width >= collisionBlock.position.x &&
                this.position.y <= collisionBlock.position.y + collisionBlock.height &&
                this.position.y + this.height >= collisionBlock.position.y
            ) {
                collision = true;
            }
        return collision;


    };   

    updateHitbox() {
        this.hitbox = {
            position: {
                x: this.position.x + 56, // vaihda nää luvut kun näet pelaajan kunnolla.
                y: this.position.y + 34,
            },
            width: 50,
            height: 53,
        }  
    }

    // Tarkasta vaakasuorat collisionit
    checkForHorizontalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            if (
                this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x &&
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height
            ) {
                if (this.velocity.x < -0) {
                    const offset = this.hitbox.position.x - this.position.x;
                    this.position.x = collisionBlock.position.x + collisionBlock.width - offset + 0.01;
                    break;
                } else if (this.velocity.x > 0) {
                    const offset =
                    this.hitbox.position.x - this.position.x + this.hitbox.width;
                    this.position.x = collisionBlock.position.x - offset - 0.01;
                    break;
                }
            }
        }
    }

    switchSprite(nimi) {
        if (this.image === this.animations[nimi].image) return
        this.currentFrame = 0
        this.image = this.animations[nimi].image
        this.frames = this.animations[nimi].frames
        this.frameBuffer = this.animations[nimi].frameBuffer
        this.loop = this.animations[nimi].loop
        this.currentAnimation = this.animations[nimi];
    }
    

    // Lisää pelaajalle painovoimaa
    applyGravity() {
        this.velocity.y += this.cravity
        this.position.y += this.velocity.y
    }

    // Tarkasta pystysuorat collisionit
    checkForVerticalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            if (
                this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x &&
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height
            ) {
                if (this.velocity.y < 0) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y;
                    this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
                    break;
                } else if (this.velocity.y > 0) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
                    this.velocity.y = 0;
                    this.jumpCount = 0;
                    this.position.y = collisionBlock.position.y - offset - 0.01;
                    break;
                }
            }
        }
    }

    checkForCoinCollisions() {
        for (let i = 0; i < this.coinHitboxes.length; i++){
            const coin = this.coinHitboxes[i];
                if (
                    this.hitbox.position.x < coin.hitbox.position.x + coin.hitbox.width &&
                    this.hitbox.position.x + this.hitbox.width > coin.hitbox.position.x &&
                    this.hitbox.position.y < coin.hitbox.position.y + coin.hitbox.height &&
                    this.hitbox.position.y + this.hitbox.height > coin.hitbox.position.y
                ) {
                    coin.collectCoin();
            }   
        }
    }

        checkForSpikesCollisions() {
        for (let i = 0; i < this.spikesHitboxes.length; i++){
            const coin = this.spikesHitboxes[i];
                if (
                    this.hitbox.position.x < spikes.hitbox.position.x + spikes.hitbox.width &&
                    this.hitbox.position.x + this.hitbox.width > spikes.hitbox.position.x &&
                    this.hitbox.position.y < spikes.hitbox.position.y + spikes.hitbox.height &&
                    this.hitbox.position.y + this.hitbox.height > spikes.hitbox.position.y
                ) {
                    spikes.collectSpikes();
            }   
        }
    }
}

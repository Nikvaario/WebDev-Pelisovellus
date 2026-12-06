// Luodaan pelaaja luokka, jossa annetaan ominaisuudet pelaajalle
class Player extends Sprite {
    constructor({collisionBlocks = [], imageSrc, frames = 1}) {
        super({imageSrc, frames});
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
        this.cravity = 0.5

        this.collisionBlocks = collisionBlocks;

        this.jumpCount = 0
        this.maxJumps = 200

    }

    // Päivittää pelaajan sijaintia
    update() {
        this.position.x += this.velocity.x

        this.updateHitbox();

        this.checkForHorizontalCollisions();
        this.applyGravity();

        this.updateHitbox();

        // tää näyttää sen hitboxin, voi poistaa ku on valmis.
        //c.fillStyle = 'rgba(0,0,255,0.5)'
        //c.fillRect(
            //this.hitbox.position.x,
            //this.hitbox.position.y,
            //this.hitbox.width,
            //this.hitbox.height
        //)
        this.checkForVerticalCollisions();

                    // pohjan päällä/yläpuolella
        if (this.sides.bottom + this.velocity.y < canvas.height) {
            // velocity hyppyihin
            if (this.velocity.y > 15) this.velocity.y = 15
        } else {
        this.velocity.y = 0
        this.jumpCount = 0
        }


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
                    this.position.y = collisionBlock.position.y - offset - 0.01;
                    break;
                }
            }
        }
    }
}

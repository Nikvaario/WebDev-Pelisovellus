// Luodaan pelaaja luokka, jossa annetaan ominaisuudet pelaajalle
class Player {
    constructor({
        collisionBlocks = []
    }) {
        this.position = {
            x: 200,
            y: 200
        }

        this.velocity = {
            x: 0,
            y: 0,
        }

        this.width = 25;
        this.height = 25;
        this.sides = {
            bottom: this.position.y + this.height
        }
        // Max hypyt ja hyppylaskuri, cravity määrittää hyppyä
        this.cravity = 0.5

        this.collisionBlocks = collisionBlocks;

        this.jumpCount = 0
        this.maxJumps = 4
    }
    // metodi jolla luodaan pelaajan ulkonäkö
    draw() {
        c.fillStyle = 'red';
        c.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
// Päivittää pelaajan sijaintia
    update() {
        this.position.x += this.velocity.x

        this.checkForHorizontalCollisions();
        this.applyGravity();

        this.updateHitbox();
        // tää näyttää sen hitboxin, voi poistaa ku on valmis.
        c.fillRect(
            this.hitbox.position.x,
            this.hitbox.position.y,
            this.hitbox.width,
            this.hitbox.height
        )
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

    checkCollisions(collisionBlock) {
        let collision = false;
        if (this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.width >= collisionBlock.position.x &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height &&
                this.hitbox.position.y + this.height >= collisionBlock.position.y
            ) {
                collision = true;
            }
        return collision;
    }

    // Tarkasta vaakasuorat collisionit
    checkForHorizontalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            if (this.checkCollisions(collisionBlock)) {
                if (this.velocity.x < 0) {
                    this.position.x = collisionBlock.position.x + collisionBlock.width + 0.01;
                    break;
                } else if (this.velocity.x > 0) {
                    this.position.x = collisionBlock.position.x - this.width - 0.01;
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

            if (this.checkCollisions(collisionBlock)) {
                if (this.velocity.y < 0) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y;
                    this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
                    break;
                } else if (this.velocity.y > 0) {
                    const offset =
                        this.hitbox.position.y - this.position.y + this.hitbox.height;
                    this.position.y = collisionBlock.position.y - offset - 0.01;
                    break;
                }
            }
        }
    }

    updateHitbox() {
        this.hitbox = {
            position: {
                x: this.position.x + 50, // vaihda nää luvut kun näet pelaajan kunnolla.
                y: this.position.y + 30,
            },
            width: 50,
            height: 50,
        }  
    } 
}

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
            bottom: this.position.y + this.height
        }
        // Max hypyt ja hyppylaskuri, cravity määrittää hyppyä
        this.cravity = 0.5

        this.collisionBlocks = collisionBlocks;

        this.jumpCount = 0
        this.maxJumps = 4
    }
    // metodi jolla luodaan pelaajan ulkonäkö
    /*draw() {
        c.fillStyle = 'red';
        c.fillRect(this.position.x, this.position.y, this.width, this.height);
    }*/
// Päivittää pelaajan sijaintia
    update() {
        this.position.x += this.velocity.x

        this.checkForHorizontalCollisions();
        this.applyGravity();
        this.checkForVerticalCollisions();

        c.fillStyle = 'rgba(0, 0, 255, 0.5)';
        c.fillRect(this.position.x, this.position.y, this.width, this.height);

        // pohjan päällä/yläpuolella
        if (this.sides.bottom + this.velocity.y < canvas.height) {
            // velocity hyppyihin
            if (this.velocity.y > 15) this.velocity.y = 15
        } else {
        this.velocity.y = 0
        this.jumpCount = 0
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
                    this.position.y = collisionBlock.position.y + collisionBlock.height + 0.01;
                    break;
                } else if (this.velocity.y > 0) {
                    this.position.y = collisionBlock.position.y - this.height - 0.01;
                    break;
                }
            }
        }
    }
}
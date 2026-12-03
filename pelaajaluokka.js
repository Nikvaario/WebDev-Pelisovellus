// Luodaan pelaaja luokka, jossa annetaan ominaisuudet pelaajalle
class Player {
    constructor({
        collisionBlocks = []
    }) {
        this.position = {
            x: 100,
            y: 100
        }

        this.velocity = {
            x: 0,
            y: 0,
        }

        this.width = 100;
        this.height = 100;
        this.sides = {
            bottom: this.position.y + this.height
        }
        // Max hypyt ja hyppylaskuri, cravity määrittää hyppyä
        this.cravity = 0.5

        this.collisionBlocks = collisionBlocks;

        this.jumpCount = 0
        this.maxJumps = 2
    }
    // metodi jolla luodaan pelaajan ulkonäkö
    draw() {
        c.fillStyle = 'red';
        c.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
// Päivittää pelaajan sijaintia
    update() {
        this.position.x += this.velocity.x

        // Tarkasta vaakasuorat collisionit
        for (let i = 0; i < this.collisionBlocks.length; i++){
            const collisionBlock = this.collisionBlocks[i];

            if (this.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.position.x + this.width >= collisionBlock.position.x &&
                this.position.y <= collisionBlock.position.y + collisionBlock.height &&
                this.position.y + this.height >= collisionBlock.position.y
            ) {
                if (this.velocity.x < -1) {
                    this.position.x = collisionBlock.position.x + collisionBlock.width + 0.01;
                    break;
                } else if (this.velocity.x > 1) {
                    this.position.x = collisionBlock.position.x - this.width - 0.01;
                    break;
                }
            }
        }

        this.position.y += this.velocity.y
        this.sides.bottom = this.position.y + this.height

        // pohjan päällä/yläpuolella
        if (this.sides.bottom + this.velocity.y < canvas.height) {
            this.velocity.y += this.cravity
            // velocity hyppyihin
            if (this.velocity.y > 15) this.velocity.y = 15
        } else {
        this.velocity.y = 0
        this.jumpCount = 0
        }
    }
}
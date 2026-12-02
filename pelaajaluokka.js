// Luodaan pelaaja luokka, jossa annetaan ominaisuudet pelaajalle
class Player {
    constructor() {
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
        this.position.y += this.velocity.y
        this.sides.bottom = this.position.y + this.height

        // Kentän reunat
        
        if (this.position.x < 0) this.position.x = 0
        if (this.position.x + this.width > levelWidth) this.position.x = levelWidth - this.width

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
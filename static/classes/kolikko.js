class Kolikko {
    constructor() {
        this.position = {
            x: 450,
            y: 350
        }
        let coins = []
        this.sprite = new Sprite({
            position: this.position,
            imageSrc: [
                '../kolikko/kolikko-edestä.png',
                '../kolikko/kolikko-vähänsivulta2.png',
                '../kolikko/kolikko-sivulta.png',
                //'../kolikko/kolikko-takaa.png',
                '../kolikko/kolikko-sivulta2.png',
                '../kolikko/kolikko-vähänsivulta.png',
            ],

            //width: 10,
            //height: 10,
            frameBuffer: 6,


            
        })
        let coinCount = 0;
        //this.width = 10;
        //this.height = 10;

        this.updateHitbox();
    }

    update() {

        //this.updateHitbox();
        //this.checkForCoinCollisions();
        this.sprite.draw()
        c.fillStyle = 'rgba(0,0,255,0.5)'
        c.fillRect(
            this.hitbox.position.x,
            this.hitbox.position.y,
            this.hitbox.width,
            this.hitbox.height
        );
    }
    updateHitbox() {
        this.hitbox = {
            position: {
                x: this.position.x + 0, // vaihda nää luvut kun näet pelaajan kunnolla.
                y: this.position.y + 0,
            },
            width: 22,
            height: 22,
        }
    }
}
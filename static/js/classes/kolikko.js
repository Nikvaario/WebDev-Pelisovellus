class Kolikko {
    constructor() {
        this.position = {
            x: 450,
            y: 350
        }
        this.visible = true;
        this.collected = false;
        //let coins = []
        this.sprite = new Sprite({
            position: this.position,
            imageSrc: [
                'static/Assets/kolikko/kolikko-edestä.png',
                'static/Assets/kolikko/kolikko-vähänsivulta2.png',
                'static/Assets/kolikko/kolikko-sivulta.png',
                //'../kolikko/kolikko-takaa.png',
                'static/Assets/kolikko/kolikko-sivulta2.png',
                'static/Assets/kolikko/kolikko-vähänsivulta.png',
            ],

            //width: 10,
            //height: 10,
            frameBuffer: 20,

            animations: {
                collect: {
                    imageSrc: 'static/Assets/kolikko/item-feedback.png',
                    frames: 4,
                    frameBuffer: 5,
                    loop: false
                }
            }


            
        })
        //this.width = 10;
        //this.height = 10;

        this.updateHitbox();
    }

    update() {

        //this.updateHitbox();
        //this.checkForCoinCollisions();
        if (this.collected && this.sprite.animationFinished) {
        this.visible = false;
        }
        if (!this.visible) return;
        // this.sprite.draw()
        // c.fillStyle = 'rgba(0,0,255,0.5)'
        // c.fillRect(
        //     this.hitbox.position.x,
        //     this.hitbox.position.y,
        //     this.hitbox.width,
        //     this.hitbox.height
        // );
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

    collectCoin() {
        if (this.collected || !this.sprite.loaded) return;
        this.collected = true;
        player.coins.push('kolikko');
        console.log(player.coins);
        console.log('Kolikoita repussa:', player.coins.length);

        this.sprite.collecting = true;
        this.sprite.switchSprite('collect');
    }
}
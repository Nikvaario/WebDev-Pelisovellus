class Ansa {
    constructor({ position }) {
        this.position = position
        this.width = 40;
        this.height = 40;
    
        this.sprite = new Sprite({
            position: this.position,
            imageSrc: [
                'static/Assets/Spikes.png',
            ],

            width: 10,
            height: 10,
            frameBuffer: 20,

        })
        
        this.updateHitbox();
    }

    update() {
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
                x: this.position.x + 0,
                y: this.position.y + 0,
            },
            width: 22,
            height: 22,
        }
    }
}
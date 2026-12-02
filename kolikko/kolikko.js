import { Sprite } from './sprite.js';

export class Kolikko {
    constructor() {
        this.position = {
            x: 600,
            y: 100
        }

        this.sprite = new Sprite({
            position: this.position,
            imageSrc: './kolikko/kolikko-edestä.png'
        })

        this.width = 100;
        this.height = 100;
    }

    draw() {
        if (!this.sprite.loaded) return

        c.drawImage(
            this.sprite.image,
            this.position.x,
            this.position.y,
            this.width,
            this.height
        )
    }
}
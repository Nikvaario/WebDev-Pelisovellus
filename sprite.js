// TODO: Tämä tiedosto menee Luokat kansioon, kun sellainen luodaan

class Sprite {
    constructor({position, imageSrc, frames = 1}) {
        this.position = position; // Kuvan ankkurisijainti
        this.image = new Image(); 
        this.image.onload = () => {
            this.loaded = true;
            this.width = this.image.width / frames;
            this.height = this.image.height;
        }  
        this.image.src = imageSrc; // Kuvatiedosto
        this.loaded = false;

        this.frames = frames;
        this.frameBuffer = 2;
    }

    // Piirtää kuvan näytölle, mikäli kuvaan viitattu tiedosto on ladattu
    draw() {
        if (!this.loaded) return
        const cropBox = {
            position: {
                x: 0,
                y: 0,
            },
            width: this.width,
            height: this.height,
        }
        c.drawImage(
            this.image, 
            cropBox.position.x,
            cropBox.position.y,
            cropBox.width,
            cropBox.height,
            this.position.x, 
            this.position.y,
            this.width,
            this.height)

    }
}
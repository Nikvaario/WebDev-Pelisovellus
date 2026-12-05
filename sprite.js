// TODO: Tämä tiedosto menee Luokat kansioon, kun sellainen luodaan

class Sprite {
    constructor({position, imageSrc, frames = 1, animations}) {
        this.position = position; // Kuvan ankkurisijainti
        this.image = new Image(); 
        this.image.onload = () => {
            this.loaded = true;
            this.width = this.image.width / frames;
            this.height = this.image.height;
        }  
        this.image.src = imageSrc; // Kuvatiedosto
        this.loaded = false;

        // Animaation muuttujat
        this.frames = frames; // Kuinka monta kuvaa animaatiossa on
        this.currentFrame = 0;
        this.elapsedFrames = 0;
        this.frameBuffer = 4; // Kuinka paljon aikaa kuvien vaihtumiseen käytetään
        this.animations = animations

        if (this.animations) {
            for (let key in this.animations) {
                const image = new Image()
                image.src = this.animations[key].imageSrc
                this.animations[key].image = image
            }
        }
    }

    // Piirtää kuvan näytölle, mikäli kuvaan viitattu tiedosto on ladattu
    draw() {
        if (!this.loaded) return
        const cropBox = {
            position: {
                x: this.width * this.currentFrame,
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

        if (this.frames != 1) {
            this.updateFrames();
        }
    }

    // Suorittaa spriten animaatiota
    updateFrames() {
        this.elapsedFrames++;
        if (this.elapsedFrames % this.frameBuffer === 0) {
            if (this.currentFrame < this.frames - 1) this.currentFrame++;
            else this.currentFrame = 0;
        }
    }
}
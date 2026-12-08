// TODO: Tämä tiedosto menee Luokat kansioon, kun sellainen luodaan

class Hearts {
    constructor({
        x,
        y,
        width,
        height,
        imageSrc,
        spriteCropbox = {
            x: 0,
            y: 0,
            width: 21,
            height: 18,
            frames: 6,
        }
    }) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.loaded = false
        this.image = new Image(); 
        this.image.onload = () => {
            this.loaded = true
        }  
        this.image.src = imageSrc; // Kuvatiedosto
        this.currentFrame = 0
        this.spriteCropbox = spriteCropbox
        this.frames = spriteCropbox.frames
        this.depleted = false
    }

    // Piirtää kuvan näytölle
    draw(c) {
        if (!this.loaded) return

        this.currentFrame = this.depleted ? 1 : 0 
        const crop = this.spriteCropbox

        c.drawImage(
            this.image,
            crop.x + crop.width * this.currentFrame,
            crop.y,
            crop.width,
            crop.height,
            this.x,
            this.y,
            this.width,
            this.height
        ) 
    }
}
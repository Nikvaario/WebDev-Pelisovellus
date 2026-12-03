class Kolikko {
    constructor() {
        this.position = {
            x: 600,
            y: 100
        }

        this.sprite = new Sprite({
            position: this.position,
            imageSrc: './kolikko-edestä.png'

            
        })

        this.width = 100;
        this.height = 100;
    }
}
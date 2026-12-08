class Kolikko {
    constructor() {
        this.position = {
            x: 450,
            y: 230
        }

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
            frameBuffer: 6,


            
        })

        this.width = 10;
        this.height = 10;
    }
}
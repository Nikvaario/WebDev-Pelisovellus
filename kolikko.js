class Kolikko {
    constructor() {
        this.position = {
            x: 600,
            y: 100
        }

        this.sprite = new Sprite({
            position: this.position,
            imageSource: [
                './kolikko/kolikko-edestä.png',
                './kolikko/kolikko-vähänsivulta2.png',
                './kolikko/kolikko-sivulta.png',
                './kolikko/kolikko-takaa.png',
                './kolikko/kolikko-sivulta2.png',
                './kolikko/kolikko-vähänsivulta.png',
            ]


            
        })

        this.width = 100;
        this.height = 100;
    }
}
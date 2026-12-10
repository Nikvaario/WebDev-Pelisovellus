class Sprite {
    constructor({
        position, 
        imageSrc, 
        frames = 1, 
        animations, 
        frameBuffer = 4, 
        loop = true, 
        autoplay = true, 
        hitbox = {x: 0, y: 0, width: 0, height: 0,},
        }
    ) 
    {
        this.position = position; // Kuvan ankkurisijainti
        this.image = new Image(); 
        this.image.onload = () => {
            this.loaded = true;
            this.width = this.image.width / frames;
            this.height = this.image.height;
        } 
        
        // jos yksittäisiä kuvatiedostoja, tässä luodaan taulukko mihin ne lisätään ja niiden koko.
        this.images = [];
        this.width = 20;
        this.height = 20;
        this.loadedImages = 0;

        // Tarkistaa onko kuvatiedosto taulukko ja käy läpi taulukon kuvat.
        if (Array.isArray(imageSrc)) {
            this.loaded = false;
            for (let i = 0; i < imageSrc.length; i++) {
                const image = new Image();

                this.images.push(image);

                image.onload = () => {
                    this.loadedImages++;

                    if (this.loadedImages === imageSrc.length) {
                        this.loaded = true;
                    }
                };
                image.src = imageSrc[i];
            }
        } else {
        this.image.src = imageSrc; // Kuvatiedosto
        this.loaded = false;
        }

        // Animaation muuttujat
        this.frames = Array.isArray(imageSrc) ? imageSrc.length : frames; // Kuinka monta kuvaa animaatiossa on
        this.currentFrame = 0;
        this.elapsedFrames = 0;
        this.frameBuffer = frameBuffer; // Kuinka paljon aikaa kuvien vaihtumiseen käytetään
        this.animations = animations
        this.loop = loop
        this.autoplay = autoplay
        this.hitbox = hitbox
        this.animationFinished = false;
        this.currentAnimation = undefined

        if (this.animations) {
            for (let key in this.animations) {
                const image = new Image();

                image.onload = () => {
                this.animations[key].loaded = true;
            };

            image.src = this.animations[key].imageSrc;
            this.animations[key].image = image;
            }
        }
    }

    // Piirtää kuvan näytölle, mikäli kuvaan viitattu tiedosto on ladattu
    draw() {
        if (!this.loaded || (this.collecting && this.animationFinished)) return;
        const cropBox = {
            position: {
                x: this.images.length > 0 ? 0 : this.width * this.currentFrame,
                y: 0,
            },
            width: this.width,
            height: this.height,
        }

        let currentImage = this.image;

        if (this.images.length > 0) {
            currentImage = this.images[this.currentFrame];
        }
        c.drawImage(
            currentImage, 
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
        // vaihtaa animaatiota
        switchSprite(nimi) {
        if (this.image === this.animations[nimi].image) 
            return;
        this.image = this.animations[nimi].image;
        this.frames = this.animations[nimi].frames;
        this.frameBuffer = this.animations[nimi].frameBuffer;
        this.loop = this.animations[nimi].loop;
        this.autoplay = true;
        this.animationFinished = false;
        this.images = [];
        this.currentFrame = 0;
        this.elapsedFrames = 0;
        this.width = this.image.width / this.frames;
        this.height = this.image.height;
    }

    play() {
        this.autoplay = true // kuvan vaihto totetutetaan
    }

    // Suorittaa spriten animaatiota
    updateFrames() {
        if (!this.autoplay)
            return
        this.elapsedFrames++;

        if (this.elapsedFrames % this.frameBuffer === 0) {
            if (this.currentFrame < this.frames - 1) {
                this.currentFrame++;
            } else if(this.loop) {
                this.currentFrame = 0;
        } else if (this.collecting) {
            this.animationFinished = true;
            this.autoplay = false;
            }
        }

        if (this.currentAnimation?.onComplete) {
            if (this.currentFrame === this.frames - 1 && !this.currentAnimation.isActive) {
                console.log("hello");
                this.currentAnimation.onComplete();
                this.currentAnimation.isActive = true;
            }
        }
    }
}
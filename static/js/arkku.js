function loadImage(src) {
    const img = new Image();
    img.src = src;
    return img;
}

function isReady(img) {
    return img.complete && img.naturalWidth > 0;
}

// Elämien määrä
const url_string1 = document.location.href;
const url1 = new URL(url_string1);
const lives = url1.searchParams.get("health");
const maxLives = 3;
const state = {
    lives: lives,
    coins: 0
};

const chestMessage = { image: null, timer: 0 };

// Palkinnot arkusta
const rewards = [
    {
        // +1 elämä
        weight: 47.5,
        image: loadImage('static/Assets/chests/chestOpenHeart.png'),
        apply: () => { state.lives = Math.min(state.lives + 1, maxLives); }
    },
    {
        // -1 elämä
        weight: 47.5,
        image: loadImage('static/Assets/chests/chestOpenLost.png'),
        apply: () => { state.lives = Math.max(state.lives -1, 0);
            if (state.lives == 0) {
                continueGame(url1.searchParams.get("name"));
            }
         }
    },
    {
        // 100 kolikkoa
        weight: 5,
        image: loadImage('static/Assets/chests/chestOpenCoins.png'),
        apply: () => { 
            for (let i = 0; i < 100; i++) {
                player.coins++;
                console.log('Kolikoita repussa:', player.coins);
            }
        }
    }
]

function valinta() {
    // rewards määritellään kunkin painon mukainen summa
    const total = rewards.reduce((sum, r) => sum + r.weight, 0);

    // arvotaan rewards
    let roll = Math.random() * total;

    for (const reward of rewards) {
        if (roll < reward.weight) return reward;
        roll -= reward.weight;
    }
    return rewards[rewards.length -1];
}

function openChest() {
    const reward = rewards[Math.floor(Math.random() * rewards.length)];

    reward.apply();

    chestMessage.image = reward.image;
    chestMessage.timer = 120; 
}

class Chest {
    constructor({ x, y, width = 64, height = 48 }) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.opened = false;
        this.imageClosed = loadImage('static/Assets/chests/chestClosed.png');
    }

    near(player) {
        const margin = 3;
        return (
            player.position.x + player.width > this.x - margin &&
            player.position.x < this.x + this.width + margin &&
            player.position.y + player.height > this.y - margin &&
            player.position.y < this.y + this.height + margin
        );
    }

    open() {
        if (this.opened) return;
        this.opened = true;
        openChest();
        this.imageOpen = chestMessage.image;
    }

    draw(c) {
        const img = this.opened ? this.imageOpen : this.imageClosed;
        if (!isReady(img)) return;
        c.drawImage(img, this.x, this.y, this.width, this.height);
    }
}
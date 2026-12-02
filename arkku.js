const lives = 3;
const state = {
    lives: lives,
    coins: 0
};


// Palkinnot arkusta

const rewards = [
    {
        // +1 elämä
        apply: () => { state.lives += 1; }
    },
    {
        // -1 elämä
        apply: () => { state.lives -= 1; }
    },
    {
        // 100 kolikkoa
        apply: () => { state.coins += 100; }
    }
]

function openChest() {
    const reward = rewards[Math.floor(Math.random() * rewards.length)];

    reward.apply();

}


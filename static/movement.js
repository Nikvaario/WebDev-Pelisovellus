// Lisätään pelaajalle liikkuvuus

window.addEventListener('keydown', (event) => {
    console.log(event.key)
    switch (event.key) {
        case 'w':
        // Hyppy
            if (player.jumpCount < player.maxJumps) {
                player.velocity.y = -14
                player.jumpCount++ 
            }
            break

        case 'a':
        // Liiku vasemmalle
            keys.a.pressed = true
            break

        case 'd':
        // Liiku oikealle
            keys.d.pressed = true
            break
    }
})

window.addEventListener('keyup', (event) => {
    switch (event.key) {
        case 'a':
        // Pysähtyy
            keys.a.pressed = false
            break

        case 'd':
        // Pysähtyy
            keys.d.pressed = false
            break
    }
})
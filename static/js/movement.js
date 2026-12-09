// Lisätään pelaajalle liikkuvuus

window.addEventListener('keydown', (event) => {
    if (player.preventInput) 
        return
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
        
        case 'e':
            for (let i = 0; i < doors.length; i++) {
                const door = doors[i]

                if (
                player.hitbox.position.x + player.hitbox.width <=
                    door.position.x + door.width &&
                player.hitbox.position.x >= door.position.x &&
                player.hitbox.position.y + player.hitbox.height >= door.position.y &&
                player.hitbox.position.y <= door.position.y + door.height
                ) {
                player.velocity.x = 0
                player.velocity.y = 0
                player.preventInput = true
                player.switchSprite('enterDoor')
                door.play()
                return
                }
            }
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
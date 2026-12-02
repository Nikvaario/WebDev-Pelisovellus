// Tämä tiedosto sisältää muuttujille luotuja uusia metodeja

// Luo lista muuttujalle uuden metodin, joka räätälöi tavallisesta listasta 2D listan 
Array.prototype.parse2D = function () {
    let rows = [];
    for (let i = 0; i < this.length; i += 16) {
        rows.push(this.slice(i, i + 16));
    }

    console.log("Following 2D data was parsed:");
    console.log(rows);

    return rows;
}

// Luo lista muuttujalle uuden metodin, joka luo 2D listasta objekteja (kuten: collisionit)
Array.prototype.createObjectsFrom2D = function () {
    const objects = [];
    this.forEach((row, y) => {
        row.forEach((symbol, x) => {
            if (symbol !== 0) {
                // Luo uuden collisionBlockin listaan
                objects.push(new CollisionBlock({
                    position: {
                        x: x * 64,
                        y: y * 64,
                    }
                }))
            }
        })
    })

    return objects;
}
// Tämä tiedosto sisältää muuttujille luotuja uusia metodeja

// Luo lista muuttujalle uuden methodin, joka räätälöi tavallisesta listasta 2D listan 
Array.prototype.parse2D = function () {
    let rows = [];
    for (let i = 0; i < this.length; i += 16) {
        rows.push(this.slice(i, i + 16));
    }

    console.log("Following 2D data was parsed:");
    console.log(rows);

    return rows;
}
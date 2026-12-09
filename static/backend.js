function sendData(name, level, health){
    const data = {"name": name,
            "level": level,
            "coins": player.coins.length,
            "health": health,};

    console.log(data);

    $.ajax({
        type: 'POST',
        url: '/process',
        contentType: 'application/json',
        data: JSON.stringify({"Data": data}),
        success: function(response){
            console.log(response);
        },
        error: function(error) {
            console.log("Error while posting:")
            console.log(error);
        },
    });
}
function sendData(name, stage, coins, health){
    const data = [{"name": name,
            "stage": stage,
            "coins": coins,
            "health": health,}];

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
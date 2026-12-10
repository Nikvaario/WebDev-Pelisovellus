// Lähettää pelaajan datan tallennettavaksi serverille
let inputName

function sendData(name, level, health, coins=player.coins){
    const data = {"name": name,
            "level": level,
            "coins": coins,
            "health": health,};

    console.log(data);
    document.location.href = `https://vikinghood.onrender.com//game?name=${name}&level=${level}&coins=${player.coins}&health=${state.lives}`;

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

function startGame() {
    const inputName = document.querySelector("input[name=player]").value;
    console.log("Aloitetaan peli!");
    changeToGame(inputName, 1, 0 ,3);
}

function continueGame(name=document.querySelector("input[name=player]").value){
    const inputName = name
    var dataFound = false;

    fetch("static/json/playerSaveData.json")
        .then(response => {
            if (response.ok) {
                return response.json(); 
            }
        })
        .then(data => {
            for (var item of data){
                if (item["name"] == inputName) {
                    var loadedData = {"name": item["name"], "level": item["level"], "coins": item["coins"], "health": item["health"]};
                    dataFound = true;
                }
            }

            if (dataFound == true){
                changeToGame(loadedData["name"], loadedData["level"], loadedData["coins"], loadedData["health"]);
            } else {
                
            }
        })
}

// Vaihtaa sivulle pelinäkymän
async function changeToGame(name, level, coins, health) {
    document.location.href = `https://vikinghood.onrender.com//game?name=${name}&level=${level}&coins=${coins}&health=${health}`;
}

function changeToEnd(coins){
    document.location.href = `https://vikinghood.onrender.com//ending?coins=${coins}`;
}

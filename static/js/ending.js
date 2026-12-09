async function loadEnding(){
    const response = await fetch("static/json/endings.json");
    if (response.ok) {
        console.log(response);
        const data = await response.json();
        console.log(data);

        const url_string = document.location.href;
        const url = new URL(url_string);
        const coins = url.searchParams.get("coins");

        const div = document.querySelector("#endingText");
        const p = document.createElement("p");

        if (coins < 5) {
            p.innerText = data[2].Text;
        }
        else if (coins < 10) {
            p.innerText = data[1].Text;
        }
        else {
            p.innerText = data[0].Text;
        }

        div.append(p);
    }
}

function returnToMenu() {
    document.location.href = "http://127.0.0.1:3000/";
}

loadEnding()
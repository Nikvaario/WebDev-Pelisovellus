async function loadEnding(){
    const response = await fetch("static/json/endings.json");
    if (response.ok) {
        console.log(response);
        const data = await response.json();
        console.log(data);

        const url_string = document.location.href;
        const url = new URL(url_string);
        const coins = url.searchParams.get("coins");

        const p = document.querySelector("p");
        const h = document.querySelector("h2");

        if (coins >= 100) {
            h.innerText = data[3].Type;
            p.innerText = data[3].Text;
        }
        else if (coins >= 40) {
            h.innerText = data[0].Type;
            p.innerText = data[0].Text;
        } 
        else if (coins >= 20) {
            h.innerText = data[1].Type;
            p.innerText = data[1].Text;
        }
        if (coins < 24) {
            h.innerText = data[2].Type;
            p.innerText = data[2].Text;
        }
    }
}

function returnToMenu() {
    document.location.href = "https://vikinghood.onrender.com";
}

loadEnding()
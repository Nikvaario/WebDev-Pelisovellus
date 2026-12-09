import json
from flask import Flask, request, render_template

app = Flask(__name__, template_folder="templates")
templateRenderStates = {
    "Main Menu": True,
    "Gameplay": False,
    "End Screen": False,
}

@app.route("/")
def loadMenu():
    return render_template("aloitusnaytto.html")

@app.route("/game")
def loadGame():
    return render_template("index.html")

@app.route("/ending")
def loadEnd():
    return render_template("lopetusnaytto.html")

@app.route('/process', methods=['POST'])
def process():
    try:
        data = request.get_json()

        save_data =  { 
            "name": data["Data"]["name"],
            "level": data["Data"]["level"],
           "coins": data["Data"]["coins"],
            "health": data["Data"]["health"],
        }

        response = save_player_data(save_data)
        return response

    except ValueError:
        response = {
            "message": "Invalid number as addend",
            "status": 400
        }
        json_response = json.dumps(response)
        return json_response

def save_player_data(data):
    try:
        with open("static/json/playerSaveData.json", "r") as file:
            json_data = json.load(file)
            for item in json_data:
                if item["name"] == data["name"]:
                    json_data.remove(item)
            json_data.append(data)

        with open("static/json/playerSaveData.json", "w") as file:
            json.dump(json_data, file)

        return { "Message": "Player data succesfully saved to sever!",
                "Data": data, }
    except FileNotFoundError:
        return { "Message": ".json for data saving was not found! Unable to save player data to the server.",
                "status": 500, }
    
if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
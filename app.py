import json
from flask import Flask, request, render_template
from flask_cors import CORS

app = Flask(__name__, template_folder="templates")
CORS(app)

@app.route("/")
def loadHTML():
    return render_template("index.html")

@app.route('/process', methods=['POST'])
def process():
    try:
        data = request.get_json()
        print(data)

        save_data =  { 
            "name": data["name"],
            "stage": data["stage"],
            "coins": data["coins"],
            "health": data["health"],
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
        with open("playerSaveData.json", "r") as file:
            json_data = json.load(file)
            json_data.append(data)

        with open("playerSaveData.json", "w") as file:
            json.dump(json_data, file)

        return { "Message": "Player data succesfully saved to sever!",
                "Data": data, }
    except FileNotFoundError:
        return { "Message": ".json for data saving was not found! Unable to save player data to the server.",
                "status": 500, }
    
if __name__ == '__main__':
    app.run(debug=True)
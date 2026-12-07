import json
from flask import Flask, request

app = Flask(__name__)
@app.route('/data')
def load_data():
    try:
        args = request.args
        name = args.get("name")
        stage = int(args.get("stage"))
        coins = int(args.get("coins"))

        save_data =  { 
            "name": name,
            "stage": stage,
            "coins": coins,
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
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
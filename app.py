from flask import Flask, jsonify, request, send_from_directory, render_template
from flask_cors import CORS

app = Flask(__name__, static_folder="static", template_folder="templates")
CORS(app)

# SAMPLE DATA
inventory = [
    {"id": 1, "item": "Chairs", "quantity": 50},
    {"id": 2, "item": "Tables", "quantity": 10},
    {"id": 3, "item": "Decor Lights", "quantity": 20},
]

orders = [
    {"id": 1, "item": "Cake", "vendor": "Bakery World"},
    {"id": 2, "item": "Soft Drinks", "vendor": "Coca Cola"},
]

# HOME PAGE
@app.route("/")
def home():
    return render_template("index.html")


# GET inventory
@app.route("/api/inventory", methods=["GET"])
def get_inventory():
    return jsonify({"inventory": inventory})


# GET orders
@app.route("/api/orders", methods=["GET"])
def get_orders():
    return jsonify({"orders": orders})


# ADD inventory
@app.route("/api/add-inventory", methods=["POST"])
def add_inventory():
    new_item = request.json
    new_item["id"] = len(inventory) + 1
    inventory.append(new_item)
    return jsonify({"message": "Item Added", "inventory": inventory})


# ADD order
@app.route("/api/add-order", methods=["POST"])
def add_order():
    new_order = request.json
    new_order["id"] = len(orders) + 1
    orders.append(new_order)
    return jsonify({"message": "Order Added", "orders": orders})


if __name__ == "__main__":
    app.run(debug=True)

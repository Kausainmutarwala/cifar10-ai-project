from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions
import os

app = Flask(__name__, static_folder="static", static_url_path="")
CORS(app)

model = MobileNetV2(weights="imagenet")


@app.route("/api/status", methods=["GET"])
def status():
    return jsonify({"message": "AI Image Recognition Backend is running"})


@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]

    image = Image.open(file).convert("RGB")
    image = image.resize((224, 224))

    image_array = np.array(image)
    image_array = np.expand_dims(image_array, axis=0)
    image_array = preprocess_input(image_array)

    predictions = model.predict(image_array)
    decoded = decode_predictions(predictions, top=5)[0]

    results = []
    for _, label, confidence in decoded:
        results.append({
            "label": label.replace("_", " ").title(),
            "confidence": round(float(confidence) * 100, 2)
        })

    return jsonify({
        "prediction": results[0]["label"],
        "confidence": results[0]["confidence"],
        "top_results": results
    })


@app.route("/")
def serve_frontend():
    return send_from_directory(app.static_folder, "index.html")


@app.errorhandler(404)
def not_found(e):
    return send_from_directory(app.static_folder, "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 7860))
    app.run(host="0.0.0.0", port=port)
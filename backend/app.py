from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions

app = Flask(__name__)
CORS(app)

model = MobileNetV2(weights="imagenet")

@app.route("/", methods=["GET"])
def home():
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

if __name__ == "__main__":
    app.run(debug=True)
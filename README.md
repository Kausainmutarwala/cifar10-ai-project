---
title: AI Image Recognition
emoji: 🚀
colorFrom: blue
colorTo: green
sdk: docker
app_port: 7860
---
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration# 🧠 AI Vision — Image Recognition Web App

> A full-stack AI-powered image recognition system built with Python, Flask, TensorFlow, and React.

![AI Vision](https://img.shields.io/badge/AI-MobileNetV2-7c6fff?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.12-blue?style=for-the-badge&logo=python)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.21-orange?style=for-the-badge&logo=tensorflow)
![React](https://img.shields.io/badge/React-Vite-61dafb?style=for-the-badge&logo=react)
![Flask](https://img.shields.io/badge/Flask-REST_API-green?style=for-the-badge&logo=flask)

---

## 📌 Project Overview

**AI Vision** is a 2-day Python AI project that uses a **Convolutional Neural Network (CNN)** to recognize and classify images into categories. The project is built as a complete full-stack web application with a modern dark-themed frontend and a Python Flask backend powered by **MobileNetV2** pre-trained on ImageNet.

Upload any image → AI model analyzes it → Top-5 predictions with confidence scores are shown instantly.

---

## 🎯 Features

- ✅ **Image Upload** — Click or Drag & Drop any image (PNG, JPG, WEBP)
- ✅ **Top-5 Predictions** — Shows top 5 results with confidence percentage
- ✅ **Circular Progress Ring** — Visual confidence indicator for top result
- ✅ **Low Confidence Warning** — Auto warning if model is unsure (< 20%)
- ✅ **Prediction History** — Last 10 predictions with thumbnails and timestamps
- ✅ **Random Test Button** — Test AI on 30 random sample images
- ✅ **Dark / Light Mode** — Toggle between themes
- ✅ **Prediction Counter** — Tracks total predictions in current session
- ✅ **Active Navbar Indicator** — Highlights current section
- ✅ **Animated Logo** — Pulsing brain icon with spark animation
- ✅ **Skeleton Shimmer** — Loading animation while predicting
- ✅ **Responsive Design** — Works on mobile and desktop
- ✅ **224×224px Processing Info** — Shows technical details of image processing

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Styling | Custom CSS (Dark/Light theme) |
| Backend | Python Flask |
| AI Model | MobileNetV2 (ImageNet pre-trained) |
| Deep Learning | TensorFlow 2.21 |
| Image Processing | Pillow (PIL) |
| Dataset | CIFAR-10 / ImageNet |
| API | REST API (JSON) |

---

## 📁 Project Structure

```
cifar10-ai-project/
│
├── backend/
│   ├── app.py               # Flask REST API
│   ├── train_model.py       # CNN model training script
│   ├── cifar10_model.h5     # Saved model file
│   ├── requirements.txt     # Python dependencies
│   └── venv/                # Virtual environment
│
└── frontend/
    ├── src/
    │   ├── App.jsx          # Main React component
    │   └── App.css          # All styles
    ├── package.json
    └── index.html
```

---

## ⚙️ How to Run

### Step 1 — Clone / Download Project

```bash
git clone https://github.com/Kausainmutarwala/cifar10-ai-project
cd cifar10-ai-project
```

### Step 2 — Setup Backend

```bash
cd backend
py -3.12 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Step 3 — Run Backend Server

```bash
python app.py
```

Backend will start at: `http://127.0.0.1:5000`

### Step 4 — Setup Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm install axios
```

### Step 5 — Run Frontend

```bash
npm run dev
```

Frontend will open at: `http://localhost:5173`

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Check if backend is running |
| POST | `/predict` | Upload image → get top-5 predictions |

### Example Response

```json
[
  { "label": "golden retriever", "confidence": 91.4 },
  { "label": "labrador retriever", "confidence": 5.2 },
  { "label": "Irish setter", "confidence": 2.1 },
  { "label": "kuvasz", "confidence": 0.8 },
  { "label": "otterhound", "confidence": 0.5 }
]
```

---

## 🧠 CNN Architecture

```
Input Image (any size)
        ↓
Resize to 224×224px
        ↓
MobileNetV2 (pre-trained on ImageNet)
        ↓
Feature Extraction (1000 classes)
        ↓
Top-5 Predictions with Confidence Scores
        ↓
JSON Response to Frontend
```

---

## 📊 CIFAR-10 Classes (Original Dataset)

| # | Class | # | Class |
|---|-------|---|-------|
| 1 | ✈️ Airplane | 6 | 🐶 Dog |
| 2 | 🚗 Automobile | 7 | 🐸 Frog |
| 3 | 🐦 Bird | 8 | 🐴 Horse |
| 4 | 🐱 Cat | 9 | 🚢 Ship |
| 5 | 🦌 Deer | 10 | 🚚 Truck |

---

## 📸 Screenshots

### Home Page
- Dark themed hero section with animated logo
- Stats bar showing 1000+ classes, ~90% accuracy

### Prediction Page
- Drag & drop image upload
- Circular confidence ring
- Top-5 results with animated progress bars
- Prediction history panel

### Random Test
- Click one button to test AI on random images
- Summary showing avg confidence and high-confidence count

---

## 📦 Requirements

### Python (requirements.txt)
```
tensorflow
flask
flask-cors
pillow
numpy
```

### Node.js
```
react
vite
axios
```

---

## 🚀 Model Info

This project uses **MobileNetV2** — a lightweight and efficient CNN architecture:

- Pre-trained on **ImageNet** (1000 classes, 1.2M images)
- Input size: **224 × 224 × 3**
- Top-5 accuracy: **~90%**
- Prediction time: **< 1 second**
- No GPU required — runs on CPU

---

## 👨‍💻 Created By

**Kausain**
- GitHub: [@Kausainmutarwala](https://github.com/Kausainmutarwala)
- Project: AI Vision — Image Recognition System
- Year: 2026

---

## 📄 License

This project is created for educational purposes as a 2-day Python AI project.

---

> ⭐ If you found this helpful, give it a star on GitHub!

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

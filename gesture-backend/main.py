from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import torch
import torch.nn as nn
from torchvision import transforms
from PIL import Image, ImageOps
import io
import numpy as np
import time
import cv2
from collections import deque

# ======================================================
# CONFIG
# ======================================================
IMG_SIZE = 128
NUM_CLASSES = 5
DEVICE = "cpu"

# ======================================================
# MODEL ARCH (Original — identically matches training)
# ======================================================
class GestureCNN(nn.Module):
    def __init__(self, num_classes=NUM_CLASSES, input_shape=(3, IMG_SIZE, IMG_SIZE)):
        super().__init__()
        C, H, W = input_shape
        self.features = nn.Sequential(
            nn.Conv2d(C, 32, 3, 1, 1),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(32, 64, 3, 1, 1),
            nn.ReLU(),
            nn.MaxPool2d(2),

            nn.Conv2d(64, 128, 3, 1, 1),
            nn.ReLU(),
            nn.MaxPool2d(2)
        )

        # compute flattened features
        with torch.no_grad():
            dummy = torch.zeros(1, C, H, W)
            n_features = self.features(dummy).view(1, -1).size(1)

        self.classifier = nn.Sequential(
            nn.Linear(n_features, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        x = self.features(x)
        x = x.view(x.size(0), -1)
        x = self.classifier(x)
        return x


# ======================================================
# LOAD MODEL
# ======================================================
model = GestureCNN()
model.load_state_dict(torch.load("gesture_model_best.pth", map_location=DEVICE))
model.eval()

print("🔥 Model loaded successfully!")

# ======================================================
# CORRECT CLASS ORDER (from your report)
# ======================================================
GESTURE_MAP = {
    0: "fist",
    1: "dislike",
    2: "like",
    3: "none",
    4: "palm"
}

# ======================================================
# IMAGE TRANSFORM — Enhanced
# ======================================================
transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize([0.5]*3, [0.5]*3)
])

# ======================================================
# TEMPORAL SMOOTHING BUFFER
# ======================================================
SMOOTHING_WINDOW = 5
gesture_buffer = deque(maxlen=SMOOTHING_WINDOW)


# ======================================================
# 🔧 Preprocessing Improvements
# ======================================================

def adaptive_normalize(img: Image.Image):
    """
    Reduce lighting issues by histogram equalizing the V-channel in HSV.
    """
    hsv = np.array(img.convert("HSV"))
    hsv[:, :, 2] = cv2.equalizeHist(hsv[:, :, 2])
    return Image.fromarray(cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB))


def pad_to_square(img: Image.Image):
    """
    Makes the input crop square by padding.
    """
    w, h = img.size
    if w == h:
        return img

    size = max(w, h)
    delta_w = size - w
    delta_h = size - h
    padding = (delta_w // 2, delta_h // 2, delta_w - delta_w // 2, delta_h - delta_h // 2)
    return ImageOps.expand(img, padding)


# ======================================================
# FASTAPI APP
# ======================================================
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================================================
# 🔥 MAIN INFERENCE ENDPOINT
# ======================================================
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # ---- read img ---
    img_bytes = await file.read()
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB")

    # ---- preprocessing ----
    img = pad_to_square(img)         # ensures correct aspect
    img = adaptive_normalize(img)    # reduces lighting noise

    x = transform(img).unsqueeze(0)

    # ---- inference ----
    with torch.no_grad():
        logits = model(x)
        probs = torch.softmax(logits, dim=1)
        conf, pred = torch.max(probs, dim=1)

    gesture_raw = GESTURE_MAP[int(pred.item())]
    confidence = float(conf.item())

    # ---- confidence threshold ----
    if confidence < 0.55:
        gesture_raw = "none"

    # ---- smoothing ----
    gesture_buffer.append(gesture_raw)
    final_gesture = max(set(gesture_buffer), key=gesture_buffer.count)

    return {
        "gesture_raw": gesture_raw,
        "gesture_smoothed": final_gesture,
        "confidence": confidence
    }


@app.get("/")
def root():
    return {"status": "ok", "message": "GestureDrive backend running!"}

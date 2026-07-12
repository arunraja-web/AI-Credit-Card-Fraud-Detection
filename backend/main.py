from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import joblib

app = FastAPI(title="AI Credit Card Fraud Detection API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
model = joblib.load("model.pkl")


@app.get("/")
def home():
    return {
        "message": "AI Credit Card Fraud Detection API is Running"
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    # Read CSV
    df = pd.read_csv(file.file)

    # Remove Class column if available
    if "Class" in df.columns:
        df = df.drop(columns=["Class"])

    # Prediction
    predictions = model.predict(df)

    # Probability
    probabilities = model.predict_proba(df)

    result = []

    fraud = 0
    genuine = 0

    for i, pred in enumerate(predictions):

        confidence = round(max(probabilities[i]) * 100, 2)

        status = "Fraud" if pred == 1 else "Genuine"

        if pred == 1:
            fraud += 1
        else:
            genuine += 1

        result.append({
            "Transaction": i + 1,
            "Prediction": status,
            "Confidence": confidence
        })

    return {
        "Total Transactions": len(df),
        "Fraud": fraud,
        "Genuine": genuine,
        "Results": result
    }
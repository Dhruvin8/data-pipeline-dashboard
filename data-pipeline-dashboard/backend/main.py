from fastapi import FastAPI
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Metric

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Pipeline API running"}

@app.get("/metrics")
def get_metrics():
    db: Session = SessionLocal()
    metrics = db.query(Metric).all()
    return [
        {
            "pipeline_name": m.pipeline_name,
            "status": m.status,
            "records_processed": m.records_processed
        }
        for m in metrics
    ]

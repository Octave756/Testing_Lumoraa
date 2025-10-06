from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import random

app = FastAPI()

class Detection(BaseModel):
    label: str
    conf: float

class InferRequest(BaseModel):
    cameraId: str
    frameId: str

class InferResponse(BaseModel):
    frameId: str
    cameraId: str
    detections: List[Detection]

@app.post('/infer', response_model=InferResponse)
def infer(req: InferRequest):
    # stub: return a random detection
    dets = []
    if random.random() > 0.3:
        dets.append(Detection(label='person', conf=round(random.uniform(0.5, 0.99), 2)))
    return InferResponse(frameId=req.frameId, cameraId=req.cameraId, detections=dets)

@app.get('/health')
def health():
    return {'status': 'ok'}

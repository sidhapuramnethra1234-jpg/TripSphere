from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="TripSphere AI Pricing & Recommendation Service")

class PricingRequest(BaseModel):
    base_price: float
    demand_factor: float  # e.g., 1.2 for high demand, 0.9 for low
    season_multiplier: float  # e.g., 1.5 for peak season, 1.0 for regular

@app.get("/")
def read_root():
    return {"message": "Welcome to TripSphere AI Pricing Microservice (Assessment 04)"}

@app.post("/api/ai/calculate-price")
def calculate_dynamic_price(data: PricingRequest):
    try:
        # Dynamic pricing algorithm calculation
        calculated_price = data.base_price * data.demand_factor * data.season_multiplier
        return {
            "base_price": data.base_price,
            "demand_factor": data.demand_factor,
            "season_multiplier": data.season_multiplier,
            "recommended_dynamic_price": round(calculated_price, 2)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
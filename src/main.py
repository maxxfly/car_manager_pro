import os
import shutil
from typing import List, Optional
from uuid import UUID, uuid4

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from . import crud, models, schemas
from .database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Create upload directory if it doesn't exist
os.makedirs("uploads", exist_ok=True)

# Mount static files
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

origins = [
    "http://localhost",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Dependency
async def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/cars/", response_model=schemas.Car)
async def create_car(
    name: str = Form(...),
    color: str = Form(...),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
):
    image_path = None
    if image:
        # Generate a unique filename
        image_extension = os.path.splitext(image.filename)[1] if image.filename else ""
        image_filename = f"{uuid4()}{image_extension}"
        image_path = f"uploads/{image_filename}"

        # Save the uploaded file
        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

    car_data = schemas.CarCreate(name=name, color=color)
    return crud.create_car(db=db, car=car_data, image_path=image_path)


@app.get("/cars/", response_model=List[schemas.Car])
async def read_cars(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    cars = crud.get_cars(db, skip=skip, limit=limit)
    return cars


@app.get("/cars/{car_id}", response_model=schemas.Car)
async def read_car(car_id: UUID, db: Session = Depends(get_db)):
    db_car = crud.get_car(db, car_id=car_id)
    if db_car is None:
        raise HTTPException(status_code=404, detail="Car not found")
    return db_car


@app.put("/cars/{car_id}", response_model=schemas.Car)
async def update_car(
    car_id: UUID,
    name: str = Form(...),
    color: str = Form(...),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
):
    db_car = crud.get_car(db, car_id=car_id)
    if db_car is None:
        raise HTTPException(status_code=404, detail="Car not found")

    image_path = None
    if image:
        # Delete old image if exists
        if db_car.image_path and os.path.exists(db_car.image_path):
            os.remove(db_car.image_path)

        # Generate a unique filename
        image_extension = os.path.splitext(image.filename)[1] if image.filename else ""
        image_filename = f"{uuid4()}{image_extension}"
        image_path = f"uploads/{image_filename}"

        # Save the uploaded file
        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

    car_data = schemas.CarCreate(name=name, color=color)
    return crud.update_car(db=db, car=car_data, db_car=db_car, image_path=image_path)


@app.delete("/cars/{car_id}", response_model=schemas.Car)
async def delete_car(car_id: UUID, db: Session = Depends(get_db)):
    db_car = crud.get_car(db, car_id=car_id)
    if db_car is None:
        raise HTTPException(status_code=404, detail="Car not found")
    return crud.delete_car(db=db, db_car=db_car)

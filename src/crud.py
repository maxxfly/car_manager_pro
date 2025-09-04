from typing import Optional
from uuid import UUID

from sqlalchemy.orm import Session

from . import models, schemas


def get_car(db: Session, car_id: UUID):
    return db.query(models.Car).filter(models.Car.id == car_id).first()


def get_cars(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Car).offset(skip).limit(limit).all()


def create_car(db: Session, car: schemas.CarCreate, image_path: Optional[str] = None):
    db_car = models.Car(name=car.name, color=car.color, image_path=image_path)
    db.add(db_car)
    db.commit()
    db.refresh(db_car)
    return db_car


def update_car(
    db: Session,
    car: schemas.CarCreate,
    db_car: models.Car,
    image_path: Optional[str] = None,
):
    db_car.name = car.name
    db_car.color = car.color
    if image_path is not None:
        db_car.image_path = image_path
    db.commit()
    db.refresh(db_car)
    return db_car


def delete_car(db: Session, db_car: models.Car):
    db.delete(db_car)
    db.commit()
    return db_car

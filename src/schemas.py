from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class CarBase(BaseModel):
    name: str
    color: str


class CarCreate(CarBase):
    pass


class Car(CarBase):
    id: UUID
    image_path: Optional[str] = None

    class Config:
        from_attributes = True

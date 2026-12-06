
from pydantic import BaseModel, Field
from typing import Literal


# Schema for creating a new ticket
class TicketCreate(BaseModel):
    title: str = Field(min_length=3, max_length=100)
    description: str = Field(min_length=5)
    category: str
    priority: Literal["Low", "Medium", "High"]


# Schema for updating an existing ticket
class TicketUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=3, max_length=100)
    description: str | None = Field(default=None, min_length=5)
    category: str | None = None
    priority: Literal["Low", "Medium", "High"] | None = None
    status: Literal["Open", "In Progress", "Resolved", "Closed"] | None = None


# Schema for returning ticket information
class TicketResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    priority: Literal["Low", "Medium", "High"]
    status: Literal["Open", "In Progress", "Resolved", "Closed"]

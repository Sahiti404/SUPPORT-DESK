
from fastapi import APIRouter, HTTPException, status, Response

from app.schemas import TicketCreate, TicketUpdate, TicketResponse

from app.services.ticket_service import (
    create_ticket,
    get_all_tickets,
    get_ticket_by_id,
    update_ticket,
    delete_ticket
)


router = APIRouter(
    prefix="/tickets",
    tags=["Tickets"]
)


# 1. CREATE a ticket
@router.post(
    "/",
    response_model=TicketResponse,
    status_code=status.HTTP_201_CREATED
)
def create_new_ticket(ticket_data: TicketCreate):
    return create_ticket(ticket_data)


# 2. GET all tickets
@router.get("/", response_model=list[TicketResponse])
def read_all_tickets():
    return get_all_tickets()


# 3. GET a ticket by ID
@router.get("/{ticket_id}", response_model=TicketResponse)
def read_ticket(ticket_id: int):

    ticket = get_ticket_by_id(ticket_id)

    if ticket is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found"
        )

    return ticket


# 4. UPDATE a ticket
@router.patch("/{ticket_id}", response_model=TicketResponse)
def update_existing_ticket(
    ticket_id: int,
    ticket_data: TicketUpdate
):

    updated_ticket = update_ticket(ticket_id, ticket_data)

    if updated_ticket is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found"
        )

    return updated_ticket


# 5. DELETE a ticket
@router.delete(
    "/{ticket_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def remove_ticket(ticket_id: int):

    deleted = delete_ticket(ticket_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found"
        )

    return Response(status_code=status.HTTP_204_NO_CONTENT)


from app.schemas import TicketCreate, TicketUpdate


# Temporary in-memory storage
tickets = []

# ID counter
next_ticket_id = 1


# 1. CREATE a new ticket
def create_ticket(ticket_data: TicketCreate):
    global next_ticket_id #used to modify outside scope also

    new_ticket = {
        "id": next_ticket_id,
        **ticket_data.model_dump(),  #CONverts pydantic model into python dictionary
        "status": "Open"
    }

    tickets.append(new_ticket) #adds ticket to our list 

    next_ticket_id += 1

    return new_ticket


# 2. READ all tickets
def get_all_tickets():
    return tickets


# 3. READ one ticket using its ID
def get_ticket_by_id(ticket_id: int):
    for ticket in tickets:
        if ticket["id"] == ticket_id:
            return ticket

    return None


# 4. UPDATE an existing ticket
def update_ticket(ticket_id: int, ticket_data: TicketUpdate):
    ticket = get_ticket_by_id(ticket_id) 

    if ticket is None:
        return None

    updated_data = ticket_data.model_dump(
        exclude_unset=True,
        exclude_none=True
    )

    ticket.update(updated_data) #It changes the fields provided in update request

    return ticket


# 5. DELETE a ticket
def delete_ticket(ticket_id: int):
    for ticket in tickets:
        if ticket["id"] == ticket_id:
            tickets.remove(ticket)
            return True

    return False


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Helper function to handle API responses
async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Something went wrong");
  }

  // DELETE returns 204 No Content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// 1. GET - Retrieve all tickets
export async function getAllTickets() {
  const response = await fetch(`${API_BASE_URL}/tickets/`);
  return handleResponse(response);
}

// 2. GET - Retrieve a ticket by ID
export async function getTicketById(id) {
  const response = await fetch(`${API_BASE_URL}/tickets/${id}`);
  return handleResponse(response);
}

// 3. POST - Create a new ticket
export async function createTicket(ticketData) {
  const response = await fetch(`${API_BASE_URL}/tickets/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticketData),
  });

  return handleResponse(response);
}

// 4. PATCH - Update an existing ticket
export async function updateTicket(id, ticketData) {
  const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticketData),
  });

  return handleResponse(response);
}

// 5. DELETE - Remove a ticket
export async function deleteTicket(id) {
  const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}

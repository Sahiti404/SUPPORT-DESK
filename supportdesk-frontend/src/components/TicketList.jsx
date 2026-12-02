
import { useState } from "react";
import { Link } from "react-router-dom";

function TicketList({ tickets }) {

  const [filter, setFilter] = useState("All");

  const filteredTickets =
    filter === "All"
      ? tickets
      : tickets.filter(
          (ticket) => ticket.status === filter
        );

  // Keep the existing return JSX from the previous version.


  return (
    <div className="container">

      <h1>Support Tickets</h1>

      <p>Manage and track customer issues.</p>

      <div className="filter-section">

        <label>Filter by Status: </label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >

          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>

        </select>

      </div>

      <div className="ticket-list">

        {filteredTickets.map((ticket) => (

          <div className="ticket-card" key={ticket.id}>

            <h3>{ticket.title}</h3>

            <p>{ticket.description}</p>

            <p>
              <strong>ID:</strong> {ticket.id}
            </p>

            <p>
              <strong>Category:</strong> {ticket.category}
            </p>

            <p>
              <strong>Priority:</strong> {ticket.priority}
            </p>

            <p>
              <strong>Status:</strong> {ticket.status}
            </p>

            <Link to={`/tickets/${ticket.id}`}>
              View Details
            </Link>

          </div>

        ))}

        {filteredTickets.length === 0 && (
          <p>No tickets found.</p>
        )}

      </div>

    </div>
  );
}

export default TicketList;

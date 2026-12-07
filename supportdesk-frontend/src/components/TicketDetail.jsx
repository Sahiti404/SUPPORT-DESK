
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getTicketById } from "../services/ticketApi";

function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTicket() {
      try {
        setLoading(true);
        setError("");

        const data = await getTicketById(id);
        setTicket(data);
      } catch (err) {
        setError(err.message || "Unable to fetch ticket.");
      } finally {
        setLoading(false);
      }
    }

    fetchTicket();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="container">
        <p>Loading ticket details...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container">
        <h2>Error</h2>
        <p className="error">{error}</p>
        <Link to="/tickets">Back to Tickets</Link>
      </div>
    );
  }

  // Ticket not found
  if (!ticket) {
    return (
      <div className="container">
        <h2>Ticket Not Found</h2>
        <Link to="/tickets">Back to Tickets</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Ticket Details</h1>

      <div className="ticket-card">
        <h2>{ticket.title}</h2>

        <p><strong>Ticket ID:</strong> {ticket.id}</p>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Category:</strong> {ticket.category}</p>
        <p><strong>Priority:</strong> {ticket.priority}</p>
        <p><strong>Status:</strong> {ticket.status}</p>

        <button
          onClick={() => navigate(`/tickets/${id}/edit`)}
        >
          Edit Ticket
        </button>
      </div>

      <Link to="/tickets">Back to Tickets</Link>
    </div>
  );
}

export default TicketDetail;

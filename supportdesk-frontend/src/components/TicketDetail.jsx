
import { useParams, Link } from "react-router-dom";//used to access URL parameters


function TicketDetail({ tickets }) {

  const { id } = useParams();//extrcating ID

  const ticket = tickets.find(//find() searches the ticket array and returns the first matching ticket.
    (item) => item.id === id
  );

  if (!ticket) { //used to handle missing tickets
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

        <p>
          <strong>Ticket ID:</strong> {ticket.id}
        </p>

        <p>
          <strong>Description:</strong>
          {" "}{ticket.description}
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

      </div>

      <Link to="/tickets">
        Back to Tickets
      </Link>

    </div>
  );
}

export default TicketDetail;

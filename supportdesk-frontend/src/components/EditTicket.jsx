
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditTicket({ tickets, onUpdateTicket }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const ticket = tickets.find(
    (item) => item.id === Number(id)
  );

  const [title, setTitle] = useState(ticket?.title || "");
  const [category, setCategory] = useState(ticket?.category || "");
  const [priority, setPriority] = useState(ticket?.priority || "");
  const [description, setDescription] = useState(
    ticket?.description || ""
  );
  const [status, setStatus] = useState(
  ticket?.status || "Open"
);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!ticket) {
    return (
      <div className="container">
        <h2>Ticket Not Found</h2>
        <Link to="/tickets">Back to Tickets</Link>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !title.trim() ||
      !category ||
      !priority ||
      !description.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const updatedData = {
  title: title.trim(),
  category,
  priority,
  description: description.trim(),
  status,
};

    try {
      setLoading(true);
      setError("");

      await onUpdateTicket(id, updatedData);

      navigate(`/tickets/${id}`);
    } catch (err) {
      setError(err.message || "Unable to update ticket.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Edit Support Ticket</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Ticket Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
  <label>Status</label>

  <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
  >
    <option value="Open">Open</option>
    <option value="In Progress">In Progress</option>
    <option value="Resolved">Resolved</option>
    <option value="Closed">Closed</option>
  </select>
</div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Authentication">Authentication</option>
            <option value="Billing">Billing</option>
            <option value="Payment">Payment</option>
            <option value="Account">Account</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Save Changes"}
        </button>

        <button
          type="button"
          onClick={() => navigate(`/tickets/${id}`)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditTicket;


import { useState } from "react";
import { Link } from "react-router-dom";

function TicketList({ tickets }) {

  // Search state
  const [search, setSearch] = useState("");

  // Filter states
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Apply search and filters
  const filteredTickets = tickets.filter((ticket) => {

    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      ticket.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" ||
      ticket.category === categoryFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      ticket.priority === priorityFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory &&
      matchesPriority
    );
  });

  return (
    <div className="container">

      <h1>Support Tickets</h1>

      <p>Manage and track customer issues.</p>

      {/* Search */}
      <div className="filter-section">

        <label>Search Tickets: </label>

        <input
          type="text"
          placeholder="Search by ticket title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Status Filter */}
      <div className="filter-section">

        <label>Filter by Status: </label>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

      </div>

      {/* Category Filter */}
      <div className="filter-section">

        <label>Filter by Category: </label>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Authentication">Authentication</option>
          <option value="Billing">Billing</option>
          <option value="Payment">Payment</option>
          <option value="Account">Account</option>
        </select>

      </div>

      {/* Priority Filter */}
      <div className="filter-section">

        <label>Filter by Priority: </label>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      {/* Ticket List */}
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

      <p>
        Showing {filteredTickets.length} of {tickets.length} tickets.
      </p>

    </div>
  );
}

export default TicketList;


import { Link } from "react-router-dom";
import { Headset, Ticket, PlusCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>
        <Headset size={24} />
        SupportDesk
      </h2>

      <div className="nav-links">

        <Link to="/tickets">
          <Ticket size={18} />
          Tickets
        </Link>

        <Link to="/create">
          <PlusCircle size={18} />
          Create Ticket
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;

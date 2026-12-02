
import "./App.css";
import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import TicketList from "./components/TicketList";
import CreateTicket from "./components/CreateTicket";
import TicketDetail from "./components/TicketDetail";

import { initialTickets } from "./mockData";

function App() {

  // Shared ticket state
  const [tickets, setTickets] = useState(initialTickets);

  // Add a new ticket
  function handleAddTicket(newTicket) {
    setTickets((previousTickets) => [
      ...previousTickets,
      newTicket,
    ]);
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/tickets" replace />}
        />

        <Route
          path="/tickets"
          element={<TicketList tickets={tickets} />}
        />

        <Route
          path="/create"
          element={
            <CreateTicket onAddTicket={handleAddTicket} />
          }
        />

        <Route
          path="/tickets/:id"
          element={<TicketDetail tickets={tickets} />}
        />
      </Routes>
    </>
  );
}

export default App;

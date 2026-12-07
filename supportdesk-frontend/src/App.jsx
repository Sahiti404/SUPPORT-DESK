
// // import "./App.css";
// // import { useState } from "react";
// // import {
// //   Routes,
// //   Route,
// //   Navigate,
// // } from "react-router-dom";

// // import Navbar from "./components/Navbar";
// // import TicketList from "./components/TicketList";
// // import CreateTicket from "./components/CreateTicket";
// // import TicketDetail from "./components/TicketDetail";

// // import { initialTickets } from "./mockData";

// // function App() {

// //   // Shared ticket state
// //   const [tickets, setTickets] = useState(initialTickets);

// //   // Add a new ticket
// //   function handleAddTicket(newTicket) {
// //     setTickets((previousTickets) => [
// //       ...previousTickets,
// //       newTicket,
// //     ]);
// //   }

// //   return (
// //     <>
// //       <Navbar />

// //       <Routes>
// //         <Route
// //           path="/"
// //           element={<Navigate to="/tickets" replace />}
// //         />

// //         <Route
// //           path="/tickets"
// //           element={<TicketList tickets={tickets} />}
// //         />

// //         <Route
// //           path="/create"
// //           element={
// //             <CreateTicket onAddTicket={handleAddTicket} />
// //           }
// //         />

// //         <Route
// //           path="/tickets/:id"
// //           element={<TicketDetail tickets={tickets} />}
// //         />
// //       </Routes>
// //     </>
// //   );
// // }

// // export default App;



// import "./App.css";
// import { useState, useEffect } from "react";
// import {
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import TicketList from "./components/TicketList";
// import CreateTicket from "./components/CreateTicket";
// import TicketDetail from "./components/TicketDetail";

// import { getAllTickets } from "./services/ticketApi";

// function App() {
//   // Shared ticket state
//   const [tickets, setTickets] = useState([]);

//   // Loading and error states
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch tickets when the application loads
//   useEffect(() => {
//     async function fetchTickets() {
//       try {
//         const data = await getAllTickets();
//         setTickets(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchTickets();
//   }, []);

//   // Add a new ticket
//   function handleAddTicket(newTicket) {
//     setTickets((previousTickets) => [
//       ...previousTickets,
//       newTicket,
//     ]);
//   }

//   return (
//     <>
//       <Navbar />

//       <Routes>
//         <Route
//           path="/"
//           element={<Navigate to="/tickets" replace />}
//         />

//         <Route
//           path="/tickets"
//           element={
//             loading ? (
//               <p>Loading tickets...</p>
//             ) : error ? (
//               <p>Error: {error}</p>
//             ) : (
//               <TicketList tickets={tickets} />
//             )
//           }
//         />

//         <Route
//           path="/create"
//           element={
//             <CreateTicket onAddTicket={handleAddTicket} />
//           }
//         />

//         <Route
//           path="/tickets/:id"
//           element={<TicketDetail tickets={tickets} />}
//         />
//       </Routes>
//     </>
//   );
// }

// export default App;


import "./App.css";
import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import TicketList from "./components/TicketList";
import CreateTicket from "./components/CreateTicket";
import TicketDetail from "./components/TicketDetail";
import EditTicket from "./components/EditTicket";

import {
  getAllTickets,
  updateTicket,
} from "./services/ticketApi";

function App() {
  // Shared ticket state
  const [tickets, setTickets] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tickets when the application loads
  useEffect(() => {
    async function fetchTickets() {
      try {
        const data = await getAllTickets();
        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);

  // Add a new ticket
  function handleAddTicket(newTicket) {
    setTickets((previousTickets) => [
      ...previousTickets,
      newTicket,
    ]);
  }

  // Update an existing ticket
  async function handleUpdateTicket(id, updatedData) {
    const updatedTicket = await updateTicket(id, updatedData);

    setTickets((previousTickets) =>
      previousTickets.map((ticket) =>
        ticket.id === Number(id) ? updatedTicket : ticket
      )
    );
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
          element={
            loading ? (
              <p>Loading tickets...</p>
            ) : error ? (
              <p>Error: {error}</p>
            ) : (
              <TicketList tickets={tickets} />
            )
          }
        />

        <Route
          path="/create"
          element={
            <CreateTicket onAddTicket={handleAddTicket} />
          }
        />

        <Route
          path="/tickets/:id/edit"
          element={
            <EditTicket
              tickets={tickets}
              onUpdateTicket={handleUpdateTicket}
            />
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

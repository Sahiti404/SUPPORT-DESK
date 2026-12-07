
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function CreateTicket({ onAddTicket }) {

//   const navigate = useNavigate();//react hook used to navigate

//   const [title, setTitle] = useState("");
//   const [category, setCategory] = useState("");
//   const [priority, setPriority] = useState("");
//   const [description, setDescription] = useState("");

//   const [error, setError] = useState("");

//   function handleSubmit(e) {

//     e.preventDefault(); //to prevent reloading of complete web ui

//     if ( //to remove extra spaces 
//       !title.trim() ||
//       !category ||
//       !priority ||
//       !description.trim()
//     ) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     const newTicket = { //creating new ticket 
//       id: `TICK-${Date.now()}`,
//       title: title.trim(),
//       category,
//       priority,
//       description: description.trim(),
//       status: "Open",
//     };

//     onAddTicket(newTicket); //calling function recieved through props

//     setError("");

//     navigate("/tickets");
//   }

//   return (
//     <div className="container">

//       <h1>Create Support Ticket</h1>

//       <form onSubmit={handleSubmit}>

//         <div className="form-group">

//           <label>Ticket Title</label>

//           <input
//             type="text"
//             placeholder="Enter ticket title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//         </div>

//         <div className="form-group">

//           <label>Category</label>

//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//           >

//             <option value="">Select Category</option>
//             <option value="Authentication">Authentication</option>
//             <option value="Billing">Billing</option>
//             <option value="Payment">Payment</option>
//             <option value="Account">Account</option>

//           </select>

//         </div>

//         <div className="form-group">

//           <label>Priority</label>

//           <select
//             value={priority}
//             onChange={(e) => setPriority(e.target.value)}
//           >

//             <option value="">Select Priority</option>
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>

//           </select>

//         </div>

//         <div className="form-group">

//           <label>Description</label>

//           <textarea
//             placeholder="Describe your issue"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//           />

//         </div>

//         {error && <p className="error">{error}</p>}

//         <button type="submit">
//           Create Ticket
//         </button>

//       </form>

//     </div>
//   );
// }

// export default CreateTicket;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../services/ticketApi";

function CreateTicket({ onAddTicket }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

    const ticketData = {
      title: title.trim(),
      category,
      priority,
      description: description.trim(),
    };

    try {
      setLoading(true);
      setError("");

      const createdTicket = await createTicket(ticketData);

      onAddTicket(createdTicket);

      navigate("/tickets");

    } catch (err) {
      setError(err.message || "Unable to create ticket.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      <h1>Create Support Ticket</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Ticket Title</label>

          <input
            type="text"
            placeholder="Enter ticket title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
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
            placeholder="Describe your issue"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Ticket"}
        </button>

      </form>

    </div>
  );
}

export default CreateTicket;

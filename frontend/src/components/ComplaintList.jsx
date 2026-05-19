import { useEffect, useState } from "react";
import API from "../services/api";

function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [location, setLocation] = useState("");

  // Fetch all complaints
  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints");

      console.log(response.data);

      setComplaints(response.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // Search complaints
  const searchComplaint = async () => {
    try {
      const response = await API.get(
        `/complaints/search?location=${location}`
      );

      setComplaints(response.data);
    } catch (error) {
      console.log("Search Error:", error);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="container">
      <h2>All Complaints</h2>

      <input
        type="text"
        placeholder="Search by location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button onClick={searchComplaint}>
        Search
      </button>

      {complaints.length === 0 ? (
        <p>No Complaints Found</p>
      ) : (
        complaints.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.title}</h3>

            <p>
              <b>Name:</b> {item.name}
            </p>

            <p>
              <b>Email:</b> {item.email}
            </p>

            <p>
              <b>Description:</b> {item.description}
            </p>

            <p>
              <b>Category:</b> {item.category}
            </p>

            <p>
              <b>Location:</b> {item.location}
            </p>

            <p>
              <b>Status:</b> {item.status}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default ComplaintList;
import { useEffect, useState } from "react";
import API from "../services/api";

function ComplaintStatus() {
  const [complaints, setComplaints] = useState([]);

  // Fetch complaints
  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints");

      setComplaints(response.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  // Update complaint status
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/complaints/${id}`, {
        status,
      });

      alert("Status Updated Successfully");

      fetchComplaints();
    } catch (error) {
      console.log("Update Error:", error);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="container">
      <h2>Update Complaint Status</h2>

      {complaints.length === 0 ? (
        <p>No Complaints Available</p>
      ) : (
        complaints.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.title}</h3>

            <p>
              <b>Status:</b> {item.status}
            </p>

            <select
              value={item.status}
              onChange={(e) =>
                updateStatus(item._id, e.target.value)
              }
            >
              <option value="Pending">
                Pending
              </option>

              <option value="In Progress">
                In Progress
              </option>

              <option value="Resolved">
                Resolved
              </option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default ComplaintStatus;
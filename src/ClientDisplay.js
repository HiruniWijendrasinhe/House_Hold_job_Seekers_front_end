import React, { useState, useEffect } from "react";
import axios from "axios";
import DefauProfile from './Pictures/DefauProfile.png'; // default image
import './Admincurd.css';

function ClientDisplay() {
  const [profiles, setProfiles] = useState([]);
  const Back_End_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetchProfiles();
    // Optional: refresh every 5 seconds
    const interval = setInterval(fetchProfiles, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProfiles = async () => {
    try {
      const res = await axios.get(`${Back_End_URL}/api/auth/admin-display`);

      // Handle both formats: array directly or { records: [...] }
      let data = [];
      if (Array.isArray(res.data)) {
        data = res.data;
      } else if (Array.isArray(res.data.records)) {
        data = res.data.records;
      }

      setProfiles(data);
      if (data.length === 0) console.log("No profiles found.");
      else console.log("Fetched profiles:", data);
    } catch (err) {
      console.error("Error fetching profiles:", err);
    }
  };

  return (
    <div className="profiles-container">
      <h2>View detailed profiles of service providers to choose the right professional.</h2>

      {profiles.length === 0 ? (
        <p>No profiles found.</p>
      ) : (
        <div className="profile-grid">
          {profiles.map((profile) => (
            <div key={profile._id} className="profile-card">
              <div className="profile-set">
                <img
                  src={profile.ProfilePhoto ? profile.ProfilePhoto : DefauProfile}
                  alt="Profile"
                  className="profile-img"
                />
                <div className="profile-info">
                  <p><strong>Name:</strong> {profile.Name}</p>
                  <p><strong>Age:</strong> {profile.Age}</p>
                  <p><strong>Address:</strong> {profile.Address}</p>
                  <p><strong>Phone:</strong> {profile.PhoneNo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ClientDisplay;

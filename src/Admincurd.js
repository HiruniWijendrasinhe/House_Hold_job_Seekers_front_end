import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DefauProfile from './Pictures/DefauProfile.png';
import './Admincurd.css';

function Admincurd() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [search, setSearch] = useState("");

  const Back_End_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const res = await axios.get(`${Back_End_URL}/api/auth/admin-display`);

      let data = [];
      if (Array.isArray(res.data)) {
        data = res.data;
      } else if (Array.isArray(res.data.records)) {
        data = res.data.records;
      }

      setProfiles(data);
      console.log("Fetched profiles:", data);
    } catch (err) {
      console.error("Error fetching profiles:", err);
    }
  };


  const handleDelete = async (id) => {
    try {
      await axios.delete(`${Back_End_URL}/api/auth/admin-delete/${id}`);
      setProfiles(profiles.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleUpdate = (id) => {
    navigate(`/update-profile/${id}`);
  };

  const handleAdd = () => {
    navigate("/add-admin");
  };

  // Filter profiles safely, handle missing fields
  const filteredProfiles = profiles.filter((profile) => {
    const name = profile.Name?.toLowerCase() || "";
    const address = profile.Address?.toLowerCase() || "";
    const phone = profile.PhoneNo || "";
    const age = profile.Age?.toString() || "";

    const searchTerm = search.toLowerCase();
    return name.includes(searchTerm) || address.includes(searchTerm) || phone.includes(searchTerm) || age.includes(searchTerm);
  });

  return (
    <div className="container"> {/* lowercase to match typical CSS */}
      <button onClick={handleAdd} className="button">Add Profile</button>
      <input
        type="text"
        placeholder="Search by Name, Age, Address, or Phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {filteredProfiles.length === 0 ? (
        <p>No profiles found.</p>
      ) : (
        <div className="profile-grid">
          {filteredProfiles.map((profile) => (
            <div key={profile._id} className="profile-card">
              <div className="profile-set">
                <img
                  src={profile.ProfilePhoto || DefauProfile}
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
              <div className="profile-actions">
                <button onClick={() => handleUpdate(profile._id)} className="button">Update</button>
                <button onClick={() => handleDelete(profile._id)} className="button">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Admincurd;

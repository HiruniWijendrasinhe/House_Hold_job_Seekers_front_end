import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DefauProfile from './Pictures/DefauProfile.png';
import Admincurd from './Admincurd';
import './AdminAdd.css';

function AdminAdd() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);

  const navigate = useNavigate();
  const Back_End_URL = process.env.REACT_APP_BACKEND_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("age", age);
      formData.append("address", address);
      formData.append("phoneNo", phoneNo);

      if (profilePhotoFile) formData.append("profilePhoto", profilePhotoFile);

      const res = await axios.post(`${Back_End_URL}/api/auth/admin-add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Successful Adding:", res.data);
      navigate("/admin-crud");
    } catch (err) {
      console.error("Adding failed:", err.response ? err.response.data : err);
      alert("Adding failed. Try again.");
    }
  };

  const handleCancel = () => navigate("/admin-crud");

  return (
    <>
      <Admincurd />
      <div className="backdrop">
        <div className="modal">
          <h3>Add Profile</h3>
          <div className="NewClz">
            <img
              id="IMG1"
              src={
                profilePhotoFile
                  ? URL.createObjectURL(profilePhotoFile)
                  : DefauProfile
              }
              alt="profile icon"
            />
            <form onSubmit={handleSubmit}>
              <label>
                Name
                <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required className="input" />
              </label>

              <label>
                Age
                <input type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} required className="input" />
              </label>

              <label>
                Address
                <textarea placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required className="input" />
              </label>

              <label>
                Phone NO:
                <input type="tel" placeholder="PhoneNo" value={phoneNo} onChange={e => setPhoneNo(e.target.value)} required className="input" />
              </label>

              <label>
                Profile Photo:
                <input type="file" accept="image/*" onChange={e => setProfilePhotoFile(e.target.files[0])} className="input" />
              </label>

              <button type="submit" className="buttonX">Add</button>
              <button type="button" onClick={handleCancel} className="buttonX">Cancel</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminAdd;

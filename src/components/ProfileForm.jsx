import React, { useState } from "react";
import "../styles/profileForm.css";

function ProfileForm() {
  const [bio, setBio] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Other");

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Profile updated:", { bio, age, gender });
  };

  return (
    <form onSubmit={handleSave} className="profile-form">
      <label>
        Bio:
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} />
      </label>
      <label>
        Age:
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </label>
      <label>
        Gender:
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option>Female</option>
          <option>Male</option>
          <option>Other</option>
        </select>
      </label>
      <button type="submit">Save Profile</button>
    </form>
  );
}

export default ProfileForm;

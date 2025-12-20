import React from "react";
import "../styles/profileCard.css";

function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <img src={user.image} alt={user.name} className="profile-img" />
      <h3>{user.name}, {user.age}</h3>
      <p>{user.bio}</p>
    </div>
  );
}

export default ProfileCard;

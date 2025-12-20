import React from "react";
import ProfileForm from "../components/ProfileForm.jsx";
import "../styles/profilePage.css";

function ProfilePage() {
  return (
    <div className="profile-page">
      <h2>My Profile</h2>
      <ProfileForm />
    </div>
  );
}

export default ProfilePage;

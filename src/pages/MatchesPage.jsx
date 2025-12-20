import React from "react";
import ProfileCard from "../components/ProfileCard";
import { users } from "../data/data";
import "../styles/matchesPage.css";

function MatchesPage() {
  return (
    <div className="matches-page">
      <h2>Your Matches</h2>
      <div className="matches-list">
        {users.map(user => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default MatchesPage;

import React, { useState } from "react";
import AuthForms from "./AuthForms";

function App() {
  const [user, setUser] = useState(null);

  const handleAuth = (userData) => {
    setUser(userData);
  };

  if (!user) {
    return <AuthForms onAuth={handleAuth} />;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Welcome, {user.username}!</h2>
      <p>You are logged in.</p>
    </div>
  );
}

export default App;

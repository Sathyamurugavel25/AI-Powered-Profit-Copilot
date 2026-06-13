import React from "react";

export default function SettingsPage({
  user,
  setUser,
  onLogout,
}) {

  const addAccount = () => {

    const newName = prompt(
      "Enter New Username"
    );

    const newEmail = prompt(
      "Enter New Email"
    );

    if (!newName || !newEmail)
      return;

    const updated = {
      name: newName,
      email: newEmail,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updated)
    );

    setUser(updated);
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h1>⚙️ Settings</h1>

      {/* Account Details */}
      <div
        className="dashboard-card"
        style={{
          padding: "20px",
          marginTop: "20px",
        }}
      >
        <h2>Account Details</h2>

        <p>
          <strong>Username:</strong>{" "}
          {user?.name}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {user?.email}
        </p>
      </div>

      {/* Actions */}
      <div
        className="dashboard-card"
        style={{
          padding: "20px",
          marginTop: "20px",
        }}
      >
        <h2>Account Actions</h2>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "15px",
          }}
        >
          <button
            className="btn btn-primary"
            onClick={addAccount}
          >
            + Add Account
          </button>

          <button
            className="btn"
            onClick={onLogout}
            style={{
              background: "#ef4444",
              color: "white",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div
        className="dashboard-card"
        style={{
          padding: "20px",
          marginTop: "20px",
        }}
      >
        <h2>Preferences</h2>

        <p>
          Theme: Dark Mode
        </p>

        <p>
          Notifications: Enabled
        </p>

        <p>
          Account Status: Active
        </p>
      </div>
    </div>
  );
}
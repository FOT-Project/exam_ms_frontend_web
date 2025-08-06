import React, { useState } from "react";

export function PasswordChangeForm({ onChangePassword }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  // Add validation handling as needed

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password && password === confirm) {
      onChangePassword(password);
    }
    // else show validation
  };

  return (
    <div className="password-change-container">
      {/* You can add BackgroundImagePanel as a parent or in App layout */}
      <form className="password-form" onSubmit={handleSubmit}>
        <h2>Change Password</h2>
        <input
          type="password"
          placeholder="Type your new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <button type="submit">Change Password</button>
      </form>
    </div>
  );
}

import { useState } from "react";
import { AuthContext } from "../context/AuthContext";
import useAuth from "../context/useAuth";

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser.name);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const saveProfile = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setError("");
    try {
      await updateProfile({ name: name.trim(), avatar: name.trim().slice(0, 1).toUpperCase() });
      setMessage("Your profile has been updated.");
    } catch {
      setError("Your profile could not be saved. Please try again.");
    }
  };

  return (
    <div className="page-wrap">
      <div className="page-heading"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>Profile</h1><p className="muted">Your personal details and account preferences.</p></div></div>
      <section className="panel profile-panel">
        <AuthContext.Consumer>
          {(auth) => (
            <div className="user-card profile-hero">
              <span className="avatar profile-avatar">{auth.currentUser.avatar}</span>
              <div>
                <h2>{auth.currentUser.name}</h2>
                <p>{auth.currentUser.email}</p>
              </div>
              <span className={`role-pill role-${auth.currentUser.role}`}>
                {auth.currentUser.role}
              </span>
            </div>
          )}
        </AuthContext.Consumer>
        <form className="profile-form" onSubmit={saveProfile}>
          <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} required /></label>
          <label>Email address<input value={currentUser.email} readOnly /></label>
          <div className="profile-foot"><span className="muted">Your role is managed by a workspace admin.</span><button className="button button-primary" type="submit">Save changes</button></div>
          {message && <p className="form-success" role="status">{message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
      </section>
    </div>
  );
}

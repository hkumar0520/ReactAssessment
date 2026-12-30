import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../context/useAuth";
import { useTheme } from "../context/ThemeContext";

const demoEmails = [
  "admin@flowboard.app",
  "member@flowboard.app",
  "viewer@flowboard.app",
];

export default function SignIn() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await login(email, password);
      const nextPage = location.state?.from?.pathname || "/";
      navigate(nextPage);
    } catch (loginError) {
      setError(loginError.message);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-topbar">
        <Link className="brand" to="/">Flowboard</Link>
        <button className="button" onClick={toggleTheme} type="button">
          {theme === "dark" ? "Light theme" : "Dark theme"}
        </button>
      </div>

      <section className="auth-card">
        <h1>Sign in</h1>
        <p>Use your email and password to continue.</p>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-primary" type="submit">Sign in</button>
        </form>

        <p className="auth-footnote">Demo accounts (any password works):</p>
        <div className="demo-accounts">
          {demoEmails.map((demoEmail) => (
            <button
              key={demoEmail}
              type="button"
              onClick={() => {
                setEmail(demoEmail);
                setPassword("demo1234");
              }}
            >
              {demoEmail}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/api";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signupUser(form);
      navigate("/login", { state: { message: "Account created. Please sign in." } });
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Could not create your account.");
    } finally { setLoading(false); }
  }

  return (
    <section className="section auth-page">
      <div className="gutter-heading"><span className="gutter-heading__num">06</span><h2 className="gutter-heading__title">Create account</h2></div>
      <div className="contact-layout">
        <div className="contact-panel"><p className="comment-line">Portfolio Authentication</p><h3>Join the site</h3><p>New accounts have regular-user access and can view the portfolio.</p></div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field"><label htmlFor="signup-name">Name</label><input autoComplete="name" id="signup-name" name="name" onChange={handleChange} required value={form.name} /></div>
          <div className="form-field"><label htmlFor="signup-email">Email address</label><input autoComplete="email" id="signup-email" name="email" onChange={handleChange} required type="email" value={form.email} /></div>
          <div className="form-field"><label htmlFor="signup-password">Password</label><input autoComplete="new-password" id="signup-password" minLength={6} name="password" onChange={handleChange} required type="password" value={form.password} /></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn" type="submit" disabled={loading}>{loading ? "Creating account..." : "Create account"}</button>
          <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
        </form>
      </div>
    </section>
  );
}

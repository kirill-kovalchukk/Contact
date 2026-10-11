import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, register, logout } from "./redux/authSlice";
import "./Auth.css";

export default function Auth({ mode }) {
  const dispatch = useDispatch();
  const { user, error } = useSelector(state => state.auth);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const credentials = mode === "register"
      ? form
      : { email: form.email, password: form.password };

    try {
      const result = await dispatch(
        mode === "register"
          ? register(credentials)
          : login(credentials)
      ).unwrap();

      if (!result) throw new Error("Authentication failed");
    } catch (err) {
      setMessage(typeof err === "string" ? err : err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  if (mode === "menu") {
    return (
      <div>
        <span>{user.email} </span>
        <button type="button" onClick={() => dispatch(logout())}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h2>{mode === "register" ? "Register" : "Login"}</h2>

      {mode === "register" && (
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
      )}

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password (7+ characters)"
        minLength={7}
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Please wait..." : mode === "register" ? "Register" : "Login"}
      </button>

      {(message || error) && (
        <p style={{ color: "#f87171" }} role="alert">
          {message || error}
        </p>
      )}
    </form>
  );
}

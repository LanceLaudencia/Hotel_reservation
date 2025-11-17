import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Verify() {
  const [form, setForm] = useState({ email: "", code: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost/Hotel_reservation/backend/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      alert(data.message);
      if (data.status === "ok") navigate("/login"); // go to login page
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Verification Code" onChange={(e) => setForm({ ...form, code: e.target.value })} />
      <button type="submit">Verify</button>
    </form>
  );
}

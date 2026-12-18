import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await register(form);
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
            <h2>Create account</h2>
            <form onSubmit={handleSubmit}>
                <input className="input" placeholder="Full name" value={form.name} onChange={update("name")} required />
                <input className="input" type="email" placeholder="Email" value={form.email} onChange={update("email")} required />
                <input className="input" type="password" placeholder="Password (at least 6 characters)" minLength={6}
                       value={form.password} onChange={update("password")} required />
                <select className="input" value={form.role} onChange={update("role")}>
                    <option value="student">Student</option>
                    <option value="lecturer">Lecturer</option>
                </select>
                {error && <p className="error">{error}</p>}
                <button className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating account..." : "Create account"}
                </button>
            </form>
            <p className="muted">
                Already have an account? <Link to="/login">Log in</Link>
            </p>
        </div>
    );
}

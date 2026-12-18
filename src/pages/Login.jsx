import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await login(email, password);
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fill = (e, p) => {
        setEmail(e);
        setPassword(p);
    };

    return (
        <div className="card" style={{ maxWidth: 420, margin: "40px auto" }}>
            <h2>Log in</h2>
            <form onSubmit={handleSubmit}>
                <input className="input" type="email" placeholder="Email" value={email}
                       onChange={(e) => setEmail(e.target.value)} required />
                <input className="input" type="password" placeholder="Password" value={password}
                       onChange={(e) => setPassword(e.target.value)} required />
                {error && <p className="error">{error}</p>}
                <button className="btn btn-primary" disabled={loading}>
                    {loading ? "Logging in..." : "Log in"}
                </button>
            </form>
            <p className="muted">
                No account? <Link to="/register">Create one</Link>
            </p>
            <hr />
            <p className="muted">Demo accounts (work after running <code>npm run seed</code> in the backend):</p>
            <div className="row">
                <button type="button" className="btn" onClick={() => fill("student@test.com", "1234")}>Use student</button>
                <button type="button" className="btn" onClick={() => fill("lecturer@test.com", "1234")}>Use lecturer</button>
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import { getModules, joinClass, leaveClass } from "../services/api.js";

export default function JoinClass() {
    const [code, setCode] = useState("");
    const [joined, setJoined] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        getModules()
            .then(setJoined)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const handleJoin = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        try {
            const found = await joinClass(code);
            setJoined([...joined, found]);
            setMessage(`Joined ${found.name}!`);
            setCode("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleLeave = async (id) => {
        setError("");
        setMessage("");
        try {
            await leaveClass(id);
            setJoined(joined.filter((m) => m.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Join a class</h1>
            <div className="card">
                <p className="muted">Enter the class code from your lecturer.</p>
                <form className="row" onSubmit={handleJoin}>
                    <input className="input" style={{ flex: 1, marginBottom: 0 }} placeholder="Class code"
                           value={code} onChange={(e) => setCode(e.target.value)} required />
                    <button className="btn btn-primary">Join</button>
                </form>
                {error && <p className="error">{error}</p>}
                {message && <p>{message}</p>}
            </div>

            <div className="card">
                <h2>My classes</h2>
                {loading ? (
                    <p className="muted">Loading...</p>
                ) : joined.length === 0 ? (
                    <p className="muted">You have not joined any class yet.</p>
                ) : (
                    joined.map((m) => (
                        <div className="row" key={m.id} style={{ justifyContent: "space-between", marginBottom: 8 }}>
                            <span><strong>{m.name}</strong> ({m.classCode})</span>
                            <button className="btn" onClick={() => handleLeave(m.id)}>Leave</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

import { useState } from "react";
import { joinClass } from "../services/api";

export default function JoinClass() {
    const [code, setCode] = useState("");
    const [joined, setJoined] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleJoin = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        try {
            const found = await joinClass(code);
            if (joined.some((m) => m.id === found.id)) {
                setError("You already joined this class.");
                return;
            }
            setJoined([...joined, found]);
            setMessage(`Joined ${found.name}!`);
            setCode("");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Join a class</h1>
            <div className="card">
                <p className="muted">Enter the class code from your lecturer. Try CF-2026 or WD-2026.</p>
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
                {joined.length === 0 ? (
                    <p className="muted">You have not joined any class yet.</p>
                ) : (
                    joined.map((m) => <p key={m.id}><strong>{m.name}</strong> ({m.classCode})</p>)
                )}
            </div>
        </div>
    );
}

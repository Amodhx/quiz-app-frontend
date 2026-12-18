import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getModules, createModule } from "../services/api.js";

export default function LecturerDashboard() {
    const [modules, setModules] = useState([]);
    const [name, setName] = useState("");
    const [topicsText, setTopicsText] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getModules()
            .then(setModules)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        setError("");
        if (!name.trim()) return;
        const topics = topicsText.split(",").map((t) => t.trim()).filter(Boolean);
        try {
            const created = await createModule(name.trim(), topics);
            setModules([...modules, created]);
            setName("");
            setTopicsText("");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>My modules</h1>
            {error && <p className="error">{error}</p>}

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="grid">
                    {modules.map((m) => (
                        <div className="card" key={m.id}>
                            <h3>{m.name}</h3>
                            <p className="muted">Class code: <strong>{m.classCode}</strong></p>
                            <p>{m.students} students joined</p>
                            <p className="muted">Topics: {m.topics?.length ? m.topics.join(", ") : "chosen by the AI"}</p>
                            <Link className="btn btn-primary" to={`/lecturer/module/${m.id}`}>View weak topics</Link>
                        </div>
                    ))}
                </div>
            )}

            <div className="card">
                <h2>Create a module</h2>
                <form onSubmit={handleCreate}>
                    <input className="input" placeholder="Module name" value={name} onChange={(e) => setName(e.target.value)} />
                    <input className="input" placeholder="Topics, separated by commas (recommended)"
                           value={topicsText} onChange={(e) => setTopicsText(e.target.value)} />
                    <p className="muted">
                        A topic list keeps class statistics consistent. The AI must use exactly these topic names.
                    </p>
                    <button className="btn btn-primary">Create</button>
                </form>
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getModules, createModule } from "../services/api";

export default function LecturerDashboard() {
    const [modules, setModules] = useState([]);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getModules().then((m) => {
            setModules(m);
            setLoading(false);
        });
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const created = await createModule(name.trim());
        setModules([...modules, created]);
        setName("");
    };

    return (
        <div>
            <h1>My modules</h1>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="grid">
                    {modules.map((m) => (
                        <div className="card" key={m.id}>
                            <h3>{m.name}</h3>
                            <p className="muted">Class code: <strong>{m.classCode}</strong></p>
                            <p>{m.students} students joined</p>
                            <Link className="btn btn-primary" to={`/lecturer/module/${m.id}`}>View weak topics</Link>
                        </div>
                    ))}
                </div>
            )}

            <div className="card">
                <h2>Create a module</h2>
                <form className="row" onSubmit={handleCreate}>
                    <input className="input" style={{ flex: 1, marginBottom: 0 }} placeholder="Module name"
                           value={name} onChange={(e) => setName(e.target.value)} />
                    <button className="btn btn-primary">Create</button>
                </form>
            </div>
        </div>
    );
}

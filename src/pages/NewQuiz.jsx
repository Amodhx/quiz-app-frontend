import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz, getModules } from "../services/api";

const SAMPLE_NOTES = `Computer networks connect devices so they can share data. HTTPS keeps web traffic secure, every device has an IP address, and routers forward data between networks.
Databases store data in tables. SQL is used to read and change the data, and a primary key uniquely identifies each row.
Software testing checks that code works. Unit tests check small parts of code, test cases list inputs and expected results, and regression tests check old features after changes.`;

export default function NewQuiz() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState("");
    const [modules, setModules] = useState([]);
    const [moduleId, setModuleId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getModules().then(setModules).catch(() => {});
    }, []);

    const selected = modules.find((m) => m.id === moduleId);

    const handleGenerate = async () => {
        setError("");
        if (notes.trim().length < 30) {
            setError("Please paste at least 30 characters of notes.");
            return;
        }
        setLoading(true);
        try {
            const quiz = await generateQuiz(notes, moduleId);
            navigate("/quiz", { state: { quiz } });
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h1>Create a quiz</h1>
            <p className="muted">Paste your lecture notes. The AI writes the questions. This can take a few seconds.</p>

            <label className="muted">Practise for</label>
            <select className="input" value={moduleId} onChange={(e) => setModuleId(e.target.value)} disabled={loading}>
                <option value="">Personal practice (no class)</option>
                {modules.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                ))}
            </select>
            {selected?.topics?.length > 0 && (
                <p className="muted">Questions will use these topics: {selected.topics.join(", ")}. Your notes should be about them.</p>
            )}

            <textarea
                placeholder="Paste your notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                disabled={loading}
            />
            {error && <p className="error">{error}</p>}
            <div className="row">
                <button className="btn btn-primary" onClick={handleGenerate} disabled={loading}>
                    {loading ? "Generating quiz..." : "Generate quiz"}
                </button>
                <button className="btn" onClick={() => setNotes(SAMPLE_NOTES)} disabled={loading}>
                    Use sample notes
                </button>
            </div>
        </div>
    );
}

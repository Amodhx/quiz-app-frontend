import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz } from "../services/api";

const SAMPLE_NOTES = `Computer networks connect devices so they can share data. HTTPS keeps web traffic secure, every device has an IP address, and routers forward data between networks.
Databases store data in tables. SQL is used to read and change the data, and a primary key uniquely identifies each row.
Software testing checks that code works. Unit tests check small parts of code, test cases list inputs and expected results, and regression tests check old features after changes.`;

export default function NewQuiz() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async () => {
        setError("");
        setLoading(true);
        try {
            const quiz = await generateQuiz(notes);
            navigate("/quiz", { state: { quiz } });
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h1>Create a quiz</h1>
            <p className="muted">
                Paste your lecture notes. (Dummy mode: the quiz is always the same sample questions.)
            </p>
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

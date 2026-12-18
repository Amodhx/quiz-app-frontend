import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getModules, getMyStats } from "../services/api";
import { WEAK_THRESHOLD, MIN_ANSWERS } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function WeakTopics() {
    const [modules, setModules] = useState([]);
    const [moduleId, setModuleId] = useState("");
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getModules().then(setModules).catch(() => {});
    }, []);

    useEffect(() => {
        setLoading(true);
        setError("");
        getMyStats(moduleId)
            .then(setTopics)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [moduleId]);

    const weak = topics.filter((t) => t.isWeak);

    return (
        <div>
            <h1>Weak topics</h1>
            <p className="muted">
                A topic is weak when you scored under {WEAK_THRESHOLD}% and answered at least {MIN_ANSWERS} questions.
            </p>

            <select className="input" value={moduleId} onChange={(e) => setModuleId(e.target.value)}>
                <option value="">All my quizzes</option>
                {modules.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                ))}
            </select>

            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && (
                <>
                    <div className="card">
                        <h2>Needs practice</h2>
                        {weak.length === 0 ? (
                            <p>No weak topics. Well done!</p>
                        ) : (
                            weak.map((t) => <TopicBar key={t.topic} {...t} />)
                        )}
                        <Link className="btn btn-primary" to="/new-quiz">Practise with a new quiz</Link>
                    </div>

                    <div className="card">
                        <h2>All topics</h2>
                        {topics.length === 0 ? (
                            <p className="muted">Take a quiz to see your topic scores.</p>
                        ) : (
                            topics.map((t) => <TopicBar key={t.topic} {...t} />)
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

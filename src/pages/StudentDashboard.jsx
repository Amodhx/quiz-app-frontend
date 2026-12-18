import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { getMyStats } from "../services/api";
import { scoreAttempt } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function StudentDashboard() {
    const { user } = useAuth();
    const { attempts, loading, error } = useData();
    const [topics, setTopics] = useState([]);

    // Reload the weak-topic stats whenever the attempts change.
    useEffect(() => {
        getMyStats().then(setTopics).catch(() => {});
    }, [attempts]);

    const weak = topics.filter((t) => t.isWeak);
    const average = attempts.length
        ? Math.round(attempts.reduce((sum, a) => sum + scoreAttempt(a).percent, 0) / attempts.length)
        : 0;

    return (
        <div>
            <h1>Welcome, {user.name}</h1>
            {loading && <p className="muted">Loading your results...</p>}
            {error && <p className="error">{error}</p>}

            <div className="grid">
                <div className="card"><div className="stat">{attempts.length}</div><p className="muted">Quizzes taken</p></div>
                <div className="card"><div className="stat">{average}%</div><p className="muted">Average score</p></div>
                <div className="card"><div className="stat">{weak.length}</div><p className="muted">Weak topics</p></div>
            </div>

            <div className="card">
                <h2>Your weak topics</h2>
                {weak.length === 0 ? (
                    <p className="muted">No weak topics yet. Take a few quizzes and they will show here.</p>
                ) : (
                    weak.map((t) => <TopicBar key={t.topic} {...t} />)
                )}
                <Link className="btn" to="/weak-topics">See all topics</Link>
            </div>

            <div className="row">
                <Link className="btn btn-primary" to="/new-quiz">Create a new quiz</Link>
                <Link className="btn" to="/history">View history</Link>
            </div>
        </div>
    );
}

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { scoreAttempt, computeTopicStats } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function StudentDashboard() {
    const { user } = useAuth();
    const { attempts } = useData();

    const topics = computeTopicStats(attempts);
    const weak = topics.filter((t) => t.isWeak);
    const average = attempts.length
        ? Math.round(attempts.reduce((sum, a) => sum + scoreAttempt(a).percent, 0) / attempts.length)
        : 0;

    return (
        <div>
            <h1>Welcome, {user.name}</h1>

            <div className="grid">
                <div className="card"><div className="stat">{attempts.length}</div><p className="muted">Quizzes taken</p></div>
                <div className="card"><div className="stat">{average}%</div><p className="muted">Average score</p></div>
                <div className="card"><div className="stat">{weak.length}</div><p className="muted">Weak topics</p></div>
            </div>

            <div className="card">
                <h2>Your weak topics</h2>
                {weak.length === 0 ? (
                    <p className="muted">No weak topics yet. Keep practising!</p>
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

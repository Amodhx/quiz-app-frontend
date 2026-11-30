import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { computeTopicStats, WEAK_THRESHOLD, MIN_ANSWERS } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function WeakTopics() {
    const { attempts } = useData();
    const topics = computeTopicStats(attempts);
    const weak = topics.filter((t) => t.isWeak);

    return (
        <div>
            <h1>Weak topics</h1>
            <p className="muted">
                A topic is weak when you scored under {WEAK_THRESHOLD}% and answered at least {MIN_ANSWERS} questions.
            </p>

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
        </div>
    );
}

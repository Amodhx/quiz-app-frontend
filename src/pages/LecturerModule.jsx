import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getClassTopicStats } from "../services/api";
import { MIN_CLASS_STUDENTS, WEAK_THRESHOLD } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function LecturerModule() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");
        getClassTopicStats(id)
            .then(setData)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error || !data) {
        return (
            <div className="card">
                <p className="error">{error || "Module not found."}</p>
                <Link to="/lecturer">Back to modules</Link>
            </div>
        );
    }

    // The server already hides topics with too few students and sorts the weakest first.
    const visible = data.topics.filter((t) => !t.hidden);
    const hidden = data.topics.filter((t) => t.hidden);

    return (
        <div>
            <Link to="/lecturer">Back to modules</Link>
            <h1>{data.module.name}</h1>
            <p className="muted">
                Class-wide results, anonymous. Weak = class average under {WEAK_THRESHOLD}%.
                Topics with fewer than {MIN_CLASS_STUDENTS} students are hidden for privacy.
            </p>

            <div className="card">
                <h2>Class weak topics</h2>
                {visible.length === 0 ? (
                    <p className="muted">Not enough data yet.</p>
                ) : (
                    visible.map((t) => (
                        <TopicBar
                            key={t.topic}
                            topic={t.topic}
                            percent={t.avgPercent}
                            isWeak={t.isWeak}
                            countLabel={`${t.students} students`}
                        />
                    ))
                )}
            </div>

            {hidden.length > 0 && (
                <div className="card">
                    <h3>Hidden topics</h3>
                    {hidden.map((t) => (
                        <p key={t.topic}>
                            {t.topic} <span className="badge badge-hidden">Fewer than {MIN_CLASS_STUDENTS} students</span>
                        </p>
                    ))}
                </div>
            )}
        </div>
    );
}

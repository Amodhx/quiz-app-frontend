import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import { getAttempt, reportQuestion } from "../services/api";
import { scoreAttempt, computeTopicStats } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function Result() {
    const { id } = useParams();
    const { attempts } = useData();
    const local = attempts.find((a) => a.id === id);

    const [fetched, setFetched] = useState(null);
    const [loading, setLoading] = useState(!local);
    const [error, setError] = useState("");
    const [reported, setReported] = useState({});

    // Not in memory (for example after a refresh): load it from the server.
    useEffect(() => {
        if (local) return;
        setLoading(true);
        getAttempt(id)
            .then(setFetched)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id, local]);

    const attempt = local || fetched;

    const handleReport = async (questionId) => {
        try {
            await reportQuestion(questionId);
            setReported((r) => ({ ...r, [questionId]: true }));
        } catch (err) {
            setError(err.message);
        }
    };

    if (!attempt) {
        return (
            <div className="card">
                <p>{loading ? "Loading..." : error || "Result not found."}</p>
                <Link className="btn" to="/history">Back to history</Link>
            </div>
        );
    }

    const score = scoreAttempt(attempt);
    const topics = computeTopicStats([attempt]);

    return (
        <div>
            <h1>Result: {attempt.title}</h1>

            <div className="card">
                <div className="stat">{score.percent}%</div>
                <p>You got {score.correct} out of {score.total} correct.</p>
            </div>

            <div className="card">
                <h2>Score by topic</h2>
                {topics.map((t) => (
                    <TopicBar key={t.topic} topic={t.topic} percent={t.percent} answered={t.answered} isWeak={false} />
                ))}
            </div>

            <h2>Review your answers</h2>
            {error && <p className="error">{error}</p>}
            {attempt.questions.map((q, i) => (
                <div className="card" key={q.id}>
                    <p className="muted">{q.topic}{q.selectedIndex === null ? " - not answered" : ""}</p>
                    <h3>{i + 1}. {q.text}</h3>
                    {q.options.map((option, oi) => {
                        let cls = "option";
                        if (oi === q.correctIndex) cls += " correct";
                        else if (oi === q.selectedIndex) cls += " wrong";
                        return <div key={oi} className={cls}>{option}</div>;
                    })}
                    <p><strong>Explanation:</strong> {q.explanation}</p>
                    <button className="btn" disabled={reported[q.id]} onClick={() => handleReport(q.id)}>
                        {reported[q.id] ? "Reported, thank you" : "Report this question"}
                    </button>
                </div>
            ))}

            <div className="row">
                <Link className="btn btn-primary" to="/new-quiz">Create another quiz</Link>
                <Link className="btn" to="/history">View history</Link>
            </div>
        </div>
    );
}

import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function Quiz() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { addAttempt } = useData();

    const quiz = state?.quiz;
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { questionId: selectedIndex }

    // If someone opens /quiz directly, send them back.
    if (!quiz) return <Navigate to="/new-quiz" replace />;

    const question = quiz.questions[index];
    const total = quiz.questions.length;
    const isLast = index === total - 1;
    const selected = answers[question.id];

    const choose = (optionIndex) => setAnswers({ ...answers, [question.id]: optionIndex });

    const finish = () => {
        const attempt = {
            id: "a" + Date.now(),
            date: new Date().toISOString().slice(0, 10),
            title: quiz.title,
            questions: quiz.questions.map((q) => ({ ...q, selectedIndex: answers[q.id] ?? null })),
        };
        addAttempt(attempt);
        navigate(`/result/${attempt.id}`, { replace: true });
    };

    return (
        <div className="card">
            <p className="muted">Question {index + 1} of {total} - {question.topic}</p>
            <div className="bar" style={{ marginBottom: 16 }}>
                <div className="bar-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
            </div>

            <h2>{question.text}</h2>
            {question.options.map((option, i) => (
                <button key={i} className={`option ${selected === i ? "selected" : ""}`} onClick={() => choose(i)}>
                    {option}
                </button>
            ))}

            <div className="row">
                <button className="btn" onClick={() => setIndex(index - 1)} disabled={index === 0}>Back</button>
                {isLast ? (
                    <button className="btn btn-primary" onClick={finish} disabled={selected === undefined}>Finish</button>
                ) : (
                    <button className="btn btn-primary" onClick={() => setIndex(index + 1)} disabled={selected === undefined}>Next</button>
                )}
            </div>
        </div>
    );
}

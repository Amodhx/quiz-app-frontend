import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { scoreAttempt } from "../utils/stats,js";

export default function History() {
    const { attempts, loading, error } = useData();

    return (
        <div>
            <h1>Results history</h1>

            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && attempts.length === 0 ? (
                <div className="card">
                    <p>No quizzes yet.</p>
                    <Link className="btn btn-primary" to="/new-quiz">Create a quiz</Link>
                </div>
            ) : (
                <div className="card">
                    <table>
                        <thead>
                        <tr><th>Date</th><th>Quiz</th><th>Score</th><th></th></tr>
                        </thead>
                        <tbody>
                        {attempts.map((a) => {
                            const s = scoreAttempt(a);
                            return (
                                <tr key={a.id}>
                                    <td>{a.date}</td>
                                    <td>{a.title}</td>
                                    <td>{s.correct}/{s.total} ({s.percent}%)</td>
                                    <td><Link to={`/result/${a.id}`}>View</Link></td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

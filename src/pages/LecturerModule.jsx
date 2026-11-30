import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getModules, getClassTopicStats } from "../services/api";
import { MIN_CLASS_STUDENTS, WEAK_THRESHOLD } from "../utils/stats,js";
import TopicBar from "../components/TopicBar";

export default function LecturerModule() {
    const { id } = useParams();
    const [moduleInfo, setModuleInfo] = useState(null);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([getModules(), getClassTopicStats(id)]).then(([mods, s]) => {
            setModuleInfo(mods.find((m) => m.id === id) || null);
            setStats(s);
            setLoading(false);
        });
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!moduleInfo) return <p>Module not found.</p>;

    // Privacy: only show topics answered by enough students. Lecturer never sees names.
    const visible = stats
        .filter((s) => s.students >= MIN_CLASS_STUDENTS)
        .sort((a, b) => a.avgPercent - b.avgPercent);
    const hidden = stats.filter((s) => s.students < MIN_CLASS_STUDENTS);

    return (
        <div>
            <Link to="/lecturer">Back to modules</Link>
            <h1>{moduleInfo.name}</h1>
            <p className="muted">
                Class-wide results, anonymous. Weak = class average under {WEAK_THRESHOLD}%.
                Topics with fewer than {MIN_CLASS_STUDENTS} students are hidden for privacy.
            </p>

            <div className="card">
                <h2>Class weak topics</h2>
                {visible.length === 0 ? (
                    <p className="muted">Not enough data yet.</p>
                ) : (
                    visible.map((s) => (
                        <TopicBar
                            key={s.topic}
                            topic={s.topic}
                            percent={s.avgPercent}
                            isWeak={s.avgPercent < WEAK_THRESHOLD}
                            countLabel={`${s.students} students`}
                        />
                    ))
                )}
            </div>

            {hidden.length > 0 && (
                <div className="card">
                    <h3>Hidden topics</h3>
                    {hidden.map((s) => (
                        <p key={s.topic}>
                            {s.topic} <span className="badge badge-hidden">Fewer than {MIN_CLASS_STUDENTS} students</span>
                        </p>
                    ))}
                </div>
            )}
        </div>
    );
}

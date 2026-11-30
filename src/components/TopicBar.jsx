export default function TopicBar({ topic, percent, answered, isWeak, countLabel }) {
    return (
        <div className="topic-row">
            <div className="row" style={{ justifyContent: "space-between" }}>
                <strong>{topic}</strong>
                <span className="row">
          <span className="muted">{countLabel ?? `${answered} answered`}</span>
                    {isWeak && <span className="badge badge-weak">Weak</span>}
                    <strong>{percent}%</strong>
        </span>
            </div>
            <div className="bar">
                <div className={`bar-fill ${isWeak ? "weak" : ""}`} style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}

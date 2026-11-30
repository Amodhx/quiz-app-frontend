import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const studentLinks = [
    ["/", "Dashboard"],
    ["/new-quiz", "New quiz"],
    ["/history", "History"],
    ["/weak-topics", "Weak topics"],
    ["/join-class", "Join class"],
];
const lecturerLinks = [["/lecturer", "My modules"]];

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    const links = user.role === "lecturer" ? lecturerLinks : studentLinks;
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="row">
                <span className="brand">AI Revision Assistant</span>
                {links.map(([to, label]) => (
                    <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
                        {label}
                    </NavLink>
                ))}
            </div>
            <div className="row">
                <span>{user.name} ({user.role})</span>
                <button className="btn" onClick={handleLogout}>Log out</button>
            </div>
        </nav>
    );
}

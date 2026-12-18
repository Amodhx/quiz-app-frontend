import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import NewQuiz from "./pages/NewQuiz";
import LecturerDashboard from "./pages/LecturerDashboard";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import History from "./pages/History";
import WeakTopics from "./pages/WeakTopics";
import JoinClass from "./pages/JoinClass";
import LecturerModule from "./pages/LecturerModule";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";

// "/" shows the student dashboard, or sends a lecturer to their own page.
function RoleHome() {
    const { user } = useAuth();
    if (user?.role === "lecturer") return <Navigate to="/lecturer" replace />;
    return <StudentDashboard />;
}

export default function App() {
    return (
        <>
            <Navbar />
            <div className="container">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<ProtectedRoute><RoleHome /></ProtectedRoute>} />
                    <Route path="/lecturer" element={<ProtectedRoute role="lecturer"><LecturerDashboard /></ProtectedRoute>} />
                    <Route path="/new-quiz" element={<ProtectedRoute role="student"><NewQuiz /></ProtectedRoute>} />
                    <Route path="/quiz" element={<ProtectedRoute role="student"><Quiz /></ProtectedRoute>} />
                    <Route path="/result/:id" element={<ProtectedRoute role="student"><Result /></ProtectedRoute>} />
                    <Route path="/history" element={<ProtectedRoute role="student"><History /></ProtectedRoute>} />
                    <Route path="/weak-topics" element={<ProtectedRoute role="student"><WeakTopics /></ProtectedRoute>} />
                    <Route path="/join-class" element={<ProtectedRoute role="student"><JoinClass /></ProtectedRoute>} />
                    <Route path="/lecturer/module/:id" element={<ProtectedRoute role="lecturer"><LecturerModule /></ProtectedRoute>} />
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </>
    );
}

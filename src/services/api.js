import { request } from "./http";

// ---- Auth ----
export const loginUser = (email, password) =>
    request("/auth/login", { method: "POST", body: { email, password } });

export const registerUser = (data) => request("/auth/register", { method: "POST", body: data });

export const getMe = () => request("/auth/me").then((d) => d.user);

// ---- Modules ----
export const getModules = () => request("/modules").then((d) => d.modules);

export const createModule = (name, topics = []) =>
    request("/modules", { method: "POST", body: { name, topics } }).then((d) => d.module);

export const joinClass = (code) =>
    request("/modules/join", { method: "POST", body: { code } }).then((d) => d.module);

export const leaveClass = (id) => request(`/modules/${id}/leave`, { method: "DELETE" });

// Returns { module: { id, name }, topics: [{ topic, students, hidden, avgPercent, isWeak }] }
export const getClassTopicStats = (moduleId) => request(`/modules/${moduleId}/topic-stats`);

// ---- Quizzes ----
export const generateQuiz = (notes, moduleId) =>
    request("/quizzes/generate", { method: "POST", body: { notes, moduleId: moduleId || undefined } }).then(
        (d) => d.quiz
    );

export const submitQuiz = (quizId, answers) =>
    request(`/quizzes/${quizId}/submit`, { method: "POST", body: { answers } }).then((d) => d.attempt);

// ---- Results and stats ----
export const getAttempts = () => request("/attempts").then((d) => d.attempts);

export const getAttempt = (id) => request(`/attempts/${id}`).then((d) => d.attempt);

export const getMyStats = (moduleId) =>
    request(`/stats/me${moduleId ? `?moduleId=${moduleId}` : ""}`).then((d) => d.topics);

export const reportQuestion = (id) => request(`/questions/${id}/report`, { method: "POST" });

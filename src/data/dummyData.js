// All dummy data for the frontend. Later this comes from the backend.

export const users = [
    { id: "s1", name: "Demo Student", email: "student@test.com", password: "1234", role: "student" },
    { id: "l1", name: "Demo Lecturer", email: "lecturer@test.com", password: "1234", role: "lecturer" },
];

export const modules = [
    { id: "m1", name: "Computing Fundamentals", classCode: "CF-2026", students: 24 },
    { id: "m2", name: "Web Development", classCode: "WD-2026", students: 18 },
];

// Class-wide results per topic (anonymous). Used by the lecturer view.
export const classTopicStats = {
    m1: [
        { topic: "Computer Networks", avgPercent: 48, students: 22 },
        { topic: "Databases", avgPercent: 72, students: 21 },
        { topic: "Software Testing", avgPercent: 39, students: 19 },
        { topic: "Operating Systems", avgPercent: 64, students: 3 },
    ],
    m2: [
        { topic: "HTML and CSS", avgPercent: 81, students: 17 },
        { topic: "JavaScript", avgPercent: 55, students: 16 },
        { topic: "React", avgPercent: 44, students: 9 },
        { topic: "APIs", avgPercent: 52, students: 4 },
    ],
};

// Dummy "AI generated" questions. correctIndex is the index of the right option.
export const questionBank = [
    {
        id: "n1", topic: "Computer Networks",
        text: "Which protocol is used to load web pages securely?",
        options: ["FTP", "HTTPS", "SMTP", "Telnet"], correctIndex: 1,
        explanation: "HTTPS encrypts the connection between the browser and the server.",
    },
    {
        id: "n2", topic: "Computer Networks",
        text: "What does an IP address identify?",
        options: ["A device on a network", "A website's colour theme", "A user's password", "A file type"], correctIndex: 0,
        explanation: "An IP address identifies a device on a network so data can be sent to it.",
    },
    {
        id: "n3", topic: "Computer Networks",
        text: "Which device forwards data between different networks?",
        options: ["Monitor", "Keyboard", "Router", "Webcam"], correctIndex: 2,
        explanation: "A router forwards packets between networks.",
    },
    {
        id: "d1", topic: "Databases",
        text: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Question Logic", "System Query Level", "Stored Quick List"], correctIndex: 0,
        explanation: "SQL means Structured Query Language. It is used to work with databases.",
    },
    {
        id: "d2", topic: "Databases",
        text: "What is a primary key?",
        options: ["The largest number in a table", "A column that uniquely identifies each row", "A password for the database", "A copy of the table"], correctIndex: 1,
        explanation: "A primary key uniquely identifies each row in a table.",
    },
    {
        id: "d3", topic: "Databases",
        text: "Which SQL command reads data from a table?",
        options: ["INSERT", "DELETE", "SELECT", "DROP"], correctIndex: 2,
        explanation: "SELECT reads data. INSERT adds, DELETE removes rows, DROP removes a table.",
    },
    {
        id: "t1", topic: "Software Testing",
        text: "What is the main goal of unit testing?",
        options: ["Test the whole system with real users", "Make the interface look better", "Speed up the database", "Test small parts of code in isolation"], correctIndex: 3,
        explanation: "Unit tests check small pieces of code, such as one function, on their own.",
    },
    {
        id: "t2", topic: "Software Testing",
        text: "What is a test case?",
        options: ["A bug report", "A set of inputs with expected results", "A type of computer case", "A project plan"], correctIndex: 1,
        explanation: "A test case lists the inputs and the result you expect.",
    },
    {
        id: "t3", topic: "Software Testing",
        text: "When should you run regression tests?",
        options: ["Only on the first day", "Never", "After changes, to check old features still work", "Only before deleting the project"], correctIndex: 2,
        explanation: "Regression tests check that old features still work after a change.",
    },
];

// Helper to build a past attempt from a list of [questionId, selectedIndex].
function makeAttempt(id, date, title, picks) {
    const questions = picks.map(([qid, selectedIndex]) => {
        const q = questionBank.find((x) => x.id === qid);
        return { ...q, selectedIndex };
    });
    return { id, date, title, questions };
}

// Past attempts for the demo student (newest first).
// Result: Networks 50% (weak), Software Testing 33% (weak), Databases 75% (ok).
export const initialAttempts = [
    makeAttempt("a2", "2026-10-31", "Testing basics", [
        ["t1", 0], ["t2", 1], ["t3", 0], ["n1", 3], ["d2", 1],
    ]),
    makeAttempt("a1", "2026-10-29", "Networks and databases", [
        ["n1", 1], ["n2", 0], ["n3", 0], ["d1", 0], ["d2", 0], ["d3", 2],
    ]),
];

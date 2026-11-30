import { users, questionBank, modules, classTopicStats } from "../data/dummyData";

// Pretend the network is slow, so loading states can be tested.
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginUser(email, password) {
  await delay(400);
  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) throw new Error("Invalid email or password");
  const { password: _removed, ...safeUser } = found;
  return safeUser;
}

// Dummy: always returns the same sample questions. Later: AI generates them from the notes.
export async function generateQuiz(notes) {
  await delay(1200);
  if (notes.trim().length < 30) {
    throw new Error("Please paste at least 30 characters of notes.");
  }
  const questions = questionBank.map((q) => ({ ...q, selectedIndex: null }));
  return { id: "q" + Date.now(), title: notes.trim().slice(0, 40) + "...", questions };
}

export async function getModules() {
  await delay(300);
  return [...modules];
}

export async function createModule(name) {
  await delay(300);
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .join("");
  const code = `${initials}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newModule = { id: "m" + Date.now(), name, classCode: code, students: 0 };
  modules.push(newModule); // dummy only: lives in memory until page refresh
  return newModule;
}

export async function getClassTopicStats(moduleId) {
  await delay(400);
  return classTopicStats[moduleId] || [];
}

export async function joinClass(code) {
  await delay(400);
  const found = modules.find((m) => m.classCode.toLowerCase() === code.trim().toLowerCase());
  if (!found) throw new Error("Class code not found");
  return found;
}

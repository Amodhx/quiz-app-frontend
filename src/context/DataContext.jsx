import { createContext, useContext, useEffect, useState } from "react";
import { initialAttempts } from "../data/dummyData";

const DataContext = createContext(null);

export function DataProvider({ children }) {
    const [attempts, setAttempts] = useState(() => {
        const saved = localStorage.getItem("attempts");
        return saved ? JSON.parse(saved) : initialAttempts;
    });

    useEffect(() => {
        localStorage.setItem("attempts", JSON.stringify(attempts));
    }, [attempts]);

    const addAttempt = (attempt) => setAttempts((prev) => [attempt, ...prev]);
    const resetData = () => setAttempts(initialAttempts);

    return (
        <DataContext.Provider value={{ attempts, addAttempt, resetData }}>
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => useContext(DataContext);

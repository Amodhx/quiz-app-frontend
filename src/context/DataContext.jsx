import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { getAttempts } from "../services/api";

const DataContext = createContext(null);

export function DataProvider({ children }) {
    const { user } = useAuth();
    const [attempts, setAttempts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const refreshAttempts = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            setAttempts(await getAttempts());
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Load the student's attempts after login. Clear them for other users.
    useEffect(() => {
        if (user?.role === "student") refreshAttempts();
        else setAttempts([]);
    }, [user, refreshAttempts]);

    const addAttempt = (attempt) => setAttempts((prev) => [attempt, ...prev]);

    return (
        <DataContext.Provider value={{ attempts, loading, error, refreshAttempts, addAttempt }}>
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => useContext(DataContext);

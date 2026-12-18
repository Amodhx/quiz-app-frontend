import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { loginUser, registerUser, getMe } from "../services/api";
import { getToken, setToken, setUnauthorizedHandler } from "../services/http";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    // true while we check a saved token with the server
    const [loading, setLoading] = useState(Boolean(getToken()));

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
    }, []);

    // If the server says the token is invalid, log out.
    useEffect(() => {
        setUnauthorizedHandler(logout);
    }, [logout]);

    // On page load: restore the session from the saved token.
    useEffect(() => {
        if (!getToken()) return;
        getMe()
            .then(setUser)
            .catch((err) => {
                if (err.status === 401) setToken(null);
            })
            .finally(() => setLoading(false));
    }, []);

    const saveSession = ({ token, user: loggedIn }) => {
        setToken(token);
        setUser(loggedIn);
        return loggedIn;
    };

    const login = async (email, password) => saveSession(await loginUser(email, password));
    const register = async (data) => saveSession(await registerUser(data));

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

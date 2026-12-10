import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import client, { tokenStore } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const loadUser = async (token) => {
        tokenStore.set(token);
        const { data } = await client.get('/auth/me');
        setUser(data);
        return data;
    }

    const register = async (form) => {
        const { data } = await client.post('/auth/register', form);
        return loadUser(data.token);
    };

    const login = async (email, password) => {
        const { data } = await client.post('/auth/login', { email, password });
        return loadUser(data.token);
    }

    const logout = async () => {
        await client.post('/auth/logout');
        tokenStore.clear();
        setUser(null);
    }

    const refreshUser = useCallback(async () => {
        const { data } = await client.get('/auth/me');
        setUser(data);
        return data;
    }, []);

    return (
        <AuthContext.Provider value={{ register, login, user, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
}

export const homePathFor = (user) => (user?.role === 'provider' ? '/provider' : '/providers');
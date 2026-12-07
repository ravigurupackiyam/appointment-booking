import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import client, { tokenStore } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const register = async (form) => {
        
        const { data } = await client.post('/auth/register', form);
        console.log(data);
    };

    return (
        <AuthContext.Provider value={{register}}>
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
import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user] = useState<User | null>({
        _id: '65f0a1b2c3d4e5f600000000',
        name: 'DevBoard User',
        email: 'user@devboard.local',
        token: 'mock-token'
    });
    const [isLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Auth bypassed
    }, []);

    const login = async () => {
        // Auth bypassed
    };

    const register = async () => {
        // Auth bypassed
    };

    const logout = () => {
        // Auth bypassed
    };

    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{ user, isLoading, error, login, register, logout, clearError }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

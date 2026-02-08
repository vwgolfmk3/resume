import React, { useState } from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PasswordGateProps {
    children: React.ReactNode;
}

const PasswordGate: React.FC<PasswordGateProps> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    // Hardcoded password for client-side gate (Not secure for sensitive data, but good for simple access control)
    const CORRECT_PASSWORD = import.meta.env.VITE_SITE_PASSWORD || 'hireme';

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === CORRECT_PASSWORD) {
            setIsAuthenticated(true);
            setError(false);
        } else {
            setError(true);
        }
    };

    if (isAuthenticated) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-800"
            >
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                        <Lock className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-2">
                    Password Protected
                </h2>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
                    Please enter the password to view this resume.
                </p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError(false);
                            }}
                            placeholder="Enter password"
                            className={`w-full px-4 py-3 rounded-xl border ${error
                                    ? 'border-red-500 focus:ring-red-500/20'
                                    : 'border-gray-200 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
                                } bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-4 transition-all`}
                            autoFocus
                        />
                        {error && (
                            <p className="text-red-500 text-sm mt-2 ml-1">
                                Incorrect password. Please try again.
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                    >
                        Access Resume
                        <ArrowRight size={18} />
                    </button>
                </form>

                <p className="text-xs text-center text-gray-400 mt-6">
                    Hint: The password is <strong>hireme</strong>
                </p>
            </motion.div>
        </div>
    );
};

export default PasswordGate;

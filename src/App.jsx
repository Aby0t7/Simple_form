import React, { useState, useCallback } from 'react';
import { LogIn, Mail, Lock, CheckCircle, RotateCw } from 'lucide-react';

// --- STYLES AND CONSTANTS ---
const API_URL = "http://localhost:3000/api/register"; // Change this to your actual Node.js endpoint!

// Utility to simulate a secure hash on the client side for demonstration purposes only.
// The actual hashing MUST happen on the server (Node.js) using 'bcrypt'.
const mockHash = (password) => {
    const salt = Array.from({ length: 10 }, () => Math.random().toString(36)[2]).join('');
    // Mocking the format of a bcrypt hash for display
    return `$2b$10$${salt}$${btoa(password).substring(0, 30)}...`;
};

// --- COMPONENTS ---

/**
 * Renders the initial registration form view.
 */
const RegistrationForm = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = useCallback((e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!formData.username || !formData.email || !formData.password) {
            setError('All fields are required.');
            return;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center">Create Your Account</h2>

            {/* Username Input */}
            <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 flex items-center mb-1">
                    <LogIn className="w-4 h-4 mr-2 text-indigo-500" /> Username
                </label>
                <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                    placeholder="Choose a username"
                    disabled={isLoading}
                />
            </div>

            {/* Email Input */}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 flex items-center mb-1">
                    <Mail className="w-4 h-4 mr-2 text-indigo-500" /> Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                    placeholder="you@example.com"
                    disabled={isLoading}
                />
            </div>

            {/* Password Input */}
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 flex items-center mb-1">
                    <Lock className="w-4 h-4 mr-2 text-indigo-500" /> Password
                </label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                    placeholder="Minimum 6 characters"
                    disabled={isLoading}
                />
            </div>

            {/* Error Message */}
            {error && (
                <div className="p-3 text-sm font-medium text-red-700 bg-red-100 rounded-lg border border-red-300">
                    {error}
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <>
                        <RotateCw className="w-5 h-5 mr-2 animate-spin" />
                        Registering...
                    </>
                ) : (
                    'Register'
                )}
            </button>
        </form>
    );
};

/**
 * Renders the success view after registration.
 */
const WelcomeScreen = ({ username, hashedPassword, onReset }) => (
    <div className="text-center p-8 bg-white rounded-xl shadow-2xl space-y-8">
        <CheckCircle className="w-16 h-16 mx-auto text-green-500 animate-bounce" />
        <h1 className="text-4xl font-extrabold text-gray-900">Welcome, {username}!</h1>
        <p className="text-xl text-gray-600">Your account has been successfully registered.</p>
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Securely Stored Password Hash:</h3>
            <code className="block text-xs md:text-sm text-indigo-800 break-all p-3 bg-gray-100 rounded-md select-all">
                {hashedPassword}
            </code>
            <p className="mt-3 text-xs text-gray-500">
                This is the secure, one-way hash stored in the database. The original password cannot be recovered from this value.
            </p>
        </div>
        <button
            onClick={onReset}
            className="mt-6 w-full py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
        >
            Go Back to Form
        </button>
    </div>
);


/**
 * Main application component managing state and views.
 */
const App = () => {
    const [step, setStep] = useState('form'); // 'form' or 'welcome'
    const [isLoading, setIsLoading] = useState(false);
    const [registeredUser, setRegisteredUser] = useState(null);

    // This function simulates the API call to your Node.js backend
    const handleRegistration = async (formData) => {
        setIsLoading(true);
        console.log("Attempting to register user with data:", formData);

        try {
            // --- SIMULATION OF BACKEND PROCESS ---
            await new Promise(r => setTimeout(r, 1500)); // Simulate network latency
            const hashedPassword = mockHash(formData.password);

            // Assuming registration was successful, save user details and move to welcome screen
            setRegisteredUser({
                username: formData.username,
                hashedPassword: hashedPassword
            });
            setStep('welcome');

            // --- ACTUAL API CALL (Uncomment and replace with your actual endpoint) ---
            /*
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok) {
                setRegisteredUser({
                    username: formData.username,
                    // In a real app, the server might return the hash for display, or just success.
                    // For this example, we mock it.
                    hashedPassword: mockHash(formData.password) 
                });
                setStep('welcome');
            } else {
                console.error("Registration failed:", result.message);
                // Handle server-side errors (e.g., email already exists)
            }
            */

        } catch (error) {
            console.error('Network or mock error during registration:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const resetApp = () => {
        setStep('form');
        setRegisteredUser(null);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white p-8 md:p-10 rounded-xl shadow-2xl transform transition duration-500 hover:shadow-3xl">
                    {step === 'form' && (
                        <RegistrationForm onSubmit={handleRegistration} isLoading={isLoading} />
                    )}
                    {step === 'welcome' && registeredUser && (
                        <WelcomeScreen
                            username={registeredUser.username}
                            hashedPassword={registeredUser.hashedPassword}
                            onReset={resetApp}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MdEmail } from "react-icons/md";

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const trimmed = email.trim();

        if (!trimmed) {
            setError('Email is required');
            return;
        }

        if (!emailRegex.test(trimmed)) {
            setError('Invalid email address');
            return;
        }

        setError('');
        console.log('Email submitted:', trimmed);
        // call backend here
    };

    return (
        <div className="w-full min-h-screen bg-gray-100">
            {/* Header */}
            <div className="w-full bg-[#a3f39f] h-[100px] flex items-center justify-center">
                <h1 className="text-2xl font-bold text-black">Welcome to OneConnect</h1>
            </div>
           

            {/* Logo */}
      <img
        src="oneconnect.png"      
        alt="OneConnect Logo"
        className="w-80 mx-auto h-auto mt-16"
      />
            {/* Form */}
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-md mx-auto p-8 bg-white rounded-lg shadow-md "
            >
                <h1 className="text-2xl mb-4 text-center font-semibold">
                    Reset Your Password
                </h1>

                
                {/* Input with Icon */}
                <div className={`flex items-center border rounded-md px-3 py-2 ${error ? 'border-red-400' : 'border-gray-300 '}`}>
                    <MdEmail className="text-gray-600 text-xl mr-2" />
                    <input
                        // keep type="email" if you want mobile email keyboard; browser validation is disabled by noValidate
                        type="email"
                        placeholder="Email "
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            // hide error as soon as user starts typing again
                            if (error) setError('');
                        }}
                        className="flex-1 bg-transparent outline-none font-sans text-gray-700"
                    />
                </div>

                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

                <button
                    type="submit"
                    disabled={!email.trim()}
                    className={`w-full h-12 mt-6 rounded-md font-bold transition-colors duration-200
                        ${email.trim()
                            ? 'bg-[#a3f39f] text-black cursor-pointer'
                            : 'bg-[#c8ffc6] text-[#b3b3b3] cursor-not-allowed'}`}
                >
                    Reset Password
                </button>

                <Link href="/">
                    <h1 className="text-2xl font-bold text-center mt-9 cursor-pointer">
                        <span className="underline decoration-black">Lo</span>
                        <span className="no-underline">g</span>
                        <span className="underline decoration-black">in</span>
                    </h1>
                </Link>
            </form>
        </div>
    );
}



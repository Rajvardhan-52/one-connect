


// src/app/page.tsx
'use client';

import React, { useState } from 'react';
import { MdEmail } from "react-icons/md";
import { IoIosLock } from "react-icons/io";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

type LoginInputs = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const {
    register: registerLogin,
    handleSubmit,
    formState: { errors: errorsLogin },
    watch,
  } = useForm<LoginInputs>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showErrorsOnSubmit, setShowErrorsOnSubmit] = useState(false);
  const [loading, setLoading] = useState(false);

  const watchedEmail = watch('email');
  const watchedPassword = watch('password');
  const router = useRouter();

  const onValid = async (data: LoginInputs) => {
    setShowErrorsOnSubmit(false);
    setLoading(true);

    try {
      
      // BACKEND PLUGPOINT 
    
      // This call posts credentials to your backend. Your backend should
      // return a JSON like:
      // { success: true, token?: string, roles?: string[], message?: string }
      // or on failure:
      // { success: false, message: 'Invalid credentials' }
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        // ❌ Invalid credentials or server error: show SweetAlert with backend message
        await Swal.fire({
          icon: 'error',
          title: 'Login failed',
          text: json?.message || 'Login failed. Please check credentials.',
          confirmButtonColor: '#a3f39f',
        });
        return;
      }

      
      if (json.token) {
        
        localStorage.setItem('token', json.token);
      }

      
      // BACKEND PLUGPOINT 
      
      // Expect backend to return roles array OR, if you prefer, make a separate
      // call to fetch session/roles after login. We handle whichever you provide.
      const roles: string[] = Array.isArray(json.roles) ? json.roles : [];

     
      // ROLE DETECTION (FRONTEND)
     
      // const roleRedirectMap = { Admin: '/admin', Manager: '/manager', User: '/home' };
      const roleRedirectMap: Record<string, string> = {
        // TODO: set real role names and target routes
        
        // Admin: '/admin',
        // Manager: '/manager',
        // Member: '/member',
      };


      const matchedRole = roles.find((r) => !!roleRedirectMap[r]);

      setLoading(false);

      if (matchedRole) {
       
        return router.push(roleRedirectMap[matchedRole]);
      }

      // If backend returned roles but none matched the frontend map,
      // or no roles provided: fallback to a default dashboard path.
      //  change '/dashboard' to any default landing page.
      return router.push('/dashboard');
    } catch (err) {
      console.error('Login error', err);
      await Swal.fire({
        icon: 'error',
        title: 'Network error',
        text: 'Network error. Please try again.',
        confirmButtonColor: '#a3f39f',
      });
    } finally {
      setLoading(false);
    }
  };

  const onInvalid = () => {
    setShowErrorsOnSubmit(true);
  };

  const hideErrors = () => {
    if (showErrorsOnSubmit) setShowErrorsOnSubmit(false);
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center">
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

      {/* Login Box */}
      <div className="flex flex-col items-center justify-center w-full">
        <div className="w-full max-w-sm p-6 bg-white rounded shadow">
          <div className="mb-5 font-bold text-xl text-center">Sign in to your account</div>

          <form onSubmit={handleSubmit(onValid, onInvalid)} noValidate>
            {/* Email */}
            <div className="mb-4">
              <div className="flex items-center border rounded-lg border-gray-300 focus-within:border-blue-500 px-3 py-2">
                <MdEmail className="text-gray-600 text-xl mr-2" />
                <input
                  id="email-login"
                  aria-label="Email address"
                  placeholder="Email "
                  {...registerLogin('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Invalid email address',
                    },
                    onChange: hideErrors,
                  })}
                  className="flex-1 bg-transparent outline-none font-sans text-gray-700"
                />
              </div>
              {showErrorsOnSubmit && errorsLogin.email && (
                <p className="text-red-500 text-xs mt-1">{errorsLogin.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4">
              <div className="flex items-center border rounded-lg border-gray-300 focus-within:border-blue-500 px-3 py-2">
                <IoIosLock className="text-gray-600 text-xl mr-2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password-login"
                  aria-label="Password"
                  placeholder="Password"
                  {...registerLogin('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                    onChange: hideErrors,
                  })}
                  className="flex-1 bg-transparent outline-none font-sans text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-gray-600 ml-2"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>

              {showErrorsOnSubmit && errorsLogin.password && (
                <p className="text-red-500 text-xs mt-1">{errorsLogin.password.message}</p>
              )}

              <div className="mt-2 text-right">
                <Link href="/forgotpassword" className="text-sm font-bold hover:underline text-black">
                  Forgot Password ?
                </Link>
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={!watchedEmail?.trim() || !watchedPassword?.trim() || loading}
              className={`w-full h-12 rounded-md font-bold text-lg transition-colors duration-300 ${
                watchedEmail?.trim() && watchedPassword?.trim()
                  ? 'bg-[#a3f39f] text-black'
                  : 'bg-[#c8ffc6] text-[#b3b3b3]'
              } ${loading ? 'opacity-70' : ''}`}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

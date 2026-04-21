import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Login = () => {
  const { login: authLogin } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (data) => {
    setErrorMsg('');
    const result = await authLogin(data);
    if (!result.success) {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark-red py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-brand-dark-red/80 backdrop-blur-xl p-10 rounded-3xl border border-brand-grey-orange/20 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-gradient-to-tr from-brand-deep-red to-red-600 rounded-2xl shadow-lg mb-6 flex items-center justify-center">
            <svg className="w-8 h-8 text-brand-stone" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z" />
            </svg>
          </div>
          <h2 className="text-4xl font-extrabold text-brand-stone tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-brand-stone/60 font-medium">Please enter your details to sign in</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {errorMsg && (
            <div className="text-red-400 bg-red-900/40 p-4 rounded-xl border border-brand-deep-red text-sm text-center">
              {errorMsg}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input 
                id="email" 
                type="email" 
                {...register("email", { 
                  required: "Email is required",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email format" }
                })}
                className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                placeholder="Email address" />
              {errors.email && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.email.message}</span>}
            </div>

            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input 
                id="password" 
                type="password" 
                {...register("password", { required: "Password is required" })}
                className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                placeholder="Password" />
              {errors.password && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.password.message}</span>}
            </div>
          </div>

          <div className="flex items-center justify-end">
            <div className="text-sm">
              <a href="#" className="font-medium text-brand-grey-orange hover:text-white transition-colors">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-brand-stone bg-brand-deep-red hover:bg-[#7e0a14] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark-red focus:ring-brand-deep-red transition-all disabled:opacity-50 disabled:scale-[0.98] active:scale-[0.98] shadow-lg shadow-brand-deep-red/30"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          <div className="text-sm text-center text-brand-stone/70 pt-4">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-brand-grey-orange hover:text-white transition-colors">
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

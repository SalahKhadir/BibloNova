import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { LuBookOpen } from 'react-icons/lu';

const Auth = ({ initialIsLogin = true }) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const { login: authLogin, register: authRegister } = useAuth();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [errorMsg, setErrorMsg] = useState('');

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrorMsg('');
    reset();
  };

  const onSubmit = async (data) => {
    setErrorMsg('');

    if (isLogin) {
      const result = await authLogin({ email: data.email, password: data.password });
      if (!result.success) setErrorMsg(result.message);
    } else {
      const result = await authRegister(data);
      if (!result.success) setErrorMsg(result.message);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#1a0a0a] font-sans selection:bg-red-900 selection:text-white">
      {/* subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: "radial-gradient(40rem 24rem at 50% 0%, rgba(128,0,32,0.3), transparent 70%)",
        }}
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-xl tracking-tight text-white font-bold">
            Biblio<span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-[#ff4d4d]">Nova</span>
          </span>
        </Link>
        <Link
          to="/"
          className="text-sm text-gray-400 hover:text-white transition"
        >
          ← Back to home
        </Link>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-md flex-col px-6 pb-20 pt-8 mt-10">

        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-bold text-white tracking-tight">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p className="mt-2 text-sm text-gray-400 font-medium">
            {isLogin ? 'Please enter your details to sign in' : 'Join BiblioNova to get started'}
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {errorMsg && (
            <div className="text-red-400 bg-red-900/40 p-4 rounded-xl border border-[#800020] text-sm text-center">
              {errorMsg}
            </div>
          )}

          <div className="space-y-4">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="sr-only">First Name</label>
                  <input
                    id="firstName"
                    {...register("firstName", { required: "First name is required" })}
                    className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all"
                    placeholder="First Name" />
                  {errors.firstName && <span className="text-xs text-[#ff4d4d] font-medium mt-1 ml-2">{errors.firstName.message}</span>}
                </div>

                <div>
                  <label htmlFor="lastName" className="sr-only">Last Name</label>
                  <input
                    id="lastName"
                    {...register("lastName", { required: "Last name is required" })}
                    className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all"
                    placeholder="Last Name" />
                  {errors.lastName && <span className="text-xs text-[#ff4d4d] font-medium mt-1 ml-2">{errors.lastName.message}</span>}
                </div>
              </div>
            )}

            {!isLogin && (
              <div>
                <label htmlFor="username" className="sr-only">Username</label>
                <input
                  id="username"
                  {...register("username", {
                    required: "Username is required",
                    minLength: { value: 3, message: "Minimum length is 3" }
                  })}
                  className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all"
                  placeholder="Username" />
                {errors.username && <span className="text-xs text-[#ff4d4d] font-medium mt-1 ml-2">{errors.username.message}</span>}
              </div>
            )}

            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email format" }
                })}
                className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all"
                placeholder="Email address" />
              {errors.email && <span className="text-xs text-[#ff4d4d] font-medium mt-1 ml-2">{errors.email.message}</span>}
            </div>

            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: !isLogin ? { value: 6, message: "Minimum length is 6" } : undefined
                })}
                className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all"
                placeholder="Password" />
              {errors.password && <span className="text-xs text-[#ff4d4d] font-medium mt-1 ml-2">{errors.password.message}</span>}
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="bio" className="sr-only">Bio</label>
                <textarea
                  id="bio"
                  {...register("bio")}
                  className="appearance-none rounded-xl block w-full px-5 py-4 border border-white/10 bg-[#111111]/80 text-white placeholder-gray-500 outline-none focus:border-[#ff4d4d]/50 focus:ring-1 focus:ring-[#ff4d4d]/50 transition-all min-h-[100px] resize-none"
                  placeholder="Tell us about yourself (Optional)" />
              </div>
            )}
          </div>

          {isLogin && (
            <div className="flex items-center justify-end">
              <div className="text-sm">
                <a href="#" className="font-medium text-[#ff4d4d] hover:text-white transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-[#800020] to-[#b3002d] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] focus:ring-[#ff4d4d] transition-all disabled:opacity-50 disabled:scale-[0.98] active:scale-[0.98] shadow-[0_0_20px_rgba(128,0,32,0.3)] hover:shadow-[0_0_30px_rgba(128,0,32,0.5)]"
            >
              {isSubmitting
                ? (isLogin ? 'Signing in...' : 'Creating account...')
                : (isLogin ? 'Sign in' : 'Create account')}
            </button>
          </div>

          <div className="text-sm text-center text-gray-400 pt-4">
            <button
              type="button"
              onClick={toggleMode}
              className="font-medium text-[#ff4d4d] hover:text-white transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </form>

        <p className="mt-12 text-center text-[11px] uppercase tracking-[0.2em] text-gray-500">
          A sanctuary for modern readers
        </p>
      </section>
    </main>
  );
};

export default Auth;

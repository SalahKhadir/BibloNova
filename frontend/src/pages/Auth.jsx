import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';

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
    <div className="min-h-screen bg-brand-dark-red flex flex-col font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-brand-dark-red/80 backdrop-blur-xl p-10 rounded-3xl border border-brand-grey-orange/20 shadow-2xl relative overflow-hidden">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-deep-red rounded-full opacity-20 blur-2xl pointer-events-none"></div>

          <div className="text-center relative z-10">
            <h2 className="text-4xl font-extrabold text-brand-stone tracking-tight">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="mt-2 text-sm text-brand-stone/60 font-medium">
              {isLogin ? 'Please enter your details to sign in' : 'Join BibloNova to get started'}
            </p>
          </div>

          <form className="mt-8 space-y-5 relative z-10" onSubmit={handleSubmit(onSubmit)}>
            {errorMsg && (
              <div className="text-red-400 bg-red-900/40 p-4 rounded-xl border border-brand-deep-red text-sm text-center">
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
                      className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                      placeholder="First Name" />
                    {errors.firstName && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.firstName.message}</span>}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="sr-only">Last Name</label>
                    <input 
                      id="lastName" 
                      {...register("lastName", { required: "Last name is required" })}
                      className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                      placeholder="Last Name" />
                    {errors.lastName && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.lastName.message}</span>}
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
                    className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                    placeholder="Username" />
                  {errors.username && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.username.message}</span>}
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
                  className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                  placeholder="Email address" />
                {errors.email && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.email.message}</span>}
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
                  className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                  placeholder="Password" />
                {errors.password && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-2">{errors.password.message}</span>}
              </div>

              {!isLogin && (
                <div>
                  <label htmlFor="bio" className="sr-only">Bio</label>
                  <textarea 
                    id="bio" 
                    {...register("bio")}
                    className="appearance-none rounded-xl block w-full px-5 py-4 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all min-h-[100px] resize-none" 
                    placeholder="Tell us about yourself (Optional)" />
                </div>
              )}
            </div>

            {isLogin && (
              <div className="flex items-center justify-end">
                <div className="text-sm">
                  <a href="#" className="font-medium text-brand-grey-orange hover:text-white transition-colors">
                    Forgot password?
                  </a>
                </div>
              </div>
            )}

            <div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-brand-stone bg-brand-deep-red hover:bg-[#7e0a14] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark-red focus:ring-brand-deep-red transition-all disabled:opacity-50 disabled:scale-[0.98] active:scale-[0.98] shadow-lg shadow-brand-deep-red/30"
              >
                {isSubmitting 
                  ? (isLogin ? 'Signing in...' : 'Creating account...') 
                  : (isLogin ? 'Sign in' : 'Create account')}
              </button>
            </div>

            <div className="text-sm text-center text-brand-stone/70 pt-4">
              <button
                type="button"
                onClick={toggleMode}
                className="font-medium text-brand-grey-orange hover:text-white transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;

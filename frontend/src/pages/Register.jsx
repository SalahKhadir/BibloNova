import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Register = () => {
  const { register: authRegister } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (data) => {
    setErrorMsg('');
    const result = await authRegister(data);
    if (!result.success) {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark-red flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-brand-dark-red/80 backdrop-blur-xl p-8 rounded-3xl border border-brand-grey-orange/20 shadow-2xl">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-brand-stone tracking-tight">Create your account</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {errorMsg && (
            <div className="text-red-400 bg-red-900/40 p-3 rounded-xl border border-brand-deep-red text-sm text-center">
              {errorMsg}
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label 
                htmlFor="firstName" 
                className="sr-only">First Name</label>
              <input 
                id="firstName" 
                {...register("firstName", { required: "First name is required" })}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                placeholder="First Name" />
              {errors.firstName && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-1">{errors.firstName.message}</span>}
            </div>

            <div>
              <label 
                htmlFor="lastName" 
                className="sr-only">Last Name</label>
              <input 
                id="lastName" 
                {...register("lastName", { required: "Last name is required" })}
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
                placeholder="Last Name" />
              {errors.lastName && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-1">{errors.lastName.message}</span>}
            </div>
          </div>

          <div>
            <label htmlFor="username" className="sr-only">Username</label>
            <input 
              id="username" 
              {...register("username", { 
                required: "Username is required",
                minLength: { value: 3, message: "Minimum length is 3" }
              })}
              className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
              placeholder="Username" />
            {errors.username && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-1">{errors.username.message}</span>}
          </div>

          <div>
            <label htmlFor="email" className="sr-only">Email address</label>
            <input 
              id="email" 
              type="email" 
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" }
              })}
              className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
              placeholder="Email address" />
            {errors.email && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-1">{errors.email.message}</span>}
          </div>

          <div>
            <label htmlFor="password" className="sr-only">Password</label>
            <input 
              id="password" 
              type="password" 
              {...register("password", { 
                required: "Password is required",
                minLength: { value: 6, message: "Minimum length is 6" }
              })}
              className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
              placeholder="Password" />
            {errors.password && <span className="text-xs text-brand-deep-red font-medium mt-1 ml-1">{errors.password.message}</span>}
          </div>

          <div>
            <label htmlFor="profilePictureUrl" className="sr-only">Profile Picture URL</label>
            <input 
              id="profilePictureUrl" 
              {...register("profilePictureUrl")}
              className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all" 
              placeholder="Profile Picture URL (Optional)" />
          </div>

          <div>
            <label htmlFor="bio" className="sr-only">Bio</label>
            <textarea 
              id="bio" 
              {...register("bio")}
              className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-brand-grey-orange/30 bg-black/20 text-brand-stone placeholder-brand-stone/40 outline-none focus:border-brand-grey-orange focus:ring-1 focus:ring-brand-grey-orange transition-all min-h-[100px] resize-none" 
              placeholder="Tell us about yourself (Optional)" />
          </div>

          <div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-brand-stone bg-brand-deep-red hover:bg-[#7e0a14] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark-red focus:ring-brand-deep-red transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </div>
          
          <div className="text-sm text-center text-brand-stone/70">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-grey-orange hover:text-white transition-colors">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;

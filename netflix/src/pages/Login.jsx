import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { user, login, signup, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = isSignIn 
      ? await login(email, password)
      : await signup(name, email, password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/');
  };

  return (
    <div className="relative h-screen w-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-0758418ff3a5/cde9412f-9174-4b5c-a576-96a9821a3ea3/IN-en-20220502-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Navbar Logo */}
      <div className="absolute top-0 left-0 p-8 z-20">
        <h1 className="text-red-600 text-4xl font-bold tracking-tighter">NETFLIX</h1>
      </div>

      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="bg-black/80 p-8 lg:p-16 rounded-lg w-full max-w-md shadow-2xl">
          <h2 className="text-white text-3xl font-bold mb-8">
            {isSignIn ? 'Sign In' : 'Sign Up'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-orange-600 text-white p-3 rounded text-sm font-medium">
                {error}
              </div>
            )}

            {!isSignIn && (
              <input 
                type="text" 
                placeholder="Full Name"
                className="w-full bg-zinc-800 text-white rounded p-4 outline-none focus:ring-2 focus:ring-red-600 transition-all border-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input 
              type="email" 
              placeholder="Email address"
              className="w-full bg-zinc-800 text-white rounded p-4 outline-none focus:ring-2 focus:ring-red-600 transition-all border-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              type="password" 
              placeholder="Password"
              className="w-full bg-zinc-800 text-white rounded p-4 outline-none focus:ring-2 focus:ring-red-600 transition-all border-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 text-white font-bold py-4 rounded hover:bg-red-700 transition-colors disabled:bg-red-800 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : (isSignIn ? 'Sign In' : 'Sign Up')}
            </button>

            <div className="flex items-center justify-between text-zinc-400 text-sm py-4">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 accent-zinc-500" />
                Remember me
              </label>
              <a href="#" className="hover:underline">Need help?</a>
            </div>
          </form>

          <div className="pt-4 space-y-4">
            <button 
              onClick={handleGuestLogin}
              className="w-full border border-zinc-500 text-white font-bold py-3 rounded hover:bg-white/10 transition-colors"
            >
              Continue as Guest
            </button>
            
            <p className="text-zinc-500">
              {isSignIn ? 'New to Netflix?' : 'Already have an account?'} {' '}
              <span 
                className="text-white cursor-pointer hover:underline"
                onClick={() => setIsSignIn(!isSignIn)}
              >
                {isSignIn ? 'Sign up now.' : 'Login now.'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

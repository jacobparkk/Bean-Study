'use client';

import { useRouter } from 'next/navigation';
import { useSession, signIn } from 'next-auth/react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/locations');
    }
  }, [status, router]);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
  setIsLoading(true);
  if (!username.trim() || !password.trim()) {
    setError('Please enter both username and password');
    setIsLoading(false);
    return;
  }
  
  try {
    const result = await signIn('credentials', {
      username: username.trim(),
      password,
      redirect: false,
    });

    if (result?.error) {
      setError('Invalid username or password');
      setIsLoading(false);
      return;
    }

    if (result?.ok) {
      router.push('/locations');
    }
  } catch (err) {
    setError('Login failed. Please try again.');
    setIsLoading(false);
  }
};


  return (
    <main>

      <div className="login-page">
        <div className="login-container">
          <div className="login-header">
            <Image
              src="/logo.png"
              alt="BeanStudy Logo"
              width={80}
              height={80}
              className="login-logo"
            />
            <h1 className="login-title">BeanStudy</h1>
            <p className="login-subtitle">Find Your Perfect Study Space</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <h2 className="login-form-title">Login</h2>
            
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                disabled={isLoading}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                disabled={isLoading}
                className="form-input"
              />
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>

            <div className="login-footer">
              <p className="login-register-text">
                Don't have an account?{' '}
                <Link href="/register" className="register-link">
                  Register here
                </Link>
              </p>
            </div>

            <button
              type="button"
              className="login-back-btn"
              onClick={() => router.push('/')}
              disabled={isLoading}
            >
              Back to Home
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}


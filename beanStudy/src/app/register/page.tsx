'use client';

import { useRouter } from 'next/navigation';
import { useSession, signIn } from 'next-auth/react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'tempguest' | 'admin'>('tempguest');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');


  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/locations');
    }
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsLoading(true);

    if (!username.trim()) {
      setError('Please enter a username');
      setIsLoading(false);
      return;
    }

    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters long');
      setIsLoading(false);
      return;
    }

    if (!password) {
      setError('Please enter a password');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (!email.trim()) {
      setError('Please enter an email');
      setIsLoading(false);
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email');
      setIsLoading(false);
      return;
    }


  try {
    const res = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.trim(),
        email: email.trim(),
        password,
        role: role === "tempguest" ? "user" : role,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Registration failed");
      setIsLoading(false);
      return;
    }

   setSuccess(true);

    setTimeout(async () => {
      const result = await signIn('credentials', {
        username: username.trim(),
        password,
        redirect: false,
      });

      if (result?.ok) {
        router.push('/locations');
      } else {
        setError('Registration successful but auto-login failed. Please login manually.');
        setSuccess(false);
      }
    }, 800);
  } catch (err) {
    setError("Registration failed");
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
            <p className="login-subtitle">Create Your Account</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <h2 className="login-form-title">Register</h2>
            
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {success && (
              <div className="success-message">
                Account created successfully! Redirecting...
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
                placeholder="Choose a username (min 3 characters)"
                required
                disabled={isLoading}
                className="form-input"
                minLength={3}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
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
                placeholder="Choose a password (min 6 characters)"
                required
                disabled={isLoading}
                className="form-input"
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                disabled={isLoading}
                className="form-input"
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Account Type</label>
              <select
                id="role"
                name="role"
                value={role || ''}
                onChange={(e) => setRole(e.target.value as 'tempguest' | 'admin')}
                disabled={isLoading}
                className="form-input"
              >
                <option value="tempguest">Guest Account</option>
                <option value="admin" disabled>Admin (Contact administrator)</option>
              </select>
              <p className="form-help-text">
                New accounts are created as guest accounts. Admin access must be granted by an administrator.
              </p>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoading || success}
            >
              {isLoading ? 'Creating Account...' : success ? 'Account Created!' : 'Register'}
            </button>

            <div className="login-footer">
              <p className="login-register-text">
                Already have an account?{' '}
                <Link href="/login" className="register-link">
                  Login here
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


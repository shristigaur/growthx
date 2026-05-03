'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type AuthMode = 'login' | 'signup';

type StoredUser = {
  name: string;
  email: string;
  password: string;
};

const userCookieName = 'growthx_user';
const sessionCookieName = 'growthx_session';
const authLogCookieName = 'growthx_auth_data';

function setCookie(name: string, value: string, days = 30) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function getCookie(name: string) {
  const cookie = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.split('=').slice(1).join('=')) : '';
}

function readStoredUser() {
  try {
    const user = getCookie(userCookieName);
    return user ? (JSON.parse(user) as StoredUser) : null;
  } catch {
    return null;
  }
}

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const isSignup = mode === 'signup';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setError('');
    setMessage('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    if (!email || !password || (isSignup && !formData.name.trim())) {
      setError('Please fill in all fields.');
      return;
    }

    if (isSignup) {
      const savedAt = new Date().toISOString();
      const user = {
        name: formData.name.trim(),
        email,
        password,
      };

      setCookie(userCookieName, JSON.stringify(user));
      setCookie(sessionCookieName, JSON.stringify({ email, loggedInAt: savedAt }));
      setCookie(authLogCookieName, JSON.stringify({ mode, ...user, savedAt }));
      setMessage('Account created. Opening your analytics dashboard...');
      setTimeout(() => router.push('/dashboard'), 700);
      return;
    }

    const storedUser = readStoredUser();

    if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
      setError('No matching account found. Please sign up first or check your details.');
      return;
    }

    const savedAt = new Date().toISOString();
    setCookie(sessionCookieName, JSON.stringify({ email, loggedInAt: savedAt }));
    setCookie(authLogCookieName, JSON.stringify({ mode, email, password, savedAt }));
    setMessage('Login successful. Opening your analytics dashboard...');
    setTimeout(() => router.push('/dashboard'), 700);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgba(255,219,235,0.9),transparent_28%),radial-gradient(circle_at_92%_18%,rgba(220,255,235,0.85),transparent_28%),#fffaf6] text-[#253566] pt-28 pb-16">
      <div className="mx-auto flex w-full max-w-md flex-col px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-3">
          <Link href="/" className="text-2xl font-black text-[#253566]">
            GrowthX
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#ffe1c2] px-4 py-2 text-sm font-black text-[#253566] transition-colors hover:bg-[#fff7ee]"
          >
            ← Back
          </Link>
        </div>

        <div className="rounded-[34px] border border-white bg-white p-6 shadow-[0_28px_80px_rgba(38,52,95,0.12)] sm:p-8">
          <div className="mb-8">
            <p className="mb-3 text-sm font-black text-[#ff6b00]">
              {isSignup ? 'Create account' : 'Welcome back'}
            </p>
            <h1 className="text-3xl font-black">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#6f7895]">
              {isSignup
                ? 'Start your GrowthX journey with a simple demo account.'
                : 'Login with the account you created on this browser.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(event) => updateField('email', event.target.value)}
                className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(event) => updateField('password', event.target.value)}
                className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-linear-to-r from-[#ff9f1c] to-[#ff6b00] py-4 font-black text-white shadow-[0_16px_36px_rgba(255,107,0,0.25)] transition-all hover:-translate-y-1 active:scale-[0.98]"
            >
              {isSignup ? 'Sign Up' : 'Login'}
            </button>

            {message && <p className="text-center text-sm font-medium text-green-600">{message}</p>}
            {error && <p className="text-center text-sm font-medium text-red-600">{error}</p>}
          </form>

          <p className="mt-8 text-center text-sm text-[#6f7895]">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link href={isSignup ? '/login' : '/signup'} className="font-black text-[#ff6b00] hover:underline">
              {isSignup ? 'Login' : 'Sign up'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type AuthMode = 'choice' | 'login' | 'signup';

type FormData = {
  name: string;
  email: string;
  password: string;
};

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

export default function AuthPopup() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>('choice');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (getCookie(sessionCookieName)) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setMessage('');
    setError('');
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', password: '' });
    setMessage('');
    setError('');
  };

  const closePopup = () => {
    setIsOpen(false);
    setMode('choice');
    resetForm();
  };

  const goBack = () => {
    if (mode === 'choice') {
      closePopup();
      return;
    }

    setMode('choice');
    resetForm();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();
    const name = formData.name.trim();
    const isSignup = mode === 'signup';

    if (!email || !password || (isSignup && !name)) {
      setError('Please fill in all fields.');
      return;
    }

    const submittedData = {
      mode,
      name,
      email,
      password,
      savedAt: new Date().toISOString(),
    };

    if (isSignup) {
      setCookie(userCookieName, JSON.stringify({ name, email, password }));
      setCookie(sessionCookieName, JSON.stringify({ email, loggedInAt: submittedData.savedAt }));
      setCookie(authLogCookieName, JSON.stringify(submittedData));
      setMessage('Account created. Opening your analytics dashboard...');
      window.setTimeout(() => router.push('/dashboard'), 900);
      return;
    }

    const storedUser = readStoredUser();

    if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
      setCookie(authLogCookieName, JSON.stringify(submittedData));
      setError('No matching account found. Please sign up first or check your details.');
      return;
    }

    setCookie(sessionCookieName, JSON.stringify({ email, loggedInAt: submittedData.savedAt }));
    setCookie(authLogCookieName, JSON.stringify(submittedData));
    setMessage('Login successful. Opening your analytics dashboard...');
    window.setTimeout(() => router.push('/dashboard'), 900);
  };

  if (!isOpen) {
    return null;
  }

  const isSignup = mode === 'signup';

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-[#253566]/35 px-4 py-8 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-[34px] bg-white p-6 text-[#253566] shadow-[0_35px_100px_rgba(38,52,95,0.28)] sm:p-8">
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ffe7f6]" />
        <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#e4fff0]" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goBack}
              className="rounded-full border border-[#ffe1c2] px-4 py-2 text-sm font-black text-[#253566] transition-colors hover:bg-[#fff7ee]"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={closePopup}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#fff7ee] text-xl font-black text-[#ff6b00] transition-transform hover:scale-105"
              aria-label="Close auth popup"
            >
              ×
            </button>
          </div>

          {mode === 'choice' ? (
            <div className="text-center">
              <div className="float-fast mx-auto mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-linear-to-br from-[#f02fb3] to-[#ff6b00] text-2xl font-black text-white">
                G
              </div>
              <p className="mb-3 text-sm font-black text-[#ff6b00]">Join GrowthX</p>
              <h2 className="text-4xl font-black leading-tight">Start your growth dashboard</h2>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#6f7895]">
                Login or create an account. Your submitted details are saved in browser cookies for this demo.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="rounded-full border border-[#ff8a2b] px-8 py-4 text-sm font-black text-[#253566] transition-transform hover:-translate-y-1 hover:bg-orange-50"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="rounded-full bg-linear-to-r from-[#f02fb3] to-[#ff6b00] px-8 py-4 text-sm font-black text-white shadow-[0_16px_34px_rgba(240,47,179,0.22)] transition-transform hover:-translate-y-1"
                >
                  Sign up
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="mb-3 text-sm font-black text-[#ff6b00]">
                {isSignup ? 'Create account' : 'Welcome back'}
              </p>
              <h2 className="text-4xl font-black leading-tight">
                {isSignup ? 'Sign up to continue' : 'Login to continue'}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#6f7895]">
                {isSignup
                  ? 'Create a demo account and return to the landing page.'
                  : 'Use the account created in this browser.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                {isSignup && (
                  <div>
                    <label htmlFor="popup-name" className="mb-2 block text-sm font-bold">
                      Full Name
                    </label>
                    <input
                      id="popup-name"
                      type="text"
                      value={formData.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                      placeholder="John Doe"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="popup-email" className="mb-2 block text-sm font-bold">
                    Email Address
                  </label>
                  <input
                    id="popup-email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="popup-password" className="mb-2 block text-sm font-bold">
                    Password
                  </label>
                  <input
                    id="popup-password"
                    type="password"
                    value={formData.password}
                    onChange={(event) => updateField('password', event.target.value)}
                    className="w-full rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] px-4 py-4 outline-none transition-all focus:ring-2 focus:ring-[#ff8a2b]"
                    placeholder="Enter your password"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-linear-to-r from-[#ff9f1c] to-[#ff6b00] py-4 text-lg font-black text-white shadow-[0_16px_36px_rgba(255,107,0,0.25)] transition-all hover:-translate-y-1 active:scale-[0.98]"
                >
                  {isSignup ? 'Create Account' : 'Login'}
                </button>

                {message && <p className="text-center text-sm font-bold text-green-600">{message}</p>}
                {error && <p className="text-center text-sm font-bold text-red-600">{error}</p>}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

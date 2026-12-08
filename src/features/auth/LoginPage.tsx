import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import type { AuthUser, LoginValues } from './types';

interface LoginPageProps {
  onAuthSuccess: (user: AuthUser) => void;
}

export default function LoginPage({ onAuthSuccess }: LoginPageProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState<LoginValues>({
    email: '',
    password: '',
  });
  const handleChange = (field: keyof LoginValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({});

  const redirectTarget =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
    '/dashboard';

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof LoginValues, string>> = {};
    const trimmedEmail = values.email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Email manzilni kiriting';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Email formati noto'g'ri";
    }

    if (!values.password) {
      nextErrors.password = 'Parolni kiriting';
    } else if (values.password.length < 6) {
      nextErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fakeUser: AuthUser = {
      id: 'user-1',
      name: values.email.split('@')[0],
      email: values.email.trim(),
    };

    onAuthSuccess(fakeUser);
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
      {/* CHAP TOMONDAGI USTUN */}
      <div className="bg-[#EEF0FC] flex flex-col justify-between px-8 py-6 lg:px-14 lg:py-8">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#5246E8] text-white text-xs font-bold flex items-center justify-center">
              TF
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900">
              TaskFlow
            </span>
          </div>

          {/* Sarlavha */}
          <div className="mt-8 lg:mt-11 max-w-md">
            <h1 className="text-3xl lg:text-[36px] font-bold leading-[1.15] tracking-tight text-slate-900">
              Great work starts
              <br />
              with a clear plan.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Bring your projects, people and priorities together.
              <br />
              Make room for your best work.
            </p>
          </div>

          {/* Mini board */}
          <div className="mt-7 max-w-[420px] bg-white rounded-xl p-4 lg:p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] border border-slate-100">
            <p className="text-xs font-semibold text-slate-900 mb-3">
              Website Redesign
            </p>
            <div className="grid grid-cols-3 gap-2.5 text-[11px]">
              {/* To do */}
              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">To do</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">
                    Design system
                  </p>
                  <div className="h-[5px] w-11 rounded-full bg-[#C7D2FE]" />
                </div>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">
                    Design system
                  </p>
                  <div className="h-[5px] w-11 rounded-full bg-[#C7D2FE]" />
                </div>
              </div>

              {/* In progress */}
              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">In progress</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">
                    Build login
                  </p>
                  <div className="h-[5px] w-11 rounded-full bg-[#FDE68A]" />
                </div>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">
                    Build login
                  </p>
                  <div className="h-[5px] w-11 rounded-full bg-[#FDE68A]" />
                </div>
              </div>

              {/* Done */}
              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">Done</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">
                    Ready to ship
                  </p>
                  <div className="h-[5px] w-11 rounded-full bg-[#A7F3D0]" />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[12px] font-semibold text-[#5246E8]">
            A shared space. A clearer direction.
          </p>
        </div>

        <p className="mt-6 text-[10px] font-medium tracking-[0.06em] uppercase text-[#6B7280]">
          TASKFLOW / YOUR TEAM, IN FLOW
        </p>
      </div>

      {/* O'NG TOMONDAGI USTUN (FORMA) */}
      <div className="flex flex-col min-h-screen px-8 py-6 lg:px-14 lg:py-8 bg-white">
        {/* Formani vertikal va gorizontal markazlash */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-[360px]">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="text-xs text-slate-500 mt-1.5 mb-6">
              Sign in to your workspace and pick up where you left off.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={values.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 pr-9 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600 mt-1">{errors.password}</p>
                )}
              </div>

              {/* Forgot password */}
              <div className="flex justify-end pt-0.5">
                <button
                  type="button"
                  onClick={() => alert('Password reset flow will be added later.')}
                  className="text-[12px] font-medium text-[#5246E8] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-[#5246E8] hover:bg-[#4338CA] text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Sign in
              </button>
            </form>

            {/* Sign up havolasi */}
            <p className="text-[12px] text-[#6B7280] mt-5">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-[#5246E8] hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Eng pastki yozuv */}
        <div className="w-full max-w-[360px] mx-auto pt-4">
          <p className="text-[11px] text-[#9CA3AF]">
            TaskFlow &middot; A little clarity goes a long way.
          </p>
        </div>
      </div>
    </div>
  );
}
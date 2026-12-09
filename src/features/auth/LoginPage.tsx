import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import type { AuthUser, LoginValues } from './types';

interface LoginPageProps {
  onAuthSuccess: (user: AuthUser) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage({ onAuthSuccess }: LoginPageProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState<LoginValues>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({});
  const [showPassword, setShowPassword] = useState(false);

  const redirectTarget =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
    '/dashboard';

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof LoginValues, string>> = {};
    const trimmedEmail = values.email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!values.password) {
      nextErrors.password = 'Please enter your password';
    } else if (values.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const authUser: AuthUser = {
      id: 'user-1',
      name: values.email.trim().split('@')[0],
      email: values.email.trim(),
    };

    onAuthSuccess(authUser);
    navigate(redirectTarget, { replace: true });
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your workspace and pick up where you left off."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-[12px] font-semibold text-[#111827] mb-1.5"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            value={values.email}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="you@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
              errors.email
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#D1D5DB] focus:border-[#5648f5]'
            }`}
          />
          {errors.email && (
            <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-[12px] font-semibold text-[#111827] mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, password: e.target.value }));
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              placeholder="Enter your password"
              className={`w-full pl-3.5 pr-10 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
                errors.password
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#D1D5DB] focus:border-[#5648f5]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#374151] cursor-pointer"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-[11px] text-red-600 mt-1">{errors.password}</p>
          )}
        </div>

        <div className="flex justify-end pt-0.5">
          <Link
            to="/forgot-password"
            className="text-[12px] font-medium text-[#5648f5] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] text-white text-[13px] font-semibold transition-colors cursor-pointer"
        >
          Sign in
        </button>
      </form>

      <p className="text-[12px] text-[#6B7280] mt-5">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-[#5648f5] hover:underline"
        >
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
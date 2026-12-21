import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import type { RegisterValues } from './types';
import { registerUser } from '../../api/apiAuth';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 12;

export default function RegisterPage() {
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterValues>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterValues, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof RegisterValues, string>> = {};
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!values.password) {
      nextErrors.password = 'Please create a password';
    } else if (values.password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
    }

    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password';
    } else if (values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await registerUser({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      navigate('/login', {
        replace: true,
        state: { message: res.message || 'Account request accepted. Please sign in.' },
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start managing projects and tasks with your team."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        {submitError && (
          <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-[12px] text-red-700">
            {submitError}
          </div>
        )}

        <div>
          <label
            htmlFor="register-name"
            className="block text-[12px] font-semibold text-[#111827] mb-1"
          >
            Full name
          </label>
          <input
            id="register-name"
            type="text"
            value={values.name}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Firdavs Komilov"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
              errors.name
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#D1D5DB] focus:border-[#5648f5]'
            }`}
          />
          {errors.name && (
            <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-[12px] font-semibold text-[#111827] mb-1"
          >
            Email
          </label>
          <input
            id="register-email"
            type="email"
            value={values.email}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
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
            htmlFor="register-password"
            className="block text-[12px] font-semibold text-[#111827] mb-1"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, password: e.target.value }));
                if (errors.password || errors.confirmPassword) {
                  setErrors((prev) => ({
                    ...prev,
                    password: undefined,
                    confirmPassword: undefined,
                  }));
                }
              }}
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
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

        <div>
          <label
            htmlFor="register-confirm-password"
            className="block text-[12px] font-semibold text-[#111827] mb-1"
          >
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            type={showPassword ? 'text' : 'password'}
            value={values.confirmPassword}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, confirmPassword: e.target.value }));
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            placeholder="Repeat your password"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
              errors.confirmPassword
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#D1D5DB] focus:border-[#5648f5]'
            }`}
          />
          {errors.confirmPassword && (
            <p className="text-[11px] text-red-600 mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-1 py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] disabled:opacity-60 text-white text-[13px] font-semibold transition-colors cursor-pointer"
        >
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="text-[12px] text-[#6B7280] mt-5">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#5648f5] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email');
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address');
      return;
    }

    setError(undefined);
    navigate('/check-email', {
      state: { email: trimmed, flow: 'reset-password' },
    });
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email and we will send you a reset link."
    >
      {/* Qulf ikonkasi (maketdagi lock holati) */}
      <div className="w-9 h-9 rounded-lg bg-[#EEF0FC] text-[#5648f5] flex items-center justify-center mb-5">
        <Lock size={16} />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="forgot-email"
            className="block text-[12px] font-semibold text-[#111827] mb-1.5"
          >
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(undefined);
            }}
            placeholder="you@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
              error
                ? 'border-red-500 focus:border-red-500'
                : 'border-[#D1D5DB] focus:border-[#5648f5]'
            }`}
          />
          {error && <p className="text-[11px] text-red-600 mt-1">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] text-white text-[13px] font-semibold transition-colors cursor-pointer"
        >
          Send reset link
        </button>
      </form>

      <p className="text-[12px] text-[#6B7280] mt-5">
        Remember your password?{' '}
        <Link to="/login" className="font-semibold text-[#5648f5] hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
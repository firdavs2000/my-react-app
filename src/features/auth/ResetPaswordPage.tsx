import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';

interface ResetValues {
  password: string;
  confirmPassword: string;
}

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [values, setValues] = useState<ResetValues>({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ResetValues, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ResetValues, string>> = {};

    if (!values.password) {
      nextErrors.password = 'Please enter a new password';
    } else if (values.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password';
    } else if (values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    navigate('/auth-success', {
      replace: true,
      state: { message: 'Your password has been updated.' },
    });
  };

  return (
    <AuthLayout
      title="Set new password"
      subtitle="Your new password must be different from previous passwords."
    >
      <div className="w-9 h-9 rounded-lg bg-[#EEF0FC] text-[#5648f5] flex items-center justify-center mb-5">
        <Lock size={16} />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* New Password */}
        <div>
          <label
            htmlFor="reset-password"
            className="block text-[12px] font-semibold text-[#111827] mb-1.5"
          >
            New password
          </label>
          <div className="relative">
            <input
              id="reset-password"
              type={showPassword ? 'text' : 'password'}
              value={values.password}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, password: e.target.value }));
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              placeholder="At least 6 characters"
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

        {/* Confirm New Password */}
        <div>
          <label
            htmlFor="reset-confirm-password"
            className="block text-[12px] font-semibold text-[#111827] mb-1.5"
          >
            Confirm password
          </label>
          <div className="relative">
            <input
              id="reset-confirm-password"
              type={showConfirm ? 'text' : 'password'}
              value={values.confirmPassword}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, confirmPassword: e.target.value }));
                if (errors.confirmPassword) {
                  setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }
              }}
              placeholder="Repeat new password"
              className={`w-full pl-3.5 pr-10 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
                errors.confirmPassword
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-[#D1D5DB] focus:border-[#5648f5]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#374151] cursor-pointer"
            >
              {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-[11px] text-red-600 mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] text-white text-[13px] font-semibold transition-colors cursor-pointer"
        >
          Reset password
        </button>
      </form>

      <p className="text-[12px] text-[#6B7280] mt-5">
        <Link to="/login" className="font-semibold text-[#5648f5] hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
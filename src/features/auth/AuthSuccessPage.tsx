import React from 'react';
import { Check } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AuthLayout from './AuthLayout';

export default function AuthSuccessPage() {
  const location = useLocation();
  const state = location.state as { message?: string } | null;
  const message =
    state?.message || 'Your password has been reset successfully.';

  return (
    <AuthLayout title="All set" subtitle={message}>
      {/* Yashil checkmark ikonkasi (maketdagi success holati) */}
      <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
        <Check size={16} strokeWidth={2.5} />
      </div>

      <Link
        to="/login"
        className="block w-full text-center py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] text-white text-[13px] font-semibold transition-colors"
      >
        Back to sign in
      </Link>
    </AuthLayout>
  );
}
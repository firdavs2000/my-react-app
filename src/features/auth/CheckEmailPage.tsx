import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AuthLayout from './AuthLayout';

export default function CheckEmailPage() {
  const location = useLocation();
  const state = location.state as { email?: string; flow?: string } | null;
  const email = state?.email || 'your email';

  const [resent, setResent] = useState(false);

  const handleResend = () => {
    setResent(true);
  };

  return (
    <AuthLayout
      title="Check your email"
      subtitle={`We sent a link to ${email}. Click it to continue.`}
    >
      {/* Konvert ikonkasi (maketdagi mail holati) */}
      <div className="w-9 h-9 rounded-lg bg-[#EEF0FC] text-[#5648f5] flex items-center justify-center mb-5">
        <Mail size={16} />
      </div>

      {resent && (
        <p className="text-[12px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-4">
          Verification link resent to {email}.
        </p>
      )}

      <div className="space-y-3">
        <Link
          to="/reset-password"
          className="block w-full text-center py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] text-white text-[13px] font-semibold transition-colors"
        >
          Open reset password
        </Link>

        <button
          type="button"
          onClick={handleResend}
          className="w-full py-2.5 px-4 rounded-lg border border-[#D1D5DB] text-[#374151] hover:bg-gray-50 text-[13px] font-medium transition-colors cursor-pointer"
        >
          Resend email
        </button>
      </div>

      <p className="text-[12px] text-[#6B7280] mt-5">
        <Link to="/login" className="font-semibold text-[#5648f5] hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

import React, { useState } from "react";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { authApi } from "../../api/apiAuth";

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);

  const token = searchParams.get("token");

  const handleVerify = async () => {
    if (!token) {
      setError("Verification token not found.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await authApi.verifyEmail(token);

      setMessage(response.message || "Email verified successfully!");
      setVerified(true);

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Email verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="Confirm your email address to activate your account."
    >
      <div className="w-12 h-12 rounded-xl bg-[#EEF0FC] text-[#5648f5] flex items-center justify-center mb-5">
        <Mail size={22} />
      </div>

      {error && (
        <div className="flex gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs mb-4">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {message && (
        <div className="flex gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs mb-4">
          <CheckCircle size={16} />
          {message}
        </div>
      )}

      <button
        type="button"
        onClick={handleVerify}
        disabled={loading || !token || verified}
        className="w-full py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] disabled:opacity-60 text-white text-[13px] font-semibold transition-colors"
      >
        {loading
          ? "Verifying..."
          : verified
          ? "Verified"
          : "Verify Email"}
      </button>

      {!token && (
        <p className="text-xs text-gray-500 mt-3">
          Please open the verification link sent to your email.
        </p>
      )}

      <p className="text-[12px] text-[#6B7280] mt-3">
        Didn't receive the email?{" "}
        <Link
          to="/resend-verification"
          className="font-semibold text-[#5648f5] hover:underline"
        >
          Resend email
        </Link>
      </p>

      <p className="text-[12px] text-[#6B7280] mt-5">
        <Link
          to="/login"
          className="font-semibold text-[#5648f5] hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

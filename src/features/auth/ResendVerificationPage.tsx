
import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { authApi } from "../../api/apiAuth";

export default function ResendVerificationPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleResend = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await authApi.resendVerification(trimmedEmail);

      setMessage(
        response.message || "Verification email sent successfully!"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to resend verification email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Resend verification email"
      subtitle="Enter your email address to receive a new verification link."
    >
      <div className="w-12 h-12 rounded-xl bg-[#EEF0FC] text-[#5648f5] flex items-center justify-center mb-5">
        <Mail size={22} />
      </div>

      {message && (
        <div className="flex gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs mb-4">
          <CheckCircle size={16} />
          {message}
        </div>
      )}

      {error && (
        <div className="flex gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs mb-4">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <form onSubmit={handleResend} className="space-y-4">
        <div>
          <label
            htmlFor="resend-email"
            className="block text-sm font-medium mb-2"
          >
            Email address
          </label>

          <input
            id="resend-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setMessage("");
            }}
            placeholder="developer@example.com"
            required
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#5648f5] disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !email.trim()}
          className="w-full py-3 rounded-lg bg-[#5648f5] text-white font-semibold disabled:opacity-60"
        >
          {loading ? "Sending..." : "Resend verification email"}
        </button>
      </form>

      <p className="text-sm text-center mt-5">
        <Link
          to="/login"
          className="text-[#5648f5] font-semibold"
        >
          Back to login
        </Link>
      </p>
    </AuthLayout>
  );
}

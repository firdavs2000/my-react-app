import React, { useState } from "react";
import { Eye, EyeOff, Mail, CheckCircle, AlertCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import type { AuthUser, LoginValues } from "./types";
import { authApi } from "../../api/apiAuth";

interface LoginPageProps {
  onAuthSuccess: (user: AuthUser) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage({ onAuthSuccess }: LoginPageProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState<LoginValues>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginValues, string>>
  >({});

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [emailNotVerified, setEmailNotVerified] = useState(false);

  const state = location.state as {
    from?: { pathname?: string };
    message?: string;
    registeredEmail?: string;
  } | null;

  const redirectTarget = state?.from?.pathname || "/dashboard";

  // VALIDATION
  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof LoginValues, string>> = {};

    const email = values.email.trim();

    if (!email) {
      nextErrors.email = "Please enter your email";
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = "Please enter a valid email address";
    }

    if (!values.password) {
      nextErrors.password = "Please enter your password";
    } else if (values.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // LOGIN
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);
      setApiError("");
      setSuccessMessage("");
      setEmailNotVerified(false);

      const response = await authApi.login({
        email: values.email.trim(),
        password: values.password,
      });

      localStorage.setItem("accessToken", response.accessToken);

      const authUser: AuthUser = {
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
      };

      onAuthSuccess(authUser);

      navigate(redirectTarget, { replace: true });

    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Login failed";

      console.error("Login error message:", message);

      if (
        message.toLowerCase().includes("verify your email") ||
        message.toLowerCase().includes("email not verified")
      ) {
        setEmailNotVerified(true);
        setApiError(
          "Please verify your email before signing in."
        );
      } else {
        setApiError(message);
      }

    } finally {
      setLoading(false);
    }
  };

  // RESEND VERIFICATION EMAIL
  const handleResendVerification = async () => {
    const email = values.email.trim();

    if (!EMAIL_REGEX.test(email)) {
      setApiError("Please enter a valid email address.");
      return;
    }

    try {
      setResendLoading(true);
      setApiError("");
      setSuccessMessage("");

      const response = await authApi.resendVerification(email);

      setSuccessMessage(
        response.message || "Verification email sent successfully."
      );

    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not resend verification email.";

      setApiError(message);

    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your workspace and pick up where you left off."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">

        {/* REGISTER SUCCESS MESSAGE */}
        {state?.message && (
          <div className="p-3 rounded-lg bg-green-50 border border-green-200">
            <p className="text-[12px] text-green-700">
              {state.message}
            </p>
          </div>
        )}

        {/* EMAIL */}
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
            disabled={loading || resendLoading}
            onChange={(e) => {
              setValues((prev) => ({
                ...prev,
                email: e.target.value,
              }));

              setApiError("");
              setSuccessMessage("");
              setEmailNotVerified(false);

              if (errors.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: undefined,
                }));
              }
            }}
            placeholder="you@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
              errors.email
                ? "border-red-500"
                : "border-[#D1D5DB] focus:border-[#5648f5]"
            }`}
          />

          {errors.email && (
            <p className="text-[11px] text-red-600 mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* PASSWORD */}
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
              type={showPassword ? "text" : "password"}
              value={values.password}
              disabled={loading || resendLoading}
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  password: e.target.value,
                }));

                setApiError("");

                if (errors.password) {
                  setErrors((prev) => ({
                    ...prev,
                    password: undefined,
                  }));
                }
              }}
              placeholder="Enter your password"
              className={`w-full pl-3.5 pr-10 py-2.5 rounded-lg border text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none ${
                errors.password
                  ? "border-red-500"
                  : "border-[#D1D5DB] focus:border-[#5648f5]"
              }`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {errors.password && (
            <p className="text-[11px] text-red-600 mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* EMAIL NOT VERIFIED */}
        {emailNotVerified && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
            <div className="flex gap-2">
              <Mail size={17} className="text-amber-600 shrink-0" />

              <div>
                <p className="text-[12px] font-semibold text-amber-800">
                  Email not verified
                </p>

                <p className="text-[11px] text-amber-700 mt-1">
                  Please verify your email before signing in.
                </p>

                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resendLoading}
                  className="text-[12px] font-semibold text-[#5648f5] mt-2 hover:underline disabled:opacity-50"
                >
                  {resendLoading
                    ? "Sending..."
                    : "Resend verification email"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GENERAL ERROR */}
        {apiError && !emailNotVerified && (
          <div className="flex gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600">
            <AlertCircle size={16} className="shrink-0" />
            <p className="text-[12px]">{apiError}</p>
          </div>
        )}

        {/* SUCCESS */}
        {successMessage && (
          <div className="flex gap-2 p-3 rounded-lg bg-green-50 border border-green-200">
            <CheckCircle size={16} className="text-green-600 shrink-0" />
            <p className="text-[12px] text-green-700">
              {successMessage}
            </p>
          </div>
        )}

        {/* FORGOT PASSWORD */}
        <div className="flex justify-end pt-0.5">
          <Link
            to="/forgot-password"
            className="text-[12px] font-medium text-[#5648f5] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          disabled={loading || resendLoading}
          className="w-full py-2.5 px-4 rounded-lg bg-[#5648f5] hover:bg-[#4638e0] disabled:opacity-60 text-white text-[13px] font-semibold transition-colors"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="text-[12px] text-[#6B7280] mt-5">
        Don&apos;t have an account?{" "}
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
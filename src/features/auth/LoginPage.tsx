import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { AuthUser, LoginValues } from './types';

interface LoginPageProps {
  onAuthSuccess: (user: AuthUser) => void;
}

export default function LoginPage({ onAuthSuccess }: LoginPageProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Forma maydonlari holati
  const [values, setValues] = useState<LoginValues>({
    email: '',
    password: '',
  });

  // Har bir maydon bo'yicha xato matnlari
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({});

  // Agar user oldin boshqa sahifaga kirmoqchi bo'lgan bo'lsa, o'sha yerga qaytaramiz; bo'lmasa /dashboard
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
    // Agar xatolar obyekti bo'sh bo'lsa, validatsiya o'tgan hisoblanadi
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Sahifani qayta yuklamaslik uchun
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
    <div className="min-h-screen bg-[#FAFAFB] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Tizimga kirish</h1>
        <p className="text-xs text-gray-500 mt-1 mb-5">
          TaskFlow ishchi maydoniga kirish uchun ma&apos;lumotlarni kiriting[cite: 3, 6]
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="name@company.com"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Parol
            </label>
            <input
              type="password"
              value={values.password}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, password: e.target.value }));
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="Kamida 6 ta belgi"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            Kirish
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Hisobingiz yo&apos;qmi?{' '}
          <Link to="/register" className="text-indigo-600 font-medium hover:underline">
            Ro&apos;yxatdan o&apos;tish
          </Link>
        </p>
      </div>
    </div>
  );
}
import React from 'react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white text-[#111827]">
      {/* Chap panel: barcha auth sahifalarda bir xil */}
      <aside className="hidden lg:flex flex-col justify-between bg-[#EEF0FC] px-14 xl:px-20 py-11">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-[7px] bg-[#5648f5] text-white text-[11px] font-bold flex items-center justify-center">
            TF
          </div>
          <span className="text-[15px] font-bold tracking-[-0.015em] text-[#111827]">
            TaskFlow
          </span>
        </div>

        <div className="my-auto w-full max-w-[430px] space-y-6">
          <div className="space-y-3">
            <h1 className="text-[40px] font-bold tracking-[-0.025em] text-[#111827] leading-[1.12]">
              Great work starts
              <br />
              with a clear plan.
            </h1>
            <p className="text-[13px] text-[#4B5563] leading-[1.55]">
              Bring your projects, people and priorities together.
              <br />
              Make room for your best work.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-[0_10px_28px_rgba(86,72,245,0.06)] border border-[#E5E7EB]/70">
            <p className="text-[12px] font-semibold text-[#111827] mb-3.5">
              Website Redesign
            </p>
            <div className="grid grid-cols-3 gap-3 text-[11px]">
              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">To do</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">Design system</p>
                  <div className="h-[5px] w-11 rounded-full bg-[#C7D2FE]" />
                </div>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">Design system</p>
                  <div className="h-[5px] w-11 rounded-full bg-[#C7D2FE]" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">In progress</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">Build login</p>
                  <div className="h-[5px] w-11 rounded-full bg-[#FDE68A]" />
                </div>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">Build login</p>
                  <div className="h-[5px] w-11 rounded-full bg-[#FDE68A]" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[#6B7280] font-medium">Done</p>
                <div className="bg-[#F9FAFB] rounded-lg p-2.5 space-y-2">
                  <p className="text-[#374151] font-medium truncate">Ready to ship</p>
                  <div className="h-[5px] w-11 rounded-full bg-[#A7F3D0]" />
                </div>
              </div>
            </div>
          </div>

          <p className="text-[12px] font-semibold text-[#5648f5]">
            A shared space. A clearer direction.
          </p>
        </div>

        <p className="text-[10px] font-medium tracking-[0.06em] uppercase text-[#6B7280]">
          TASKFLOW / YOUR TEAM, IN FLOW
        </p>
      </aside>

      {/* O'ng panel: sahifaga qarab o'zgaruvchi kontent */}
      <main className="flex flex-col justify-between bg-white px-6 sm:px-14 py-10">
        <div className="my-auto w-full max-w-[360px] mx-auto">
          <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#111827]">
            {title}
          </h2>
          <p className="text-[13px] text-[#6B7280] mt-1 mb-6">{subtitle}</p>
          {children}
        </div>

        <p className="text-[11px] text-[#9CA3AF] text-center lg:text-right">
          TaskFlow &middot; A little clarity goes a long way.
        </p>
      </main>
    </div>
  );
}
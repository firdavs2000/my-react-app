import React from 'react';
import { Columns3 } from 'lucide-react';

// Tablar faqat shu uchta nomdan biri bo'lishi mumkinligini TypeScript'ga aytamiz
export type ProjectTab = 'Board' | 'List' | 'Activity';

// Komponentga tashqaridan qanday props kelishini belgilaymiz
interface ProjectTabsProps {
  activeTab: ProjectTab;               // Hozir qaysi tab tanlangan (masalan: 'Board')
  onChange: (tab: ProjectTab) => void; // Tab bosilganda uning nomini o'zgartiruvchi funksiya
}

// Ekranda chiqadigan tablar ro'yxati
const TABS: ProjectTab[] = ['Board', 'List', 'Activity'];

export default function ProjectTabs({ activeTab, onChange }: ProjectTabsProps) {
  return (
    // flex: elementlarni yonma-yon qo'yadi
    // items-center: vertikal markazga tekislaydi
    // gap-5: tablar orasida 20px masofa
    // mt-4: yuqoridagi sarlavha/tavsifdan 16px pastga tushiradi
    <div className="flex items-center gap-5 mt-4 text-sm font-medium">
      {TABS.map((tab) => {
        // Shu tab hozir aktiv yoki yo'qligini tekshiramiz (true yoki false)
        const isActive = activeTab === tab;

        return (
          <button
            key={tab}      // React har bir elementni farqlashi uchun unikal kalit
            type="button"  // Formani tasodifan submit qilib yubormaslik uchun
            onClick={() => onChange(tab)} // Bosilganda activeTab ni shu tabga o'zgartiradi
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
              isActive
                // Aktiv tab (Board): och binafsha fon, binafsha matn, qalinroq shrift
                ? 'bg-[#EEF0FF] text-indigo-600 font-semibold'
                // Aktiv bo'lmagan tablar (List, Activity): kulrang matn, hoverda ozgina fon
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/70'
            }`}
          >
            {/* Faqat 'Board' tabining oldida 3 ustunli ikonka chiqadi */}
            {tab === 'Board' && <Columns3 size={14} strokeWidth={2} />}
            <span>{tab}</span>
          </button>
        );
      })}
    </div>
  );
}
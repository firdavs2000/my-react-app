import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProjectHeader from './features/dashboard/ProejctHeaderProps';
import ProjectTabs from './features/dashboard/ProjectTabs';
import TaskFiltersBar from './features/dashboard/TaskFiltersBar';

const projectMembers = [
  { initials: 'SK', bg: 'bg-indigo-50', text: 'text-indigo-600' },
  { initials: 'AL', bg: 'bg-blue-50', text: 'text-blue-600' },
  { initials: 'MK', bg: 'bg-sky-50', text: 'text-sky-600' },
  { initials: 'SN', bg: 'bg-purple-50', text: 'text-purple-600' },
];

export default function App() {
  // useState lar HAR DOIM komponent funksiyasining ICHIDA turishi kerak
  const [activeTab, setActiveTab] = useState<ProjectTab>('Board');
  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <div className="flex h-screen bg-[#FAFAFB] text-gray-900 font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="flex-1 overflow-y-auto px-8 py-6">
          <ProjectHeader
            title="Website Redesign"
            description="A fresh experience, built together. Keep every detail moving."
            members={projectMembers}
          />
          <ProjectTabs activeTab={activeTab} onChange={setActiveTab} />
          <TaskFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </main>
      </div>
    </div>
  );
}
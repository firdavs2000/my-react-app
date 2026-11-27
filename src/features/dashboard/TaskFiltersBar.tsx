import React from 'react';
import { Search, ChevronDown, Plus } from 'lucide-react';

interface TaskFiltersBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onAddTaskClick?: () => void;
}

export default function TaskFiltersBar({
  searchQuery,
  onSearchChange,
  onAddTaskClick,
}: TaskFiltersBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
      {/* Chap tomon: Qidiruv va filter tugmalari */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Search input */}
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className="pl-9 pr-3.5 py-2 w-72 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Assignee tugmasi */}
        <button
          type="button"
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer"
        >
          <span>Assignee</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Priority tugmasi */}
        <button
          type="button"
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer"
        >
          <span>Priority</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Filters tugmasi */}
        <button
          type="button"
          className="px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          Filters
        </button>
      </div>

      {/* O'ng tomon: Yangi vazifa qo'shish tugmasi */}
      <button
        type="button"
        onClick={onAddTaskClick}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
      >
        <Plus size={16} />
        <span>Add task</span>
      </button>
    </div>
  );
}
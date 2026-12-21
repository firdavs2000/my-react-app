import React from 'react';

interface MemberAvatar {
  initials: string;
  bg: string;
  text: string;
}

interface ProjectHeaderProps {
  title: string;
  description: string;
  members: MemberAvatar[];
}

export default function ProjectHeader({
  title,
  description,
  members,
}: ProjectHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      {/* Chap tomon: Sarlavha va tavsif */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>

      {/* O'ng tomon: Avatarlar */}
      <div className="flex items-center gap-1.5 shrink-0">
        {members.map((member) => (
          <div     
            key={member.initials}
            title={member.initials}
            className={`w-7 h-7 rounded-full ${member.bg} ${member.text} text-[11px] font-bold flex items-center justify-center`}
          >
            {member.initials}
          </div>
        ))}
      </div>
    </div>
  );
}
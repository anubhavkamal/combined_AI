import React from 'react';
import { UserIcon } from '@/components/icons';

const GearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M19.4 15a7.97 7.97 0 0 0 .3-3l2.1-1.5-2-3.5-2.4.5a8.1 8.1 0 0 0-2.6-1.5L12 1 9.2 5a8.1 8.1 0 0 0-2.6 1.5l-2.4-.5-2 3.5L4.3 12a7.97 7.97 0 0 0 .3 3l-2.1 1.5 2 3.5 2.4-.5a8.1 8.1 0 0 0 2.6 1.5L12 23l2.8-4a8.1 8.1 0 0 0 2.6-1.5l2.4.5 2-3.5L19.4 15Z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export const RightSidebar: React.FC<{ onOpenSettings?: () => void }> = ({ onOpenSettings }) => {
  return (
    <aside className="flex h-full w-14 flex-col items-center justify-between border-l border-neutral-700 bg-neutral-900 text-neutral-100">
      <div className="p-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800">
          <UserIcon />
        </div>
      </div>
      <button
        onClick={onOpenSettings}
        className="mb-3 rounded-md p-2 text-neutral-300 hover:bg-neutral-800"
        title="Settings"
      >
        <GearIcon />
      </button>
    </aside>
  );
};

import React from 'react';
import { UserIcon } from '@/components/icons';

const GearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M19.4 15a7.97 7.97 0 0 0 .3-3l2.1-1.5-2-3.5-2.4.5a8.1 8.1 0 0 0-2.6-1.5L12 1 9.2 5a8.1 8.1 0 0 0-2.6 1.5l-2.4-.5-2 3.5L4.3 12a7.97 7.97 0 0 0 .3 3l-2.1 1.5 2 3.5 2.4-.5a8.1 8.1 0 0 0 2.6 1.5L12 23l2.8-4a8.1 8.1 0 0 0 2.6-1.5l2.4.5 2-3.5L19.4 15Z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export const RightSidebar: React.FC<{ onOpenSettings?: () => void }> = ({ onOpenSettings }) => {
  return (
    <aside className="flex h-full w-14 flex-col items-center justify-between border-l border-neutral-700 bg-neutral-900 text-neutral-100">
      <div className="p-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800">
          <UserIcon />
        </div>
      </div>
      <button
        onClick={onOpenSettings}
        className="mb-3 rounded-md p-2 text-neutral-300 hover:bg-neutral-800"
        title="Settings"
      >
        <GearIcon />
      </button>
    </aside>
  );
};

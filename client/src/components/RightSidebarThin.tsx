import React from 'react';
import { UserCircle, Settings } from 'lucide-react';

interface RightSidebarThinProps {
  onOpenSettings?: () => void;
}

/**
 * Thin right sidebar: user profile at top, settings at bottom.
 */
export default function RightSidebarThin({ onOpenSettings }: RightSidebarThinProps) {
  return (
    <div className="flex h-full flex-col items-center justify-between py-3">
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-full bg-neutral-800 p-1">
          <UserCircle className="h-8 w-8 text-neutral-300" />
        </div>
      </div>
      <button
        onClick={onOpenSettings}
        className="rounded p-1 hover:bg-neutral-800"
        title="Settings"
      >
        <Settings className="h-6 w-6 text-neutral-300" />
      </button>
    </div>
  );
}
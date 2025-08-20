import React from 'react';

interface AppShellThreeColumnProps {
  left: React.ReactNode;   // Left sidebar
  right: React.ReactNode;  // Right sidebar
  children: React.ReactNode; // Main content (three chat columns)
}

/**
 * Dark, minimalist shell with a fixed left sidebar and thin right sidebar.
 * Main content is flexible and scrollable.
 */
export default function AppShellThreeColumn({ left, right, children }: AppShellThreeColumnProps) {
  return (
    <div className="h-screen w-full bg-neutral-900 text-neutral-100">
      <div className="grid h-full grid-cols-[18rem_1fr_4rem]">
        <aside className="border-r border-neutral-800 bg-neutral-900">{left}</aside>
        <main className="overflow-hidden">{children}</main>
        <aside className="border-l border-neutral-800 bg-neutral-900">{right}</aside>
      </div>
    </div>
  );
}
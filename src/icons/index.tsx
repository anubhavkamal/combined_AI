import React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { className?: string };

export const IconLogo = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconPlus = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconFolder = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M3 7h6l2 2h10v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconCalendar = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M16 3v4M8 3v4M3 11h18" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconUser = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
    <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconSettings = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="currentColor" strokeWidth="2" />
    <path d="M19.4 15a7.96 7.96 0 0 0 .1-2 7.96 7.96 0 0 0-.1-2l2.1-1.6-2-3.4-2.5 1a8.2 8.2 0 0 0-3.4-2l-.4-2.6H10l-.4 2.6a8.2 8.2 0 0 0-3.4 2l-2.5-1-2 3.4L3.8 11a7.96 7.96 0 0 0-.1 2 7.96 7.96 0 0 0 .1 2L1.7 16.6l2 3.4 2.5-1a8.2 8.2 0 0 0 3.4 2l.4 2.6h4.2l.4-2.6a8.2 8.2 0 0 0 3.4-2l2.5 1 2-3.4-2.1-1.6z" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconPencil = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="currentColor" strokeWidth="2" />
    <path d="M14.06 4.94l3.75 3.75" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const IconToggle = (props: IconProps) => (
  <svg viewBox="0 0 40 24" fill="none" {...props}>
    <rect x="1" y="1" width="38" height="22" rx="11" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="8" fill="currentColor" />
  </svg>
);

export const IconThumbUp = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M2 14h4v8H2v-8zM6 14l6-10 1 6h7a2 2 0 0 1 2 2l-1 8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6z" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const IconThumbDown = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M22 10h-4V2h4v8zM18 10l-6 10-1-6H4a2 2 0 0 1-2-2l1-8a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v6z" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const IconShare = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 16V3m0 0l-5 5m5-5l5 5" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const IconSend = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2"/>
    <path d="M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" />
  </svg>
);
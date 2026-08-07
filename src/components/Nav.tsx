"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Portfolio", icon: HomeIcon },
  { href: "/about", label: "Profile", icon: ProfileIcon },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav
      className="animate-nav-in fixed bottom-6 left-1/2 z-50 flex items-center gap-1 rounded-full bg-white px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
      aria-label="Primary"
    >
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/"
            ? pathname === "/"
            : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active
                ? "bg-nav-inactive text-foreground"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            <Icon active={active} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M2.5 7.2 8 2.8l5.5 4.4V13a1 1 0 0 1-1 1H9.2v-3.2H6.8V14H3.5a1 1 0 0 1-1-1V7.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill={active ? "currentColor" : "none"}
      />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle
        cx="8"
        cy="5.5"
        r="2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        fill={active ? "currentColor" : "none"}
      />
      <path
        d="M3.2 13.2c.7-2.2 2.4-3.4 4.8-3.4s4.1 1.2 4.8 3.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill={active ? "currentColor" : "none"}
      />
    </svg>
  );
}

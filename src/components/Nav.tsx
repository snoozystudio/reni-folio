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
    <div className="animate-nav-in pointer-events-none fixed inset-x-0 bottom-0 z-50 flex h-32 items-center justify-center">
      <nav
        className="pointer-events-auto flex items-center gap-0 rounded-full bg-white p-1 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
        aria-label="Primary"
      >
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold leading-none transition-colors ${
                active
                  ? "bg-[#e6e6e6] text-foreground"
                  : "text-foreground hover:bg-black/[0.03]"
              }`}
            >
              <Icon active={active} />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4.5 10.2 12 4.2l7.5 6V19a1.5 1.5 0 0 1-1.5 1.5h-3.75v-4.5h-4.5v4.5H6A1.5 1.5 0 0 1 4.5 19v-8.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill={active ? "currentColor" : "none"}
      />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle
        cx="12"
        cy="8"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.5"
        fill={active ? "currentColor" : "none"}
      />
      <path
        d="M5.5 19.25c1-3.1 3.35-4.75 6.5-4.75s5.5 1.65 6.5 4.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

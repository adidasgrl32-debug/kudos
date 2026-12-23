"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav({ me, canSignUp }: { me: string; canSignUp: boolean }) {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
    { href: `/${me}`, label: "Profile" },
    { href: "/settings", label: "Settings" },
  ];
  if (canSignUp) links.push({ href: "/signup", label: "Sign up" });
  return (
    <nav className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col md:gap-5 md:text-lg">
      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={active ? "font-semibold text-stone-900" : "text-stone-600 hover:text-stone-900"}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

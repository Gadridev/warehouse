"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

interface HeaderProps {
  user: {
    name: string;
    email: string;
  };
}

export function Header({ user }: HeaderProps) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 border-b border-steel-700 bg-graphite-950/95 backdrop-blur">
      <div className="wh-perforation" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" aria-label="WarehouseOS home">
            <Logo />
          </Link>
          <nav className="hidden sm:block">
            <Link
              href="/dashboard"
              className="wh-label text-paper-50 transition-colors hover:text-hazard-500"
            >
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-3 border border-steel-700 bg-steel-900 px-3 py-1.5 sm:flex">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-steel-600 font-mono text-[11px] font-medium text-concrete-300">
              {initials}
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-medium text-paper-50">{user.name}</p>
              <p className="font-mono text-[11px] text-concrete-500">{user.email}</p>
            </div>
          </div>

          <Button
            variant="danger"
            className="px-4 py-2 text-xs"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
}
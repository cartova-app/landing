"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useIsMobile } from "@/hooks/use-mobile";
import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";
import Image from "next/image";

// Defaults to Tailwind's md: breakpoint.
// Change to 1024 + use lg: classes for 1024px breakpoint or whatever breakpoint you want to use
const MOBILE_BREAKPOINT = 768;

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navigationContainerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(MOBILE_BREAKPOINT);

  useClickOutside(navigationContainerRef, () => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  });

  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 py-3 sm:py-5 w-full bg-transparent">
      <div
        className="w-full max-w-7xl bg-background/80 backdrop-blur-md rounded-2xl flex flex-col md:flex-row justify-between items-center py-4 px-4 sm:px-10 shadow-sm border transition-all ease-in-out"
        role="navigation"
        aria-label="Website top navigation"
        ref={navigationContainerRef}
      >
        {/* Logo and Toggle Mobile Nav Button */}
        <div className="flex w-full items-center justify-between md:w-auto">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative w-32 sm:w-36 h-9">
              <Image
                src="/logo.png"
                alt="Cartova"
                fill
                className="object-contain dark:brightness-0 dark:invert"
                priority
              />
            </div>
          </Link>

          {/* Toggle Mobile Nav Button - Visible on screen sizes < 768px */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMenuOpen ? (
              <X className="animate-in zoom-in-50" />
            ) : (
              <Menu className="animate-in zoom-in-50" />
            )}
          </Button>
        </div>

        {/* Desktop Navigation - Visible on screen sizes ≥ 768px */}
        <div className="hidden flex-1 justify-between gap-4 md:flex md:items-center">
          <nav className="mx-auto flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              // Replace with actual active link detection

              const isActive = item.href === "/pathname";
              return (
                // Replace with actual navigation link
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-md px-4 py-2 text-sm font-medium transition-colors text-gray-700 dark:text-gray-200 hover:bg-accent/50 hover:text-accent-foreground",
                    isActive && "bg-accent text-accent-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <ActionButtons />
          </div>
        </div>

        {/* Mobile Navigation - Visible on screen sizes < 768px */}
        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out md:hidden",
            isMenuOpen
              ? "grid-rows-[1fr] pt-5 opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          )}
        >
          <div
            className={cn(isMenuOpen ? "overflow-visible" : "overflow-hidden")}
            inert={!isMenuOpen || undefined}
            aria-hidden={!isMenuOpen}
          >
            <div className="flex flex-col items-center gap-9 text-center">
              <nav className="flex w-full flex-col items-center gap-2">
                {NAV_ITEMS.map((item) => {
                  // Replace with actual active link detection

                  const isActive = item.href === "/pathname";
                  return (
                    // Replace with actual navigation link
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "w-full rounded-md px-2 py-3.5 text-base font-medium transition-colors text-gray-700 dark:text-gray-200 hover:bg-accent/50 hover:text-accent-foreground",
                        isActive && "bg-accent text-accent-foreground"
                      )}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="w-full flex flex-col items-center gap-4">
                <ThemeToggle />
                <ActionButtons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ActionButtons() {
  return (
    <div className="flex flex-col gap-2 md:flex-row">
      <Button variant="ghost" className="w-full md:w-fit font-semibold h-9 px-5 rounded-lg text-gray-700 dark:text-gray-200" asChild>
        <a href="https://app.cartova.dev">Log in</a>
      </Button>
      <Button className="w-full md:w-fit font-semibold h-9 px-5 rounded-lg bg-yellow-300 hover:bg-yellow-400 text-black shadow-sm border-none" asChild>
        <a href="https://app.cartova.dev">Create Store</a>
      </Button>
    </div>
  );
}

const NAV_ITEMS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

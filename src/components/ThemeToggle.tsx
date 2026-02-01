"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
    className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
    const { resolvedTheme, setTheme, mounted } = useTheme();

    // Render a placeholder with the same dimensions to prevent layout shift
    if (!mounted) {
        return (
            <div
                className={cn(
                    "h-8 w-8 rounded-lg bg-accent/30 animate-pulse",
                    className
                )}
            />
        );
    }

    const isDark = resolvedTheme === "dark";

    return (
        <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={cn(
                "relative inline-flex h-8 w-8 items-center justify-center rounded-lg",
                "bg-accent/50 hover:bg-accent text-foreground",
                "transition-all duration-200 ease-in-out",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "hover:scale-105 active:scale-95",
                className
            )}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
            <Sun
                className={cn(
                    "h-4 w-4 transition-all duration-300",
                    isDark
                        ? "rotate-90 scale-0 opacity-0"
                        : "rotate-0 scale-100 opacity-100"
                )}
            />
            <Moon
                className={cn(
                    "absolute h-4 w-4 transition-all duration-300",
                    isDark
                        ? "rotate-0 scale-100 opacity-100"
                        : "-rotate-90 scale-0 opacity-0"
                )}
            />
        </button>
    );
}

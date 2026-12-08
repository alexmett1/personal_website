"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, User, Briefcase, FileText, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { RESUME_URL } from "@/lib/site"

const navItems = [
  { name: "Home", url: "/", icon: Home },
  { name: "Work", url: "/projects", icon: Briefcase },
  { name: "About", url: "/about", icon: User },
  { name: "Résumé", url: RESUME_URL, icon: FileText, external: true },
  { name: "Contact", url: "/contact", icon: Mail },
]

interface NavBarProps {
  className?: string
}

export function NavBar({ className }: NavBarProps) {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed z-50 left-1/2 -translate-x-1/2",
        "top-6 bottom-auto",
        "max-md:top-auto max-md:bottom-6",
        className
      )}
    >
      <ul className="flex items-center gap-1 bg-card/85 border border-border backdrop-blur-lg py-1.5 px-2 rounded-full">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = !item.external && pathname === item.url
          const itemClass = cn(
            "relative px-3 py-2 rounded-full text-sm font-medium transition-colors",
            "flex items-center gap-2",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
          )
          const inner = (
            <>
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-accent-soft"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="relative z-10 hidden md:inline">{item.name}</span>
            </>
          )

          return (
            <li key={item.name}>
              {item.external ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className={itemClass}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  href={item.url}
                  aria-label={item.name}
                  aria-current={isActive ? "page" : undefined}
                  className={itemClass}
                >
                  {inner}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

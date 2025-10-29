"use client"

import { useState } from "react"
import Link from "next/link"

interface HeaderProps {
  isScrolled: boolean
}

export default function Header({ isScrolled }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center font-bold text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
            P
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            PredictX
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#how" className="text-foreground/70 hover:text-primary transition-colors duration-300">
            How It Works
          </Link>
          <Link href="#leaderboard" className="text-foreground/70 hover:text-primary transition-colors duration-300">
            Leaderboard
          </Link>
          <Link href="#" className="text-foreground/70 hover:text-primary transition-colors duration-300">
            Docs
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105">
            Sign In
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-card rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-card border-b border-border">
          <div className="px-4 py-4 space-y-4">
            <Link href="#how" className="block text-foreground/70 hover:text-primary transition-colors">
              How It Works
            </Link>
            <Link href="#leaderboard" className="block text-foreground/70 hover:text-primary transition-colors">
              Leaderboard
            </Link>
            <button className="w-full px-4 py-2 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/50 transition-all">
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

"use client"

import { useEffect, useState } from "react"

export default function HowItWorks() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepIndex = Number.parseInt(entry.target.getAttribute("data-step") || "0")
            setVisibleSteps((prev) => [...new Set([...prev, stepIndex])])
          }
        })
      },
      { threshold: 0.3 },
    )

    document.querySelectorAll("[data-step]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: 1,
      title: "Track Trends",
      description: "Monitor real-time data on tech stocks and trending influencers",
      icon: "📊",
    },
    {
      number: 2,
      title: "Make Predictions",
      description: "Place your bets on which will trend tomorrow with simulation points",
      icon: "🎯",
    },
    {
      number: 3,
      title: "Win Rewards",
      description: "Earn points for correct predictions and climb the global leaderboard",
      icon: "🏆",
    },
    {
      number: 4,
      title: "Compete Daily",
      description: "New predictions reset every 24 hours for fresh competition",
      icon: "⚡",
    },
  ]

  return (
    <section id="how" className="relative py-20 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(102,204,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(102,204,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">How </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">It Works</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Four simple steps to become a prediction master
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              data-step={index}
              className={`group relative transition-all duration-700 ${
                visibleSteps.includes(index) ? "animate-slide-up" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

              <div className="relative bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 rounded-2xl p-8 transition-all duration-300 group-hover:bg-card/80 group-hover:shadow-xl group-hover:shadow-primary/20">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/40 group-hover:to-accent/40 transition-all duration-300">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">
                        Step {step.number}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Connection lines */}
        <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <line x1="250" y1="150" x2="750" y2="150" stroke="url(#gradient)" strokeWidth="2" opacity="0.2" />
            <line x1="750" y1="150" x2="750" y2="450" stroke="url(#gradient)" strokeWidth="2" opacity="0.2" />
            <line x1="750" y1="450" x2="250" y2="450" stroke="url(#gradient)" strokeWidth="2" opacity="0.2" />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(102, 204, 255)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="rgb(102, 204, 255)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}

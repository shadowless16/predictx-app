"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const floatingCards = [
    { id: 1, name: "AAPL", change: "+12.5%", position: "top-20 left-10", delay: 0 },
    { id: 2, name: "TSLA", change: "+8.3%", position: "top-40 right-20", delay: 0.2 },
    { id: 3, name: "NVDA", change: "+15.2%", position: "bottom-32 left-20", delay: 0.4 },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(102,204,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(102,204,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-20 animate-pulse" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Floating cards */}
        {mounted &&
          floatingCards.map((card) => (
            <div
              key={card.id}
              className={`absolute ${card.position} animate-float`}
              style={{ animationDelay: `${card.delay}s` }}
            >
              <div className="bg-card/40 backdrop-blur-md border border-primary/30 rounded-lg px-4 py-3 hover:bg-card/60 hover:border-primary/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 cursor-pointer group">
                <div className="text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                  {card.name}
                </div>
                <div className="text-xs text-foreground/70 group-hover:text-foreground transition-colors">
                  {card.change}
                </div>
              </div>
            </div>
          ))}

        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-foreground">Predict</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse-glow">
              Tomorrow's Winners
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Guess which tech stocks and influencers will trend next. Earn simulation points, climb the leaderboard, and
            prove your prediction skills.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-full hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 group flex items-center justify-center gap-2">
              Enter the Arena
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30">
              Learn More
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-foreground/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Real-time Predictions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>No Crypto Required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Simulation Points Only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

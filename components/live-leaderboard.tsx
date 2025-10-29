"use client"

import { useEffect, useState } from "react"

interface LeaderboardEntry {
  rank: number
  name: string
  points: number
  predictions: number
  accuracy: number
  avatar: string
  trend: "up" | "down" | "stable"
}

export default function LiveLeaderboard() {
  const [mounted, setMounted] = useState(false)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])

  useEffect(() => {
    setMounted(true)

    // Mock leaderboard data
    const mockData: LeaderboardEntry[] = [
      { rank: 1, name: "AlexPredicts", points: 4850, predictions: 28, accuracy: 89, avatar: "🎯", trend: "up" },
      { rank: 2, name: "TrendMaster", points: 4620, predictions: 26, accuracy: 85, avatar: "📈", trend: "up" },
      { rank: 3, name: "DataDriven", points: 4390, predictions: 25, accuracy: 82, avatar: "📊", trend: "stable" },
      { rank: 4, name: "StockGuru", points: 4120, predictions: 24, accuracy: 78, avatar: "💡", trend: "down" },
      { rank: 5, name: "PredictPro", points: 3950, predictions: 22, accuracy: 76, avatar: "⚡", trend: "up" },
      { rank: 6, name: "MarketWiz", points: 3780, predictions: 21, accuracy: 74, avatar: "🔮", trend: "stable" },
    ]

    setLeaderboard(mockData)
  }, [])

  return (
    <section id="leaderboard" className="relative py-20 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(102,204,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(102,204,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Live </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Leaderboard</span>
          </h2>
          <p className="text-lg text-foreground/60">Top predictors competing for glory</p>
        </div>

        <div className="bg-card/30 backdrop-blur-md border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-card/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground/70">Player</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground/70">Points</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground/70">Predictions</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground/70">Accuracy</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground/70">Trend</th>
                </tr>
              </thead>
              <tbody>
                {mounted &&
                  leaderboard.map((entry, index) => (
                    <tr
                      key={entry.rank}
                      className="border-b border-border/50 hover:bg-card/50 transition-all duration-300 group cursor-pointer"
                      style={{
                        animation: `slide-up 0.6s ease-out ${index * 0.1}s both`,
                      }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                              entry.rank === 1
                                ? "bg-gradient-to-br from-yellow-500 to-yellow-600 text-white"
                                : entry.rank === 2
                                  ? "bg-gradient-to-br from-gray-400 to-gray-500 text-white"
                                  : entry.rank === 3
                                    ? "bg-gradient-to-br from-orange-500 to-orange-600 text-white"
                                    : "bg-primary/20 text-primary"
                            }`}
                          >
                            {entry.rank}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{entry.avatar}</span>
                          <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {entry.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-bold text-primary group-hover:text-accent transition-colors">
                          {entry.points.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-foreground/70 group-hover:text-foreground transition-colors">
                        {entry.predictions}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-semibold group-hover:bg-primary/40 transition-colors">
                          {entry.accuracy}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`text-lg ${entry.trend === "up" ? "🔺" : entry.trend === "down" ? "🔻" : "➡️"}`}
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { label: "Active Players", value: "12.5K", icon: "👥" },
            { label: "Daily Predictions", value: "48.2K", icon: "📊" },
            { label: "Avg Accuracy", value: "76.8%", icon: "🎯" },
          ].map((stat, index) => (
            <div
              key={index}
              className="group bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              style={{
                animation: `slide-up 0.6s ease-out ${0.3 + index * 0.1}s both`,
              }}
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{stat.icon}</div>
              <div className="text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors">
                {stat.label}
              </div>
              <div className="text-2xl font-bold text-primary group-hover:text-accent transition-colors mt-2">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

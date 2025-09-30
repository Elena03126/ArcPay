"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(0)

  const phases = [
    {
      phase: "Phase 1",
      timeline: "0–12 months",
      title: "B2B Market Entry",
      description:
        "Rapidly provide stablecoin payment solutions to merchants in digital entertainment, gaming, and creator economy.",
      features: [
        "Cross-border B2C payments/receipts",
        "MVP product launch through seed users",
        "Regulatory compliance framework",
      ],
      status: "In Progress",
    },
    {
      phase: "Phase 2",
      timeline: "12–24 months",
      title: "B2C Flywheel",
      description:
        "Develop wallets and co-branded stablecoin cards, driving consumer-side user growth through merchant network.",
      features: ["Stablecoin wallets & embedded wallets", "Co-branded stablecoin cards", "Multi-currency accounts"],
      status: "Planned",
    },
    {
      phase: "Phase 3",
      timeline: "24–36 months",
      title: "Payment Network",
      description:
        "Build a payment network connecting Web2 and Web3, establishing settlement and clearing infrastructure.",
      features: ["Stablecoin settlement network", "Connect major stablecoin wallets", "DeFi and financial services"],
      status: "Future",
    },
  ]

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Development <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Our strategic path to building the next-generation stablecoin payment network over the next 36 months.
          </p>
        </div>

        {/* Timeline Visual */}
        <div className="relative mb-16">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary/30 transform -translate-y-1/2" />

          {/* Timeline Nodes */}
          <div className="relative flex justify-between items-center">
            {phases.map((phase, index) => (
              <div
                key={index}
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => setActivePhase(index)}
              >
                <div
                  className={`w-6 h-6 rounded-full border-4 transition-all duration-300 ${
                    index <= activePhase
                      ? "bg-primary border-primary shadow-lg shadow-primary/50"
                      : "bg-background border-muted-foreground/30"
                  } ${index === activePhase ? "scale-125" : "group-hover:scale-110"}`}
                />
                <div className="mt-4 text-center">
                  <Badge variant={index === activePhase ? "default" : "secondary"} className="mb-2">
                    {phase.phase}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{phase.timeline}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Phase Details */}
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <CardContent className="relative p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="outline" className="text-primary border-primary">
                    {phases[activePhase].status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{phases[activePhase].timeline}</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">{phases[activePhase].title}</h3>
                <p className="text-lg text-muted-foreground mb-6">{phases[activePhase].description}</p>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold mb-4">Key Deliverables</h4>
                {phases[activePhase].features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

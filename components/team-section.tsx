"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp } from "lucide-react"

export function TeamSection() {
  const [showFullTeam, setShowFullTeam] = useState(false)

  const leadershipTeam = [
    {
      name: "Adam Liu",
      role: "Co-Founder & CEO",
      education: "University of Toronto",
      experience: [
        "Alibaba Cloud International, IoT Business Director",
        "Ant International, Head of Cross-Border Remittance",
        "Accenture, Director",
      ],
      focus: "Strategy, fundraising, global market expansion",
      achievements: "Led teams to achieve global market 0→1 breakthroughs",
    },
    {
      name: "Stone Zhang",
      role: "Co-Founder & CPO",
      education: "MBA, Zhejiang University",
      experience: [
        "Ant Financial / Alipay (18 years, P9 level)",
        "Product Director, Open Ecosystem Division",
        "Led Alipay cross-border remittance (Hong Kong → Philippines)",
      ],
      focus: "Product, compliance, payment system design",
      achievements: "Contributed to Alipay surpassing 1 billion active users",
    },
  ]

  const coreTeam = [
    {
      name: "Zhang Paul",
      role: "Lead Engineer",
      focus: "Technical architecture and blockchain integration",
      experience: ["Full-stack development", "Blockchain protocols", "Payment systems"],
    },
    {
      name: "Qiao Shu",
      role: "Senior Engineer",
      focus: "Engineering and R&D",
      experience: ["Backend systems", "API development", "Security protocols"],
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Our <span className="gradient-text">Leadership Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Experienced leaders from top fintech companies with proven track records in building global payment systems.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {leadershipTeam.map((member, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardContent className="relative p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                    <Badge variant="secondary" className="mb-2">
                      {member.role}
                    </Badge>
                    <p className="text-muted-foreground text-sm">{member.education}</p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-primary">Key Achievement</h4>
                  <p className="text-sm text-muted-foreground italic">{member.achievements}</p>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Previous Experience</h4>
                  <div className="space-y-2">
                    {member.experience.map((exp, expIndex) => (
                      <div key={expIndex} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{exp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">
                    <span className="font-medium text-primary">Current Focus:</span> {member.focus}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Core Team (Expandable) */}
        {showFullTeam && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center mb-8">Core Team Members</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coreTeam.map((member, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white font-bold">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <h4 className="font-bold">{member.name}</h4>
                        <p className="text-primary text-sm">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{member.focus}</p>
                    <div className="flex flex-wrap gap-2">
                      {member.experience.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="text-center">
          <Button size="lg" variant="outline" onClick={() => setShowFullTeam(!showFullTeam)} className="group">
            {showFullTeam ? "Hide Team Details" : "View Full Team"}
            {showFullTeam ? (
              <ChevronUp className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
            )}
          </Button>
        </div>
      </div>
    </section>
  )
}

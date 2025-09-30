import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Users, Network } from "lucide-react"

export function AboutSection() {
  const strategySteps = [
    {
      icon: Target,
      title: "B2B Market Entry",
      description:
        "Targeting merchants with acute pain points in digital entertainment, gaming, and creator economy sectors.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "B2C Synergy",
      description: "Launch consumer-facing stablecoin wallets and activate the C-to-B network effect flywheel.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Network,
      title: "Payment Network",
      description:
        "Build a settlement and clearing payment network for the stablecoin era, benchmarking against industry leaders.",
      color: "from-emerald-500 to-teal-500",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">ArcPay</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance">
            We provide low-cost, efficient, and compliant payment solutions for cross-border payments, the creator
            economy, gaming, and digital entertainment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Card className="gradient-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground mb-6">
                  ArcPay is an emerging fintech company headquartered in Hong Kong, under Unifra International Limited,
                  that aspires to become the "Visa/Master/Alipay+ of the stablecoin era."
                </p>
                <p className="text-muted-foreground mb-6">
                  We implement a three-step strategy: B2B entry → B2C linkage → Building a clearing & settlement network
                  to establish a new payment infrastructure in a multi-trillion-dollar market.
                </p>
                <Button variant="outline">Learn More</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-8">Our Strategic Approach</h3>
            {strategySteps.map((step, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-6">
                  {/* Icon with gradient background */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Connecting line (except for last item) */}
                {index < strategySteps.length - 1 && (
                  <div className="ml-8 mt-6 mb-2">
                    <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp } from "lucide-react"

export function WhyArcPaySection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            The payment network that actually <span className="gradient-text">makes sense</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            While others talk about the future of payments, we're building it. Here's what makes ArcPay different from
            everything else out there.
          </p>
        </div>

        <div className="space-y-16">
          {/* Cost Comparison */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Stop bleeding money on fees</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Traditional payment processors are stuck in the past, charging merchants 4-8% per transaction. We've
                rebuilt payments from the ground up using stablecoins, cutting costs by up to 85%.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>Traditional: 4-8%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>ArcPay: 0.6-1.2%</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">85%</div>
                <div className="text-muted-foreground text-sm">Average savings on transaction fees</div>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="text-lg font-semibold">$10K monthly volume</div>
                  <div className="text-sm text-muted-foreground">Save ~$3,400/month</div>
                </div>
              </div>
            </div>
          </div>

          {/* Speed Comparison */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10 lg:order-1">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">Minutes</div>
                <div className="text-muted-foreground text-sm mb-4">vs T+3 to T+7 days</div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Traditional</span>
                    <span className="text-red-400">3-7 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ArcPay</span>
                    <span className="text-green-400">2-5 minutes</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 lg:order-2">
              <h3 className="text-2xl font-bold mb-4">Get paid when you should</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Why wait days for your money? Our stablecoin infrastructure settles payments in minutes, not days. Your
                cash flow stays healthy, and you can reinvest profits immediately.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-green-400" />
                <span>Improve cash flow by up to 700%</span>
              </div>
            </div>
          </div>

          {/* Security & Compliance */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Built for the regulated world</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We're not cowboys—we're building the future of compliant payments. Operating under GENIUS Act, MiCA, and
                Hong Kong Stablecoin Law frameworks means you can scale globally without regulatory surprises.
              </p>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="font-medium text-primary">GENIUS Act</div>
                  <div className="text-muted-foreground">United States</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="font-medium text-primary">MiCA</div>
                  <div className="text-muted-foreground">European Union</div>
                </div>
                <div className="text-center p-3 bg-white/5 rounded-lg">
                  <div className="font-medium text-primary">Stablecoin Law</div>
                  <div className="text-muted-foreground">Hong Kong</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">0%</div>
                <div className="text-muted-foreground text-sm mb-4">Chargeback risk</div>
                <div className="text-sm">
                  <div className="font-medium mb-2">Trust Layer Protection</div>
                  <div className="text-muted-foreground text-xs">
                    Smart escrow + fair arbitration = no more chargeback headaches
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-20">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-bold mb-4">Ready to join the payment revolution?</h3>
            <p className="text-muted-foreground">
              Thousands of merchants are already saving money and time with ArcPay. See what we can do for your
              business.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 glow-effect group">
              Start saving today <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              See live demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

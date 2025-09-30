import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Globe, Shield } from "lucide-react"

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Built for <span className="gradient-text">everyone</span> in the payment ecosystem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Whether you're a merchant looking to reduce costs, a user seeking better payment experiences, or an
            enterprise needing compliant solutions—we've got you covered.
          </p>
        </div>

        <div className="space-y-24">
          {/* Merchants Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Globe className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold">For Merchants</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Stop losing money to excessive fees and slow settlements. Our payment infrastructure lets you accept
                stablecoin payments globally with just a few lines of code.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Instant global reach</p>
                    <p className="text-sm text-muted-foreground">
                      Accept payments from anywhere in the world, instantly
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Smart dispute protection</p>
                    <p className="text-sm text-muted-foreground">Our Trust Layer eliminates chargeback headaches</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Flexible settlement</p>
                    <p className="text-sm text-muted-foreground">Get paid in stablecoins or fiat, your choice</p>
                  </div>
                </div>
              </div>
              <Button className="group">
                Start integrating <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">0.6-1.2%</div>
                  <div className="text-muted-foreground mb-4">vs 4-8% traditional fees</div>
                  <div className="text-2xl font-bold text-green-400 mb-2">Minutes</div>
                  <div className="text-muted-foreground">vs T+3 to T+7 settlement</div>
                </div>
              </div>
            </div>
          </div>

          {/* Users Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Zap className="h-6 w-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold">For Users</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Finally, a way to actually use your stablecoins for everyday purchases. Enjoy the familiar Web2
                experience with Web3 benefits.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Familiar wallet experience</p>
                    <p className="text-sm text-muted-foreground">
                      No complex crypto interfaces—just simple, intuitive design
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Spend anywhere</p>
                    <p className="text-sm text-muted-foreground">
                      Use your stablecoin cards at any Visa/Mastercard merchant
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                  <div>
                    <p className="font-medium">Easy conversions</p>
                    <p className="text-sm text-muted-foreground">
                      Switch between stablecoins and fiat whenever you need
                    </p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="group border-purple-400/50 hover:bg-purple-400/10 bg-transparent">
                Get your wallet <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="lg:order-1 relative">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm">USDC Balance</span>
                    <span className="font-mono">$2,450.00</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-sm">Available to spend</span>
                    <span className="font-mono text-green-400">$2,450.00</span>
                  </div>
                  <Button size="sm" className="w-full">
                    Send Payment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprises Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <Shield className="h-6 w-6 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold">For Enterprises</h3>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Scale your business globally without the compliance headaches. Our modular solutions adapt to your
                industry's specific needs.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium text-green-400 mb-1">Creator Economy</div>
                  <div className="text-xs text-muted-foreground">Global payouts, instant settlements</div>
                </div>
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium text-green-400 mb-1">Gaming & Digital</div>
                  <div className="text-xs text-muted-foreground">In-game purchases, rewards</div>
                </div>
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium text-green-400 mb-1">SaaS Platforms</div>
                  <div className="text-xs text-muted-foreground">Subscription billing, global reach</div>
                </div>
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="text-sm font-medium text-green-400 mb-1">E-commerce</div>
                  <div className="text-xs text-muted-foreground">Cross-border sales, low fees</div>
                </div>
              </div>
              <Button variant="outline" className="group border-green-400/50 hover:bg-green-400/10 bg-transparent">
                Explore enterprise solutions{" "}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <div className="text-center space-y-6">
                  <div>
                    <div className="text-3xl font-bold text-green-400 mb-1">$350B+</div>
                    <div className="text-sm text-muted-foreground">Target market size</div>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <div>
                    <div className="text-2xl font-bold text-teal-400 mb-1">Full Compliance</div>
                    <div className="text-sm text-muted-foreground">GENIUS Act, MiCA, HK Stablecoin Law</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

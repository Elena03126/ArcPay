import { Card, CardContent } from "@/components/ui/card"

export function MarketSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            A Massive <span className="gradient-text">Market Opportunity</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Positioned at the center of a multi-trillion-dollar transformation in global payments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center relative overflow-hidden">
            <CardContent className="p-8">
              <div className="mb-4">
                <div className="text-5xl font-bold gradient-text mb-2">$2.1T</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Total Addressable Market</div>
              </div>
              <h3 className="font-semibold mb-3">Global SMB Payments</h3>
              <p className="text-muted-foreground text-sm">
                Projected annual size of the global SMB B2B and B2C cross-border payments market by 2026.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center relative overflow-hidden">
            <CardContent className="p-8">
              <div className="mb-4">
                <div className="text-5xl font-bold gradient-text mb-2">$350B+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">
                  Serviceable Available Market
                </div>
              </div>
              <h3 className="font-semibold mb-3">Digital Economy</h3>
              <p className="text-muted-foreground text-sm">
                Our initial target market including creator economy, global SaaS, and digital gaming sectors.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center relative overflow-hidden">
            <CardContent className="p-8">
              <div className="mb-4">
                <div className="text-5xl font-bold gradient-text mb-2">$5B</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">
                  Serviceable Obtainable Market
                </div>
              </div>
              <h3 className="font-semibold mb-3">24-Month Target</h3>
              <p className="text-muted-foreground text-sm">
                The target annual transaction volume we plan to achieve within the first 24 months of operation.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

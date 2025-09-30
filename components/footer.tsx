import Link from "next/link"

export function Footer() {
  const footerSections = [
    {
      title: "Solutions",
      links: [
        { name: "Merchant Payments", href: "#" },
        { name: "Stablecoin Wallets", href: "#" },
        { name: "Co-branded Cards", href: "#" },
        { name: "Multi-currency Accounts", href: "#" },
        { name: "DeFi & Financial Services", href: "#" },
      ],
    },
    {
      title: "Technology",
      links: [
        { name: "API Integration", href: "#" },
        { name: "On-chain Settlement", href: "#" },
        { name: "Smart Escrow & Arbitration", href: "#" },
        { name: "Compliance Infrastructure", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#" },
        { name: "Leadership Team", href: "#" },
        { name: "Careers", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog / Updates", href: "#" },
        { name: "Whitepaper", href: "#" },
        { name: "Regulatory Compliance", href: "#" },
      ],
    },
  ]

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold gradient-text">
              ArcPay
            </Link>
            <p className="text-muted-foreground mt-4 text-sm">
              Building the new generation of stablecoin payment network for global commerce.
            </p>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2025 ArcPay. All rights reserved. Under Unifra International Limited.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

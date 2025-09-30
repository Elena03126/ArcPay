"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold gradient-text">
              ArcPay
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                Solutions
              </Link>
              <Link href="#technology" className="text-muted-foreground hover:text-foreground transition-colors">
                Technology
              </Link>
              <Link href="#company" className="text-muted-foreground hover:text-foreground transition-colors">
                Company
              </Link>
              <Link href="#resources" className="text-muted-foreground hover:text-foreground transition-colors">
                Resources
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="#contact">Contact Us</Link>
            </Button>
            <Button className="bg-primary hover:bg-primary/90 glow-effect">Get Started</Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

import { Phone, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTABanner() {
  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 border border-secondary/50 rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 border border-secondary/30 rounded-full" />
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 text-secondary/10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <Zap className="w-6 h-6 text-secondary" />
              <span className="text-secondary font-semibold">Fast Response</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground text-balance">
              Need an Electrician Today?
            </h2>
            <p className="text-primary-foreground/70 mt-2 text-lg">
              Call now for fast, reliable service!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:0721516206">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Call 072 151 6206
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

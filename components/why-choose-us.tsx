import { Clock, DollarSign, CheckCircle2, Heart, ThumbsUp } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Reliable & Punctual",
    description: "We value your time and always arrive on schedule, ready to work.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Competitive rates without compromising on quality or safety.",
  },
  {
    icon: CheckCircle2,
    title: "High-Quality Materials",
    description: "We only use certified, durable materials for lasting results.",
  },
  {
    icon: Heart,
    title: "Excellent Service",
    description: "Customer satisfaction is our priority from start to finish.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted by Locals",
    description: "Recommended by homeowners and businesses across East Rand.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold mb-3">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            The Collen Electrician Difference
          </h2>
          <p className="text-muted-foreground text-lg">
            We go above and beyond to deliver exceptional electrical services that you can rely on.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="text-center p-6 rounded-xl bg-card border border-border/50 hover:border-secondary/50 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <reason.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

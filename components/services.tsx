import { Wrench, Lightbulb, Search, Settings, AlertTriangle, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Wrench,
    title: "Electrical Repairs",
    description: "Quick and reliable repairs for all your electrical issues, from faulty wiring to broken outlets.",
  },
  {
    icon: Lightbulb,
    title: "Installations",
    description: "Professional installation of lights, plugs, DB boards, and complete electrical systems.",
  },
  {
    icon: Search,
    title: "Fault Finding",
    description: "Expert diagnosis to identify and resolve electrical faults efficiently and safely.",
  },
  {
    icon: Settings,
    title: "Maintenance",
    description: "Regular maintenance services to keep your electrical systems running smoothly and safely.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Services",
    description: "24/7 emergency electrical services for urgent issues that cannot wait.",
  },
  {
    icon: Zap,
    title: "Power Solutions",
    description: "Complete power solutions including backup systems and surge protection.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold mb-3">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Professional Electrical Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From simple repairs to complex installations, we provide comprehensive electrical services 
            for residential and commercial properties.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-secondary/50 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const reviews = [
  {
    name: "John M.",
    location: "Boksburg",
    rating: 5,
    text: "Exceptional service, very reliable! Collen fixed our electrical fault quickly and professionally. Highly recommended!",
  },
  {
    name: "Sarah K.",
    location: "Benoni",
    rating: 5,
    text: "Best electrician in East Rand! Fair pricing and excellent workmanship. Will definitely use again.",
  },
  {
    name: "David P.",
    location: "Kempton Park",
    rating: 5,
    text: "Efficient and precise work. Collen installed new lights throughout our house and did an amazing job.",
  },
  {
    name: "Lisa T.",
    location: "Boksburg",
    rating: 4,
    text: "Very professional and punctual. Fixed our DB board issues same day. Great communication throughout.",
  },
  {
    name: "Michael R.",
    location: "Springs",
    rating: 5,
    text: "Called for an emergency and Collen was there within the hour. Lifesaver! Excellent service.",
  },
  {
    name: "Amanda V.",
    location: "Edenvale",
    rating: 5,
    text: "Quality work at affordable prices. Collen is honest, reliable, and does fantastic electrical work.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-secondary text-secondary" : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold mb-3">Customer Reviews</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            {"Don't just take our word for it. Here's what our satisfied customers have to say about our services."}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 border-border/50 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-secondary/30 mb-4" />
                <p className="text-foreground mb-4 text-pretty">{`"${review.text}"`}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-foreground">{review.name}</div>
                    <div className="text-sm text-muted-foreground">{review.location}</div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-card px-8 py-4 rounded-full border border-border/50 shadow-sm">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < 4 ? "fill-secondary text-secondary" : i === 4 ? "fill-secondary/50 text-secondary" : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-foreground font-semibold">4.4 out of 5</span>
            <span className="text-muted-foreground">based on 17 reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}

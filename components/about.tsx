import { Shield, Award, Users } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <span className="inline-block text-secondary font-semibold mb-3">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Your Trusted Local Electrician in East Rand
            </h2>
            <p className="text-muted-foreground text-lg mb-6 text-pretty">
              Collen Electrician is a trusted local expert serving the East Rand. Known for reliability, 
              precision, and affordable pricing, Collen ensures every job is done safely and professionally. 
              With years of experience in residential and commercial electrical work, we have built a 
              reputation for excellence in the Boksburg area.
            </p>
            <p className="text-muted-foreground text-lg mb-8 text-pretty">
              We believe in honest pricing, quality workmanship, and customer satisfaction. Every project, 
              big or small, receives our full attention and expertise.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Projects Done</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">4.4</div>
                <div className="text-sm text-muted-foreground">Star Rating</div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Licensed & Insured</h3>
                  <p className="text-muted-foreground text-sm">
                    Fully licensed electrician with comprehensive insurance coverage for your peace of mind.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Quality Guaranteed</h3>
                  <p className="text-muted-foreground text-sm">
                    We use only high-quality materials and guarantee all our work for your satisfaction.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Local & Trusted</h3>
                  <p className="text-muted-foreground text-sm">
                    Proudly serving Boksburg and the East Rand community with personalized service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

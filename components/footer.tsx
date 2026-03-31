import { Zap, Phone, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-secondary-foreground" />
              </div>
              <span className="font-bold text-lg">Collen Electrician</span>
            </div>
            <p className="text-background/70 text-sm">
              Your trusted local electrician in Boksburg and the East Rand. Professional, reliable, and affordable electrical services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-background/70 text-sm">Electrical Repairs</li>
              <li className="text-background/70 text-sm">Installations</li>
              <li className="text-background/70 text-sm">Fault Finding</li>
              <li className="text-background/70 text-sm">Maintenance</li>
              <li className="text-background/70 text-sm">Emergency Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:0721516206" className="text-background/70 hover:text-secondary transition-colors text-sm">
                  072 151 6206
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-background/70 text-sm">Boksburg, East Rand</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-background/70 text-sm">Open Daily until 8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} Collen Electrician. All rights reserved.
            </p>
            <p className="text-background/50 text-sm">
              Serving Boksburg, Benoni, Kempton Park, Springs & East Rand
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

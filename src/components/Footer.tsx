import {
  Package,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-10 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src="/android-chrome-192x192.png" // or /logo.png
                  alt="globox.ae logo"
                  className="h-full w-full object-contain transform origin-center scale-[1.14]"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">globox.ae</h3>
                <p className="text-sm text-primary-foreground/80">
                  Global Procurement Partner
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Your trusted UAE-based procurement and sourcing company connecting
              businesses worldwide with verified suppliers. Making global
              procurement simple, transparent, and cost-effective.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                <Twitter className="h-5 w-5" />
              </div>
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors cursor-pointer">
                <Facebook className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a
                  href="#services"
                  className="hover:text-accent transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="hover:text-accent transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  className="hover:text-accent transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="#global-network"
                  className="hover:text-accent transition-colors"
                >
                  Global Network
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-accent transition-colors"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span className="text-sm"><a href="mailto:globox.ae@gmail.com">globox.ae@gmail.com</a></span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-sm"><a href="tel: +971526495676">+971 56 471 2209</a></span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" />
                <span className="text-sm">Dubai, UAE</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-medium mb-2">Business Hours</h5>
              <div className="text-sm text-primary-foreground/80">
                <p>Monday - Friday: 9:00 AM - 6:00 PM GST</p>
                <p>Saturday: 9:00 AM - 2:00 PM GST</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="md:flex justify-between items-center">
            <div className="text-sm text-primary-foreground/80 mb-4 md:mb-0">
              <p>&copy; 2024 globox.ae. All rights reserved.</p>
            </div>
            <div className="flex gap-6 text-sm text-primary-foreground/80">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

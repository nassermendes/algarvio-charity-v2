import Link from "next/link";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-card/50">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-algarvio-gold" />
              <span className="text-lg font-bold font-serif text-algarvio-gold">
                Algarvio Charity
              </span>
            </div>
            <p className="text-sm text-foreground/70">
              Making a difference in the Algarve region through community support and charitable initiatives.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2 text-foreground/70">
                <Mail className="h-4 w-4 text-algarvio-gold" />
                <span>info@algarviocharity.org</span>
              </li>
              <li className="flex items-center space-x-2 text-foreground/70">
                <Phone className="h-4 w-4 text-algarvio-gold" />
                <span>+351 123 456 789</span>
              </li>
              <li className="flex items-center space-x-2 text-foreground/70">
                <MapPin className="h-4 w-4 text-algarvio-gold" />
                <span>Algarve, Portugal</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-foreground/70 hover:text-algarvio-gold transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="text-center text-sm text-foreground/70">
            <p>&copy; {new Date().getFullYear()} Algarvio Charity. All rights reserved.</p>
            <p className="mt-2">
              Registered charity in Portugal. Making a difference, one donation at a time.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

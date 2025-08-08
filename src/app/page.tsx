import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, HandHeart } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-algarvio-charcoal via-algarvio-charcoal-light to-algarvio-charcoal">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23C9A227" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        
        <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto max-w-4xl">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-algarvio-gold mb-6">
                Making a Difference
                <br />
                <span className="text-foreground">in the Algarve</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto">
                Your generosity creates lasting change. Every donation helps us support vital causes and transform lives across the Algarve region.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-algarvio-gold text-algarvio-charcoal hover:bg-algarvio-gold-light text-lg px-8 py-3"
                >
                  <Link href="/donate" className="flex items-center space-x-2">
                    <Heart className="h-5 w-5" />
                    <span>Donate Now</span>
                  </Link>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-algarvio-gold text-algarvio-gold hover:bg-algarvio-gold hover:text-algarvio-charcoal text-lg px-8 py-3"
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-algarvio-gold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              See how your support makes a real difference in our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 bg-algarvio-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-algarvio-gold" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Community Support</h3>
              <p className="text-foreground/70">
                Supporting local families and individuals in need across the Algarve region.
              </p>
            </div>

            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 bg-algarvio-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-algarvio-gold" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Environmental Care</h3>
              <p className="text-foreground/70">
                Protecting and preserving the natural beauty of the Algarve for future generations.
              </p>
            </div>

            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 bg-algarvio-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HandHeart className="h-8 w-8 text-algarvio-gold" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Direct Impact</h3>
              <p className="text-foreground/70">
                Every donation goes directly to supporting causes that matter most to our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-algarvio-gold to-algarvio-gold-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-serif font-bold text-algarvio-charcoal mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-algarvio-charcoal/80 mb-8 max-w-2xl mx-auto">
              Join thousands of supporters who are helping us create lasting change in the Algarve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-algarvio-charcoal text-algarvio-gold hover:bg-algarvio-charcoal-light text-lg px-8 py-3"
              >
                <Link href="/donate">Start Donating</Link>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-algarvio-charcoal text-algarvio-charcoal hover:bg-algarvio-charcoal hover:text-algarvio-gold text-lg px-8 py-3"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

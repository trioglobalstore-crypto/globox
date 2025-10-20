import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, Phone, MapPin, ArrowRight, Clock, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">📞 Ready to Start Sourcing?</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Contact globox.ae today and discover how we can transform your global procurement process
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-primary-foreground/80"><a href="mailto:globox.ae@gmail.com">globox.ae@gmail.com</a>
</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Phone/WhatsApp</p>
                    <p className="text-primary-foreground/80"><a href="tel: +971526495676">+971 56 471 2209</a></p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-primary-foreground/80">Dubai, UAE</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Facts */}
            <div className="bg-primary-foreground/10 rounded-lg p-6">
              <h4 className="font-bold mb-4">Why Choose Us?</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  <span>24-48 hour response time</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-accent" />
                  <span>Free consultation & quotes</span>
                </div>
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-accent" />
                  <span>No upfront costs</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white text-foreground">
              <CardHeader>
                <CardTitle>Get Your Free Quote</CardTitle>
                <p className="text-muted-foreground">Tell us about your procurement needs and we'll get back to you within 24 hours</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name *" required />
                  <Input placeholder="Last Name *" required />
                </div>
                <Input placeholder="Email Address *" type="email" required />
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Company Name *" required />
                  <Input placeholder="Phone Number" />
                </div>
                <Input placeholder="Product Category (e.g., Electronics, Auto Parts)" />
                <Textarea 
                  placeholder="Describe your procurement needs, quantities, specifications, target budget, and delivery requirements..." 
                  rows={5} 
                />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" id="terms" className="rounded" />
                  <label htmlFor="terms">
                    I agree to be contacted by globox.ae regarding my procurement needs
                  </label>
                </div>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                  Send Inquiry & Get Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="text-center mt-12 border-t border-primary-foreground/20 pt-8">
          <p className="text-lg font-medium mb-2">
            globox.ae – Your Global Partner in Procurement
          </p>
          <p className="text-primary-foreground/80">
            Making international procurement simple, transparent, and cost-effective
          </p>
        </div>
      </div>
    </section>
  );
}
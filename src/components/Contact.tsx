import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-bold text-navy mb-6">
              Quick Contact
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              If you have any enquires, email us using the form and we will get back.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-1" />
                <a href="mailto:info@eduplusconsult.org" className="text-muted-foreground hover:text-primary">
                  info@eduplusconsult.org
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1" />
                <a href="tel:+2348035634973" className="text-muted-foreground hover:text-primary">
                  +234 803 5634 973
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-start gap-3 mb-2">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <span className="font-semibold text-navy">LAGOS OFFICE:</span>
                </div>
                <p className="text-muted-foreground ml-8">
                  Plot 323, Odusami Street, Off Wempco Road, Ogba.
                </p>
              </div>

              <div>
                <div className="flex items-start gap-3 mb-2">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <span className="font-semibold text-navy">ABUJA OFFICE:</span>
                </div>
                <p className="text-muted-foreground ml-8">
                  7, Yaounde Street, Off Aminu Kano, Wuse 2
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background rounded-2xl p-8 shadow-card">
            <h3 className="text-2xl font-bold text-navy mb-2">
              Leave A Message
            </h3>
            <p className="text-muted-foreground mb-6">
              And we will get back to you soon!
            </p>
            
            <form className="space-y-4">
              <Input 
                placeholder="Your Name" 
                className="h-12"
              />
              <Input 
                type="email"
                placeholder="Your Email" 
                className="h-12"
              />
              <Input 
                placeholder="Subject" 
                className="h-12"
              />
              <Textarea 
                placeholder="Your Message" 
                className="min-h-32"
              />
              <Button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 h-12 text-lg"
              >
                SEND MESSAGE
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

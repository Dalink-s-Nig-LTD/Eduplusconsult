import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import contactBg from "@/assets/contact-hero-bg.jpg";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${contactBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-white">Contact Us</h1>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Quick Contact Info */}
            <div>
              <h2 className="text-4xl font-bold text-navy mb-6">Quick Contact</h2>
              <p className="text-muted-foreground mb-8">
                If you have any enquires, email us using the form and we will get back.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy mb-1">Email</h3>
                    <a href="mailto:info@eduplusconsult.org" className="text-muted-foreground hover:text-primary">
                      Info@eduplusconsult.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy mb-1">Phone</h3>
                    <a href="tel:+2349010692400" className="text-muted-foreground hover:text-primary">
                      +234 901-0692-400
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      Plot 232, Odusami Street, Off Wempco Road, Ogba, Lagos State
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-2">Leave A Message</h3>
              <p className="text-muted-foreground mb-8">And we will get back to you soon!</p>
              
              <form className="space-y-6">
                <div>
                  <Input 
                    type="text" 
                    placeholder="Name" 
                    className="w-full"
                  />
                </div>
                <div>
                  <Input 
                    type="email" 
                    placeholder="Email" 
                    className="w-full"
                  />
                </div>
                <div>
                  <Input 
                    type="text" 
                    placeholder="Subject" 
                    className="w-full"
                  />
                </div>
                <div>
                  <Textarea 
                    placeholder="Message" 
                    className="w-full min-h-[150px]"
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;

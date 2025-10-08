import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import instagram1 from "@/assets/instagram-1.png";
import instagram2 from "@/assets/instagram-2.png";
import instagram3 from "@/assets/instagram-3.png";
import instagram4 from "@/assets/instagram-4.png";
import instagram5 from "@/assets/instagram-5.png";
import instagram6 from "@/assets/instagram-6.png";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      {/* Instagram Feed Section */}
      <div className="border-b border-white/10 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram1} alt="Instagram post 1" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram2} alt="Instagram post 2" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram3} alt="Instagram post 3" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram4} alt="Instagram post 4" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram5} alt="Instagram post 5" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg overflow-hidden">
              <img src={instagram6} alt="Instagram post 6" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square bg-white/10 rounded-lg"></div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center text-2xl font-bold mb-4">
                <span className="text-primary">edu</span>
                <span className="text-secondary">plus</span>
                <span className="text-white/70 ml-1">consult</span>
              </div>
              <p className="text-white/70 mb-6 leading-relaxed">
                We Proffer World Class Solutions To Your Educational Challenges.....Navigate Through Our Website For Your Tailored Made Educational Advice.
              </p>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="text-xl font-bold mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <a href="mailto:Info@eduplusconsult.org" className="text-white/70 hover:text-primary">
                    Info@eduplusconsult.org
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <a href="tel:+2348035634973" className="text-white/70 hover:text-primary">
                    +234 803-5634-973
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <a href="tel:+2349010692400" className="text-white/70 hover:text-primary">
                    +234 901-0692-400
                  </a>
                </div>
              </div>
            </div>

            {/* Follow Us Column */}
            <div>
              <h3 className="text-xl font-bold mb-6">Follow Us On</h3>
              <div className="flex gap-4">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>Copyright ©2024 Eduplusconsult</p>
            <div className="flex gap-6">
              <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
              <Link to="/account" className="hover:text-primary transition-colors">Account</Link>
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
              <Link to="/events" className="hover:text-primary transition-colors">Events</Link>
              <Link to="/" className="hover:text-primary transition-colors">Homepage</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

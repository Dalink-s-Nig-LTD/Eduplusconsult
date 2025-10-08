import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Mail, Phone, MapPin, Facebook, Instagram, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import SearchDialog from "@/components/SearchDialog";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTopBar, setShowTopBar] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setShowTopBar(true);
      } else if (currentScrollY > lastScrollY) {
        setShowTopBar(false);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background transition-all duration-300">
      {/* Top bar */}
      <div 
        className={`bg-muted/50 text-sm py-2 hidden lg:block transition-all duration-300 overflow-hidden ${
          showTopBar ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <a href="mailto:info@eduplusconsult.org" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>info@eduplusconsult.org</span>
              </a>
              <a href="tel:+2349010692400" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span>+234 901-0692-400</span>
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Plot 232, Odusami Street, Off Wempco Road, Ogba, Lagos State</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="border-b bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center text-2xl font-bold">
              <span className="text-primary">edu</span>
              <span className="text-secondary">plus</span>
              <span className="text-muted-foreground ml-1">consult</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </Link>
              <Link to="/about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </Link>
              
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-foreground hover:text-primary font-medium">
                      Our Courses
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-48 p-2">
                        <Link to="/why-choose-us">
                          <NavigationMenuLink className="block px-4 py-2 hover:bg-accent rounded-md">
                            Why Choose Us
                          </NavigationMenuLink>
                        </Link>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="text-foreground hover:text-primary font-medium">
                      Team
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-48 p-2">
                        <Link to="/testimonials">
                          <NavigationMenuLink className="block px-4 py-2 hover:bg-accent rounded-md">
                            Testimonials
                          </NavigationMenuLink>
                        </Link>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link to="/events" className="text-foreground hover:text-primary transition-colors font-medium">
                News & Events
              </Link>
              <Link to="/blog" className="text-foreground hover:text-primary transition-colors font-medium">
                Blog
              </Link>
              <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
                Contact
              </Link>
              <button 
                onClick={() => setSearchOpen(true)}
                className="text-foreground hover:text-primary transition-colors"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                  Home
                </Link>
                <Link to="/about" className="text-foreground hover:text-primary transition-colors font-medium">
                  About
                </Link>
                <Link to="/why-choose-us" className="text-foreground hover:text-primary transition-colors font-medium">
                  Why Choose Us
                </Link>
                <Link to="/testimonials" className="text-foreground hover:text-primary transition-colors font-medium">
                  Testimonials
                </Link>
                <Link to="/events" className="text-foreground hover:text-primary transition-colors font-medium">
                  News & Events
                </Link>
                <Link to="/blog" className="text-foreground hover:text-primary transition-colors font-medium">
                  Blog
                </Link>
                <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

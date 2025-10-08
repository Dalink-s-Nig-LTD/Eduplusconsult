import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ctaBg from "@/assets/cta-bg.jpg";

const CallToAction = () => {
  return (
    <section className="relative py-32">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={ctaBg} 
          alt="Graduates Celebrating" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            WHY US
          </h2>
          <p className="text-xl text-white/90 mb-12 leading-relaxed">
            Eduplus Consult has successfully assisted over 5000 students in getting admission home and abroad.....while proffering world class solutions to your educational challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 rounded-full text-lg"
              >
                APPLY NOW
              </Button>
            </Link>
            <Link to="/admin">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-navy px-12 py-6 rounded-full text-lg"
              >
                VIEW DETAILS
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

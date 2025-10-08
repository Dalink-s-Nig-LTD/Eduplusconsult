import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Educational Environment" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Differentiated<br />Learning
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Education is the process of facilitating learning, or the acquisition of knowledge.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg rounded-full animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            APPLY NOW
          </Button>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-t-3xl shadow-2xl p-8 grid md:grid-cols-3 gap-6">
            <ServiceCard
              icon="👥"
              title="ADMISSION CONSULTANCY SERVICES"
              link="Learn More →"
            />
            <ServiceCard
              icon="📚"
              title="PROFESSIONAL CERTIFICATIONS"
              link="Learn More →"
              featured
            />
            <ServiceCard
              icon="📖"
              title="EDUCATIONAL CONSULTANCY SERVICES"
              link="Learn More →"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon, title, link, featured = false }: { icon: string; title: string; link: string; featured?: boolean }) => {
  return (
    <div className="text-center py-6 hover:scale-105 transition-transform cursor-pointer">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-navy mb-3 text-sm">{title}</h3>
      <a href="#" className={`text-sm font-medium ${featured ? 'text-primary' : 'text-primary'} hover:underline`}>
        {link}
      </a>
    </div>
  );
};

export default Hero;

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-img.jpg";

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img 
                src={aboutImage} 
                alt="Eduplus Consult Office" 
                className="w-full h-auto"
              />
            </div>
            {/* Watermark overlay */}
            <div className="absolute top-8 left-8 text-primary/10 text-6xl font-bold">
              eduplus
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
              Inspired By Excellence &<br />Innovation
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We are a team of education enthusiasts and advocates who want everyone to go to school and we are passionate about bridging the gap between a potential student and an institution, we are naturally fulfilled solving the education ignorant problem in our society, these are what birthed "Eduplus Consult".
            </p>
            <Link to="/login">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 rounded-full"
              >
                LEARN MORE
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

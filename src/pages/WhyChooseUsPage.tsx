import Navbar from "@/components/Navbar";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Anchor, Users, GraduationCap, Star, Target, Briefcase } from "lucide-react";
import whyChooseUsBg from "@/assets/why-choose-us-hero-bg.jpg";
import consultationImg from "@/assets/library-consultation.jpg";

const WhyChooseUsPage = () => {
  const opportunities = [
    "Strong International Student Community",
    "Professionalism",
    "Collaboration with 500+ External Organizations",
    "We are Result Oriented",
    "Counselling and Mentoring",
    "We are guided by our Core Values"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${whyChooseUsBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-white">Why Choose Us</h1>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Anchor className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                We Are Guided By Our Core Values
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We are aligned around our guiding philosophy in serving clients, employees and the broader community.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                Excellent Service
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We go beyond meeting your needs by ensuring you are not just satisfied but also happy with our services.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <GraduationCap className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                Scholarship Opportunities
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Eduplus Consult will always provide solutions to your educational needs, especially in choosing the right school & securing scholarship opportunities.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Target className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                We Are Result Oriented
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We have a high success rate in admission, locally and internationally with 95% success in visa applications.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Star className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                Professionalism
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                With 25 years of experience, we are professionally trained and certified educational consultants.....We work with genuine education providers and we possess local and international knowledge including industry specialization.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Briefcase className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">
                Visa Advisory
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Different countries have different visa requirements. We make this process easy for students, helping them through the entire process from application to receipt of the visa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Windows of Opportunity Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
                Windows Of<br />Opportunity
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Eduplus Consult is in partnership with different universities home & abroad....proffering world class solutions to your educational challenges
              </p>
              
              <div className="space-y-4 mb-8">
                {opportunities.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-12">
                APPLY NOW
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
                <img 
                  src={consultationImg} 
                  alt="Expert Consultation" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WhyChooseUsPage;

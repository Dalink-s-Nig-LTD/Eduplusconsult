import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/about-hero-bg.jpg";
import officeFlags from "@/assets/office-flags.jpg";
import libraryConsultation from "@/assets/library-consultation.jpg";
import studentsCollage from "@/assets/students-collage.jpg";

const AboutPage = () => {
  const features = [
    "Strong International Student Community",
    "Professionalism",
    "Collaboration with 500+ External Organizations",
    "Excellent Services",
    "Counselling and Mentoring",
    "We are guided by our Core Values"
  ];

  const coreValues = [
    {
      title: "We Are Guided By Our Core Values",
      description: "We are aligned around our guiding philosophy in serving clients, employees and the broader community.",
      icon: "⚓"
    },
    {
      title: "Excellent Service",
      description: "We go beyond meeting your needs by ensuring you are not just satisfied but also happy with our services.",
      icon: "👥"
    },
    {
      title: "Scholarship Opportunities",
      description: "Eduplus Consult will always provide solutions to your educational needs, especially in choosing the right school & securing scholarship opportunities.",
      icon: "🎓"
    },
    {
      title: "We Are Result Oriented",
      description: "We have high success rate in admission, locally and internationally with 95% success in visa application.",
      icon: "⚓"
    },
    {
      title: "Professionalism",
      description: "With 25 years of experience, we are professionally trained and certified educational consultants.....We work with genuine education providers and we possess local and international knowledge including industry specialization.",
      icon: "⭐"
    },
    {
      title: "Visa Advisory",
      description: "Different countries have different visa requirements. We make this process easy for students, helping them through the entire process from application to receipt of the visa.",
      icon: "🎓"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-white">About Us</h1>
      </section>

      {/* Inspired By Excellence Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
                Inspired By Excellence &<br />Innovation
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a team of education enthusiasts and advocates who want everyone to go to school and we are passionate about bridging the gap between a potential student and an institution, we are naturally fulfilled solving the education ignorant problem in our society, these are what birthed "Eduplus Consult.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src={officeFlags} 
                alt="Office with international flags" 
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Welcome to Eduplus Consult.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Navigate through our website for your tailored made educational advice or click to learn more.
          </p>
        </div>
      </section>

      {/* Why Eduplus Consult Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
                Why Eduplus Consult?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Eduplus Consult is in partnership with different universities home & abroad....proffering world class solutions to your educational challenges.
              </p>
              
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 bg-primary rounded-full p-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-12">
                APPLY NOW
              </Button>
            </div>
            <div className="flex justify-center">
              <img 
                src={libraryConsultation} 
                alt="Consultation in library" 
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We are guided by our Core Values, aligned around our guiding philosophy in serving clients, employees and the broader community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-navy mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Students Collage Section */}
      <section className="bg-background">
        <div className="container mx-auto px-4">
          <img 
            src={studentsCollage} 
            alt="Our diverse student community" 
            className="w-full h-[300px] object-cover rounded-t-2xl"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;

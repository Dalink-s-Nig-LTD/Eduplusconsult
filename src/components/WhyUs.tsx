import { Award, Users, GraduationCap, Shield, Target, Briefcase } from "lucide-react";

const WhyUs = () => {
  const features = [
    {
      icon: Award,
      title: "We Are Guided By Our Core Values",
      description: "We are aligned around our guiding philosophy in serving clients, employees and the broader community.",
      color: "text-accent",
    },
    {
      icon: Users,
      title: "Excellent Service",
      description: "We go beyond meeting your needs by ensuring you are not just satisfied but also happy with our services.",
      color: "text-primary",
    },
    {
      icon: GraduationCap,
      title: "Our Scholarship",
      description: "Eduplus Consult will always provide solutions to your educational needs especially in choosing the right school & securing scholarships.",
      color: "text-accent",
    },
    {
      icon: Shield,
      title: "We Are Result Oriented",
      description: "We have high success rate in admission, locally and internationally with 95% success in visa application.",
      color: "text-accent",
    },
    {
      icon: Target,
      title: "Professionalism",
      description: "With 25 Years experience, we are professionally trained and certified educational consultants....We work with genuine education providers and we possess local and international knowledge including industry specialization.",
      color: "text-primary",
    },
    {
      icon: Briefcase,
      title: "Visa Advisory",
      description: "Different countries have different visa requirements. We make this process easy for students, helping them through the entire process from application to receipt of the visa.",
      color: "text-accent",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-6">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Eduplus Consult has successfully assisted over 5000 students in getting admission home and abroad....
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-background p-8 rounded-xl shadow-card hover:shadow-hover transition-all duration-300"
            >
              <div className={`${feature.color} mb-4`}>
                <feature.icon className="h-12 w-12" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

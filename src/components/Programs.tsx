import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import mbaImage from "@/assets/program-mba.jpg";
import conversionImage from "@/assets/program-conversion.jpg";
import hrImage from "@/assets/program-hr.jpg";
import admissionImage from "@/assets/program-admission.jpg";

const Programs = () => {
  const programs = [
    {
      title: "Master Of Business",
      image: mbaImage,
      description: "Earn an MBA degree with accredited institutions",
    },
    {
      title: "HND To BSC Conversion",
      image: conversionImage,
      description: "The HND to BSC conversion has been designed to help HND graduates upgrade their Certificate to BSC",
    },
    {
      title: "Human Capacity Development & Recruitment",
      image: hrImage,
      description: "We are ready to get employers for your organisation. We will help match the job vacancies to the skills of candidates",
    },
    {
      title: "Admission Assistance",
      image: admissionImage,
      description: "Transfer or create account and assistance to universities home and abroad",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy mb-4">
            Featured Programs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Available Programs At Eduplus Consult Include
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {programs.map((program, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-hover transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-bold">
                  What We Offer
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-navy mb-3">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {program.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* See All Button */}
        <div className="text-center">
          <Link to="/login">
            <Button 
              variant="outline" 
              size="lg"
              className="px-12 py-6 rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white transition-all"
            >
              SEE ALL COURSES
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Programs;

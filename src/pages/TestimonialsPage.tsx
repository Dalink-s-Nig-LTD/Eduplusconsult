import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Quote } from "lucide-react";

const TestimonialsPage = () => {
  const testimonials = [
    {
      name: "Samantha Walter",
      role: "Front End Developer",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    },
    {
      name: "Rabin Charlie",
      role: "Business Development Officer",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    },
    {
      name: "Harry Wilson",
      role: "Chairman",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    },
    {
      name: "Samantha Walter",
      role: "Elisa Perris",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    },
    {
      name: "Sammy Anderson",
      role: "Software Developer",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    },
    {
      name: "Jessica Kholi",
      role: "Branch Manager",
      text: "The universities of Europe would see a tremendous amount of growth, productivity and innovative research. At the end of the Middle Ages, about 400 years after the first European university was founded, there were twenty-nine universities spread throughout Europe."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-primary/20 to-secondary/20"
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-navy">Testimonials</h1>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="text-center">
                <Quote className="h-12 w-12 text-primary mx-auto mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {testimonial.text}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-navy">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TestimonialsPage;

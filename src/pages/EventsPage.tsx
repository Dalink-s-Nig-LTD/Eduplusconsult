import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, MapPin } from "lucide-react";
import eventsBg from "@/assets/events-hero-bg.jpg";

const EventsPage = () => {
  const events = [
    {
      date: "20",
      month: "Dec",
      title: "English Language Study Beginner",
      time: "08:00 AM - 05:00 PM",
      location: "At University",
      description: "Finish schools have even begun to move away from the regular subject-focused curricula, introducing instead developments like phenomenon-based learning, where..."
    },
    {
      date: "20",
      month: "Dec",
      title: "English Language Study Beginner",
      time: "08:00 AM - 05:00 PM",
      location: "At University",
      description: "Finish schools have even begun to move away from the regular subject-focused curricula, introducing instead developments like phenomenon-based learning, where..."
    },
    {
      date: "20",
      month: "Dec",
      title: "English Language Study Beginner",
      time: "08:00 AM - 05:00 PM",
      location: "At University",
      description: "Finish schools have even begun to move away from the regular subject-focused curricula, introducing instead developments like phenomenon-based learning, where..."
    },
    {
      date: "20",
      month: "Dec",
      title: "English Language Study Beginner",
      time: "08:00 AM - 05:00 PM",
      location: "At University",
      description: "Finish schools have even begun to move away from the regular subject-focused curricula, introducing instead developments like phenomenon-based learning, where..."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${eventsBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-white">News & Events</h1>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <div key={index} className="bg-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-8">
                  <div className="flex items-start gap-6 mb-4">
                    <div className="flex-shrink-0 w-20 text-center bg-muted rounded-lg p-3">
                      <div className="text-4xl font-bold text-navy">{event.date}</div>
                      <div className="text-sm text-primary font-semibold uppercase">{event.month}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-navy mb-4">{event.title}</h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {event.description}
                  </p>
                  <button className="text-primary font-semibold hover:underline">
                    Learn More →
                  </button>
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

export default EventsPage;

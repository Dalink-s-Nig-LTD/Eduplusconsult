import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, User } from "lucide-react";

const BlogPage = () => {
  const posts = [
    {
      category: "Uncategorized",
      title: "Hello world!",
      author: "admin",
      date: "June 1, 2022",
      excerpt: "Welcome to WordPress. This is your first post. Edit or delete it, then start writing!",
      image: null
    },
    {
      category: "Education",
      title: "Bachelor Of Fashion Designing",
      author: "admin",
      date: "September 19, 2021",
      excerpt: "Fashion design is the art of applying design, aesthetics, clothing construction, and natural beauty to clothing and its accessories. It is influenced by culture and different trends, and has varied over time and place. \"A fashion designer creates [...]",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop"
    },
    {
      category: "Education",
      title: "Bachelor of Art & Science",
      author: "admin",
      date: "September 19, 2021",
      excerpt: "Bachelor of Arts from the bachelor's degree awarded for an undergraduate program in the arts. A Bachelor of Arts degree course is generally completed in three or four years, depending on the country and [...]",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop"
    },
    {
      category: "Education",
      title: "Master Of Computer Science",
      author: "admin",
      date: "September 19, 2021",
      excerpt: "Computer science is the study of algorithmic processes, computational machines, and computation itself. As a discipline, computer science spans a range of topics from theoretical studies of algorithms, computation, and information to the practical issues of implementing computational systems in hardware and software. Its [...]",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop"
    },
    {
      category: "Business • Education",
      title: "Master Of Business Administration",
      author: "admin",
      date: "September 19, 2021",
      excerpt: "A Master of Business Administration (MBA; also Master's in Business Administration) is a graduate degree focusing on business administration and investment management.The core courses in an MBA program cover various areas of business administration such as accounting, applied statistics, human resources, business [...]",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl lg:text-6xl font-bold text-navy text-center">Blog</h1>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            {posts.map((post, index) => (
              <article key={index} className="grid md:grid-cols-3 gap-8 items-start">
                {post.image && (
                  <div className="md:col-span-1">
                    <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
                <div className={post.image ? "md:col-span-2" : "md:col-span-3"}>
                  <div className="mb-3">
                    <span className="text-sm text-primary font-semibold">{post.category}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-navy mb-4 hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </h2>
                  <div className="flex items-center gap-6 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>By <span className="text-primary">{post.author}</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <button className="text-primary font-semibold hover:underline">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;

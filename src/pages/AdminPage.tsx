import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Lock } from "lucide-react";
import loginBg from "@/assets/login-bg.jpg";

const AdminPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle admin login logic here
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="relative min-h-screen pt-20 flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={loginBg} 
            alt="Admin Login Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Admin Login Content */}
        <div className="container mx-auto px-4 z-10 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Welcome Text */}
            <div className="text-white">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Admin Panel
              </h1>
              <p className="text-xl text-white/90">
                Sign in to access the admin dashboard. Secure access for authorized personnel only.
              </p>
            </div>

            {/* Admin Login Form */}
            <div className="bg-background/95 backdrop-blur-sm p-8 lg:p-12 rounded-lg shadow-2xl">
              <h2 className="text-3xl font-bold text-navy mb-8 text-center">Admin Login</h2>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <User className="h-4 w-4" />
                    Admin Username
                  </label>
                  <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="h-12"
                    placeholder="Enter admin username"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Lock className="h-4 w-4" />
                    Password
                  </label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12"
                    placeholder="Enter password"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="keep-signed-in-admin"
                    checked={keepSignedIn}
                    onCheckedChange={(checked) => setKeepSignedIn(checked as boolean)}
                  />
                  <label
                    htmlFor="keep-signed-in-admin"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Keep me signed in
                  </label>
                </div>

                <Button 
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary/90"
                >
                  Login to Dashboard
                </Button>

                <div className="text-center">
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Forgot your password?
                  </a>
                </div>
              </form>

              <div className="mt-8 pt-8 border-t text-center">
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
                  ← Back to Homepage
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdminPage;

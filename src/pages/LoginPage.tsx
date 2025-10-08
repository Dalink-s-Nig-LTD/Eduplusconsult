import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Lock } from "lucide-react";
import loginBg from "@/assets/login-bg.jpg";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="relative min-h-screen pt-20 flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={loginBg} 
            alt="Login Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Login Content */}
        <div className="container mx-auto px-4 z-10 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Welcome Text */}
            <div className="text-white">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Welcome Back!
              </h1>
              <p className="text-xl text-white/90">
                Sign in to your account after filling the form. Feel free to reach out if you need any help.
              </p>
            </div>

            {/* Login Form */}
            <div className="bg-background/95 backdrop-blur-sm p-8 lg:p-12 rounded-lg shadow-2xl">
              <h2 className="text-3xl font-bold text-navy mb-8 text-center">Sign In</h2>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <User className="h-4 w-4" />
                    Username or E-mail
                  </label>
                  <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="h-12"
                    placeholder="Enter username or email"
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
                    id="keep-signed-in"
                    checked={keepSignedIn}
                    onCheckedChange={(checked) => setKeepSignedIn(checked as boolean)}
                  />
                  <label
                    htmlFor="keep-signed-in"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Keep me signed in
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    type="submit"
                    className="h-12 bg-primary hover:bg-primary/90"
                  >
                    Login
                  </Button>
                  <Button 
                    type="button"
                    variant="outline"
                    className="h-12"
                  >
                    Register
                  </Button>
                </div>

                <div className="text-center">
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary">
                    Forgot your password?
                  </a>
                </div>
              </form>

              <div className="mt-8 pt-8 border-t text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Want to create a new account?
                </p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  Sign Up here
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LoginPage;

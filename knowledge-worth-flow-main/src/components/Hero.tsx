import { Button } from "@/components/ui/button";
import { ArrowRight, Wallet, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-blockchain.jpg";

export const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Shiksha-Setu: The Education Bridge</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">Learn to Earn</span>
              <br />
              <span className="text-foreground">The Future of Education</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl">
              Transform your skills into verified blockchain credentials. Earn EduCoins for every milestone. 
              Build an immutable reputation in the decentralized knowledge economy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg group bg-gradient-primary hover:shadow-glow transition-all duration-300">
                <Wallet className="w-5 h-5 mr-2" />
                Connect Wallet
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg border-2"
                onClick={() => navigate("/courses")}
              >
                Explore Platform
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Active Learners</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">₹50L+</div>
                <div className="text-sm text-muted-foreground">Tokens Earned</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">5K+</div>
                <div className="text-sm text-muted-foreground">Verified Skills</div>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-glow">
              <img 
                src={heroImage} 
                alt="EduCoin blockchain education platform" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-card border-2 border-primary/20 backdrop-blur-sm rounded-xl p-4 shadow-card animate-pulse-glow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">You earned</div>
                  <div className="text-lg font-bold text-primary">+50 EDU</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

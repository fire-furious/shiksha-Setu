import { Upload, Brain, Coins, Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    icon: Upload,
    title: "Submit Your Work",
    description: "Upload projects, assignments, or complete skill assessments on the platform.",
    step: "01",
  },
  {
    icon: Brain,
    title: "AI Verification",
    description: "Generative AI evaluates your submission for skill mapping, originality, and competency scoring.",
    step: "02",
  },
  {
    icon: Coins,
    title: "Earn EduCoins",
    description: "Receive EduCoins instantly upon successful verification, deposited to your wallet.",
    step: "03",
  },
  {
    icon: Trophy,
    title: "Claim SBT Credentials",
    description: "Mint permanent Soulbound Tokens as immutable proof of your verified skills.",
    step: "04",
  },
];

export const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            How <span className="bg-gradient-primary bg-clip-text text-transparent">EduCoin</span> Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Four simple steps to transform learning into verified credentials and earnings
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step card */}
                <div className="relative bg-card border-2 border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-card group">
                  {/* Step number */}
                  <div className="absolute -top-4 left-6 w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-glow">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="mt-6 mb-4 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Arrow connector (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 w-8 h-8 z-20">
                    <div className="w-4 h-4 border-t-2 border-r-2 border-primary rotate-45" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => navigate("/courses")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-white font-semibold hover:shadow-glow transition-all duration-300 cursor-pointer"
          >
            Start Learning & Earning
            <Coins className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

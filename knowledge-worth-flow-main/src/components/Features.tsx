import { Brain, Shield, Coins, Sparkles, Award, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import walletIcon from "@/assets/wallet-icon.jpg";
import aiEvaluation from "@/assets/ai-evaluation.jpg";
import blockchainCert from "@/assets/blockchain-cert.jpg";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Evaluation",
    description: "Generative AI validates your work, maps skills, and provides instant feedback on originality and competency.",
    image: aiEvaluation,
    color: "primary",
  },
  {
    icon: Shield,
    title: "Blockchain Credentials",
    description: "Immutable Soulbound Tokens (SBTs) serve as permanent, verifiable proof of your skills and achievements.",
    image: blockchainCert,
    color: "secondary",
  },
  {
    icon: Coins,
    title: "Learn to Earn",
    description: "Earn EduCoins for every verified milestone. Redeem for courses, scholarships, or career opportunities.",
    image: walletIcon,
    color: "accent",
  },
];

const benefits = [
  {
    icon: Award,
    title: "Skill-Based Merit",
    description: "Move beyond degrees to demonstrate real, verifiable capabilities.",
  },
  {
    icon: TrendingUp,
    title: "Economic Mobility",
    description: "Turn learning into immediate financial rewards and opportunities.",
  },
  {
    icon: Sparkles,
    title: "Global Recognition",
    description: "Your credentials are recognized worldwide on the blockchain.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Triple-Layer Innovation</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            The <span className="bg-gradient-primary bg-clip-text text-transparent">EduCoin Protocol</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Combining AI intelligence, blockchain trust, and economic motivation to revolutionize education
          </p>
        </div>

        {/* Main features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow bg-gradient-card backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-6 space-y-4">
                {/* Image */}
                <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-${feature.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl bg-muted/30 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${(index + 3) * 0.1}s` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <benefit.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

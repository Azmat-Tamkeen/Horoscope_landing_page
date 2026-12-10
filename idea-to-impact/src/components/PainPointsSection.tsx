import { AlertCircle, HelpCircle, TrendingUp, Brain } from "lucide-react";

interface PainPointsSectionProps {
  onCtaClick: () => void;
}

const PainPointsSection = ({ onCtaClick }: PainPointsSectionProps) => {
  const painPoints = [
    { icon: AlertCircle, title: "Career Confusion", desc: "Unsure which path aligns with your true potential?" },
    { icon: HelpCircle, title: "Life Direction", desc: "Feeling lost and unable to make confident decisions?" },
    { icon: TrendingUp, title: "Financial Blocks", desc: "Money flow seems stuck despite hard work?" },
    { icon: Brain, title: "Mental Peace", desc: "Overwhelmed by stress and unclear about your purpose?" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-mystic-gradient">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold mb-4">
          Clarity Chahiye? Answers Chahiye?
        </h2>
        <p className="font-display text-xl sm:text-2xl text-foreground mb-6">
          Your Numbers Can Guide You.
        </p>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          People struggle with confusion in career, relationships, money flow, mental peace, decisions, and life direction. 
          Your personal numbers — Life Path, Destiny, Soul Urge — reveal your blueprint and provide clarity.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {painPoints.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card-mystical rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
              <Icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-display text-gold text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
        <button onClick={onCtaClick} className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-3 rounded-lg font-semibold tracking-wide transition-all glow-purple">
          Find Your Answers Now
        </button>
      </div>
    </section>
  );
};

export default PainPointsSection;

import { Sparkles } from "lucide-react";

interface FinalCtaSectionProps {
  onCtaClick: () => void;
}

const FinalCtaSection = ({ onCtaClick }: FinalCtaSectionProps) => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold mb-4">
          Take the First Step Toward a
        </h2>
        <p className="font-display text-xl sm:text-2xl text-foreground mb-8">
          Better, Clearer & Happier Life
        </p>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          Your free personalized numerology report is just one click away. 
          Discover the hidden patterns that shape your destiny.
        </p>
        <button onClick={onCtaClick} className="bg-primary hover:bg-primary/80 text-primary-foreground px-12 py-4 rounded-lg font-semibold tracking-wide transition-all glow-purple animate-glow-pulse text-lg inline-flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          Get My Free Numerology Report
        </button>
      </div>
    </section>
  );
};

export default FinalCtaSection;

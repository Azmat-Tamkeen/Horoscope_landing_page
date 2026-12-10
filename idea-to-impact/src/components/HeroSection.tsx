import { Sparkles, Star, Zap, Heart } from "lucide-react";
import zodiacWheel from "@/assets/zodiac-wheel.png";

interface HeroSectionProps {
  onCtaClick: () => void;
}

const HeroSection = ({ onCtaClick }: HeroSectionProps) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden pt-20">
      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-gold/40 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-primary/60 rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-gold/30 rounded-full animate-pulse delay-500" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-foreground/20 rounded-full animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left content */}
        <div className="animate-fade-up">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-wide">
            <span className="text-gold">Unlock Your Destiny</span>
            <br />
            <span className="text-foreground">with a </span>
            <span className="text-primary-foreground">FREE</span>
            <br />
            <span className="text-foreground">Personalised</span>
            <br />
            <span className="text-gold">Numerology Report</span>
          </h1>
          <p className="mt-6 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
            Understand your Career, Money, Relationships & Life Path — using your Name and Birth Date.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
            {[
              { icon: Sparkles, text: "100% Personalized" },
              { icon: Zap, text: "Instant Guidance" },
              { icon: Star, text: "Name Vibrations" },
              { icon: Heart, text: "Practical Remedies" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-foreground/80">
                <Icon className="h-4 w-4 text-gold" />
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={onCtaClick} className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-3 rounded-lg font-semibold tracking-wide transition-all glow-purple animate-glow-pulse">
              GET MY FREE REPORT
            </button>
            <button onClick={onCtaClick} className="border border-gold/40 text-gold hover:bg-gold/10 px-8 py-3 rounded-lg font-semibold tracking-wide transition-all">
              CONTACT US
            </button>
          </div>
        </div>

        {/* Right - zodiac wheel */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[480px] lg:h-[480px]">
            <img
              src={zodiacWheel}
              alt="Sacred numerology zodiac wheel with cosmic symbols"
              width={800}
              height={800}
              className="w-full h-full object-contain animate-spin-slow drop-shadow-2xl"
            />
            <div className="absolute inset-0 rounded-full bg-primary/5 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

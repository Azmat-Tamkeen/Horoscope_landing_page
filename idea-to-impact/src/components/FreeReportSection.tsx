import { Check } from "lucide-react";

interface FreeReportSectionProps {
  onCtaClick: () => void;
}

const insights = [
  "Life Path Number",
  "Destiny Number",
  "Personality Number",
  "Soul Urge Number",
  "Lucky Numbers & Colors",
  "Strengths & Weaknesses",
  "Career & Money Guidance",
  "Relationship Insights",
  "12-Month Prediction",
  "Personalized Remedies",
];

const FreeReportSection = ({ onCtaClick }: FreeReportSectionProps) => {
  return (
    <section className="py-20 lg:py-28 bg-mystic-gradient relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold mb-4">
            Your Free Report Includes
          </h2>
          <p className="font-display text-xl text-foreground">10 Powerful Insights</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-5xl mx-auto mb-12">
          {insights.map((item) => (
            <div key={item} className="bg-card-mystical rounded-xl p-4 flex items-center gap-3 hover:scale-105 transition-transform duration-300">
              <Check className="h-5 w-5 text-gold flex-shrink-0" />
              <span className="text-foreground text-sm">{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button onClick={onCtaClick} className="bg-primary hover:bg-primary/80 text-primary-foreground px-10 py-4 rounded-lg font-semibold tracking-wide transition-all glow-purple text-lg">
            Claim Your Free Report
          </button>
        </div>
      </div>
    </section>
  );
};

export default FreeReportSection;

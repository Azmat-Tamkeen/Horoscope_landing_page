interface AboutSectionProps {
  onCtaClick: () => void;
}

const AboutSection = ({ onCtaClick }: AboutSectionProps) => {
  return (
    <section id="about-us" className="py-20 lg:py-28 bg-mystic-gradient">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-gold/30 glow-gold">
                <img src="/jyotishi.jpg" alt="Numerology Expert" loading="lazy" width={512} height={640} className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card border border-gold/30 rounded-full px-6 py-2">
                <span className="text-gold font-display text-sm">10+ Years Experience</span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold mb-2">
              Meet Your Numerology Expert
            </h2>
            <h3 className="font-display text-xl text-foreground mb-6">AstroGuru</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              With over a decade of experience in Vedic Numerology, AstroGuru has helped thousands of individuals 
              discover their life purpose, overcome obstacles, and align with their true potential. Their unique approach 
              blends ancient wisdom with modern practical guidance.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Having studied under renowned masters and analyzed over 10,000+ charts, AstroGuru brings unmatched 
              precision and compassion to every reading. Their mission is to make numerology accessible and 
              actionable for everyone.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {["10,000+ Readings", "Vedic Expert", "Trusted Guide"].map((badge) => (
                <span key={badge} className="bg-primary/20 border border-primary/30 text-foreground px-4 py-1.5 rounded-full text-sm">
                  {badge}
                </span>
              ))}
            </div>
            <button onClick={onCtaClick} className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-3 rounded-lg font-semibold tracking-wide transition-all glow-purple">
              Book a Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

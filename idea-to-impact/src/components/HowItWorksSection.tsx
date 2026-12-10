import mysticalScene from "@/assets/mystical-scene.jpg";

const HowItWorksSection = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={mysticalScene} alt="Mystical numerology scene with candles and crystals" loading="lazy" width={1920} height={600} className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-background/85" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold text-center mb-6">
          How Numerology Works
        </h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-foreground/90 leading-relaxed text-base sm:text-lg mb-6">
            Every number carries a unique vibration that influences your personality, choices, patterns, and life cycles. 
            Numerology decodes these vibrations from your <span className="text-gold font-semibold">name</span> and <span className="text-gold font-semibold">birth date</span> to reveal your cosmic blueprint.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            From Pythagoras to ancient Vedic traditions, numbers have been used for thousands of years 
            to understand human potential, predict life cycles, and guide major decisions. Your Life Path number 
            alone reveals your purpose, strengths, challenges, and the energy that shapes your entire journey.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-8 mt-12 max-w-4xl mx-auto">
          {[
            { step: "01", title: "Share Your Details", desc: "Your name and date of birth are all we need" },
            { step: "02", title: "We Decode Your Numbers", desc: "Advanced numerology analysis of your unique vibrations" },
            { step: "03", title: "Receive Your Report", desc: "A detailed, personalized roadmap for your life" },
          ].map(({ step, title, desc }) => (
            <div key={step} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-gold text-xl">{step}</span>
              </div>
              <h3 className="font-display text-foreground text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

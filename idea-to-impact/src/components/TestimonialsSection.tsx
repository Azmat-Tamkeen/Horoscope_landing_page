import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", feedback: "The report was incredibly accurate! I finally understood why my career felt stuck and what changes to make.", rating: 5 },
  { name: "Rahul Verma", feedback: "Vivek's numerology reading changed my perspective completely. I found clarity in my relationship and finances.", rating: 5 },
  { name: "Anita Gupta", feedback: "I was skeptical at first, but the free report blew my mind. Every detail resonated with my life situation.", rating: 5 },
  { name: "Suresh Patel", feedback: "My name correction suggestion brought immediate positive changes. Business improved within weeks!", rating: 5 },
  { name: "Meera Joshi", feedback: "The 12-month prediction was spot on. I planned my moves accordingly and everything fell into place.", rating: 5 },
  { name: "Vikram Singh", feedback: "Best investment of my time. The remedies were practical and easy to follow. Highly recommend!", rating: 5 },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold text-center mb-4">
          What Our Clients Say
        </h2>
        <p className="text-muted-foreground text-center mb-12">Real stories from real people who transformed their lives</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card-mystical rounded-xl p-6 hover:scale-105 transition-transform duration-300">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground/90 text-sm leading-relaxed mb-4">"{t.feedback}"</p>
              <p className="text-gold font-display text-sm">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

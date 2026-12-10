import { FileText, Users, Building2, Heart } from "lucide-react";

const services = [
  { icon: FileText, title: "Detailed Numerology Report", desc: "Complete analysis of all your core numbers with remedies", price: "₹2,999" },
  { icon: Users, title: "Name Correction", desc: "Optimize your name vibration for success and prosperity", price: "₹1,999" },
  { icon: Building2, title: "Business Name Analysis", desc: "Find the perfect name that attracts wealth and growth", price: "₹3,499" },
  { icon: Heart, title: "Compatibility Report", desc: "Understand relationship dynamics through numbers", price: "₹1,499" },
];

const ServicesSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-mystic-gradient">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-gold text-center mb-4">
          Premium Services
        </h2>
        <p className="text-muted-foreground text-center mb-12">Take your numerology journey deeper</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {services.map(({ icon: Icon, title, desc, price }) => (
            <div key={title} className="bg-card-mystical rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 group">
              <Icon className="h-10 w-10 text-primary mx-auto mb-4 group-hover:text-gold transition-colors" />
              <h3 className="font-display text-foreground text-base mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{desc}</p>
              <span className="text-gold font-display text-lg">{price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

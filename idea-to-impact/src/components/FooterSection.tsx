const FooterSection = () => {
  return (
    <footer id="contact-us" className="py-12 border-t border-border/50 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img src="/logo1.png" alt="AstroGuru Logo" className="h-10 w-auto" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Vedic Numerology Expert helping you decode the cosmic blueprint of your life through numbers.
            </p>
          </div>
          <div>
            <h4 className="font-display text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about-us" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#contact-us" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: contact@astroguru.com</li>
              <li>Phone: +91 XXXXX XXXXX</li>
              <li>Location: India</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {["LinkedIn", "Twitter", "Facebook", "Instagram"].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-full border border-primary/30 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/50 transition-colors text-xs">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 AstroGuru Numerology. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

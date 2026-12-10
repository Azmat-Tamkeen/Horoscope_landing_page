import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar = ({ onCtaClick }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = ["Home", "About Us", "Gallery", "Blogs", "Contact Us"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="#" className="flex items-center group">
          <img 
            src="/logo1.png" 
            alt="AstroGuru Logo" 
            className="h-10 w-auto transition-all duration-300 group-hover:scale-105 drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]" 
          />
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(/\s/g, "-")}`} className="text-foreground/80 hover:text-gold transition-colors text-sm tracking-wide">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button onClick={onCtaClick} className="hidden md:block bg-primary hover:bg-primary/80 text-primary-foreground px-5 py-2 rounded-lg text-sm font-medium transition-all glow-purple">
          Get in Touch
        </button>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-foreground">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-md border-t border-border/50 p-4">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(/\s/g, "-")}`} onClick={() => setMobileOpen(false)} className="text-foreground/80 hover:text-gold transition-colors">
                  {l}
                </a>
              </li>
            ))}
            <li>
              <button onClick={() => { onCtaClick(); setMobileOpen(false); }} className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium">
                Get in Touch
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const whyOptions = [
  "I want clarity about my career",
  "I am confused about my life direction",
  "I want to improve my relationship",
  "I want financial growth insight",
  "I want to check my name vibration score",
  "I want my life path number analysis",
  "Just curious about my numerology",
];

interface LeadPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LeadPopup = ({ open, onOpenChange }: LeadPopupProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    why: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch("https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjcwNTZmMDYzMTA0M2M1MjY0NTUzNTUxM2Ei_pc", {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      toast({
        title: "🎉 Report Requested!",
        description: "Your free numerology report is being prepared. Check your email soon!",
      });
      onOpenChange(false);
      setFormData({ name: "", phone: "", email: "", why: "" });
    } catch (error) {
      console.error("Webhook error:", error);
      toast({
        title: "❌ Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-primary/30 max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-gold text-xl text-center">
            Get Your Free Numerology Report
          </DialogTitle>
          <p className="text-muted-foreground text-center text-sm">
            Fill in your details and unlock cosmic insights
          </p>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="name" className="text-foreground">Name</Label>
            <Input
              id="name"
              required
              maxLength={100}
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-secondary border-primary/20 focus:border-primary"
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-foreground">Phone No.</Label>
            <Input
              id="phone"
              type="tel"
              required
              maxLength={15}
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-secondary border-primary/20 focus:border-primary"
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              required
              maxLength={255}
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-secondary border-primary/20 focus:border-primary"
            />
          </div>
          <div>
            <Label className="text-foreground">Why do you need this?</Label>
            <Select value={formData.why} onValueChange={(v) => setFormData({ ...formData, why: v })}>
              <SelectTrigger className="bg-secondary border-primary/20">
                <SelectValue placeholder="Select a reason..." />
              </SelectTrigger>
              <SelectContent className="bg-card border-primary/20">
                {whyOptions.map((opt) => (
                  <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary/80 glow-purple animate-glow-pulse text-primary-foreground font-semibold py-6 text-base mt-4">
            <Sparkles className="mr-2 h-5 w-5" />
            Get My Free Numerology Report
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LeadPopup;

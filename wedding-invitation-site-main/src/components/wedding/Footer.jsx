import { Heart, Phone } from "lucide-react";

// ✏️ EDIT THESE
const CONTACT_NAME = "Kannan P. S.";
const CONTACT_PHONE_DISPLAY = "+91 8129210288";   // how it looks on the page
const CONTACT_PHONE_LINK = "+918129210288";       // no spaces, with +91

export default function Footer() {
  return (
    <footer className="py-16 px-6 text-center border-t border-border/50">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-12 bg-primary/30" />
          <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
          <div className="h-px w-12 bg-primary/30" />
        </div>
        <p className="font-display text-2xl text-foreground mb-2">
          Anaina & Dileesh
        </p>
        <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
          January 10, 2027 · Changanassery, Kerala
        </p>
        <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-4">
          Sharing happiness: {CONTACT_NAME}
        </p>

        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary mb-2">
          For any queries
        </p>
        <a
          href={`tel:${CONTACT_PHONE_LINK}`}
          className="inline-flex items-center gap-2 font-body text-sm text-foreground transition-colors hover:text-primary"
        >
          <Phone className="w-3.5 h-3.5 text-primary" />
           {CONTACT_PHONE_DISPLAY}
        </a>

        <p className="font-body text-xs text-muted-foreground/60 mt-6">
          Made with love
        </p>
      </div>
    </footer>
  );
}
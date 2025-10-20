import { Button } from "./ui/button";
import { Package, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-10 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src="/android-chrome-192x192.png" // or /logo.png
                  alt="globox.ae logo"
                  className="h-full w-full object-contain transform origin-center scale-[1.14]"
                  loading="eager"
                  decoding="async"
                />
              </div>
          <div>
            <h1 className="text-xl font-bold text-primary">globox.ae</h1>
            <p className="text-xs text-muted-foreground">Global Procurement Partner</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-foreground hover:text-primary transition-colors">Services</a>
          <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">How It Works</a>
          <a href="#industries" className="text-foreground hover:text-primary transition-colors">Industries</a>
          <a href="#global-network" className="text-foreground hover:text-primary transition-colors">Global Network</a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <Button className="hidden md:inline-flex">Get Quote</Button>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
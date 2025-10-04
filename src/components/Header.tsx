import { Button } from "./ui/button";
import LogoSpline from "./LogoSpline";

export function Header() {
  return (
    <header className="w-full py-6 px-4 border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(3,2,19,0.9), rgba(42,28,130,0.75))' }}>
            <LogoSpline />
          </div>
          <span className="text-xl font-medium z-20 relative">IRIS</span>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
            Testimonials
          </a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
        
        <div className="flex items-center space-x-4">
          <Button variant="outline">Download IRIS</Button>
          <Button>Get Started</Button>
        </div>
      </div>
    </header>
  );
}
import { Search, Menu, Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-gradient-bold rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">UI</span>
          </div>
          <span className="text-xl font-bold">The Forge</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="/elements" className="text-muted-foreground hover:text-foreground transition-colors">
            Elements
          </a>
          <a href="/spotlight" className="text-muted-foreground hover:text-foreground transition-colors">
            Spotlight
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="hidden md:flex">
            <Github className="h-4 w-4 mr-2" />
            <Star className="h-4 w-4 mr-1" />
            Star
          </Button>
          <Button variant="hero" size="sm">
            Create
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
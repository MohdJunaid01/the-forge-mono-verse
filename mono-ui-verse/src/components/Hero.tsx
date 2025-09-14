import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Hero = () => {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-subtle opacity-50" />
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--border)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />
      
      <div className="container mx-auto text-center relative z-10">
        {/* Weekly stats */}
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-card/80 backdrop-blur-sm mb-8 fade-in">
          <div className="flex -space-x-1 mr-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-gradient-bold border-2 border-background" />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            <span className="text-foreground font-semibold">10 new elements</span> this week!
          </span>
        </div>

        {/* Main heading */}
        <div className="slide-up">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-bold bg-clip-text text-transparent">
              THE FORGE OF CREATION
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Community-built library of UI elements.
            <br />
            Copy as HTML/CSS, Tailwind, React and Figma.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8 slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for components, styles, creators..."
              className="pl-12 pr-4 py-4 text-lg bg-card/80 backdrop-blur-sm border-border"
            />
            <Button 
              className="absolute right-2 top-1/2 -translate-y-1/2" 
              variant="hero"
              size="sm"
            >
              Search
            </Button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="outline" size="lg" className="bg-card/80 backdrop-blur-sm">
            Browse all elements
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="ghost" size="lg">
            ⭐ Star on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
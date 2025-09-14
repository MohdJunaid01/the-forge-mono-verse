import ComponentCard from "./ComponentCard";
import { Button } from "@/components/ui/button";

// Sample component data
const sampleComponents = [
  {
    id: 1,
    title: "Modern Button",
    category: "Button",
    author: "dexter-st",
    likes: 24,
    preview: (
      <Button variant="hero" className="px-6">
        Click me
      </Button>
    ),
  },
  {
    id: 2,
    title: "Glass Card",
    category: "Card",
    author: "solid-metal",
    likes: 18,
    preview: (
      <div className="w-32 h-20 glass-effect rounded-lg flex items-center justify-center">
        <span className="text-sm">Glass Effect</span>
      </div>
    ),
  },
  {
    id: 3,
    title: "Minimal Toggle",
    category: "Toggle",
    author: "LightAndy1",
    likes: 31,
    preview: (
      <div className="w-12 h-6 bg-accent rounded-full p-1 flex items-center">
        <div className="w-4 h-4 bg-background rounded-full shadow-sm translate-x-6 transition-transform" />
      </div>
    ),
  },
  {
    id: 4,
    title: "Gradient Button",
    category: "Button",
    author: "MattiaCode-IT",
    likes: 42,
    preview: (
      <button className="px-6 py-2 bg-gradient-bold text-white rounded-lg font-medium">
        Gradient
      </button>
    ),
  },
  {
    id: 5,
    title: "Loading Spinner",
    category: "Loader",
    author: "kennyotsu",
    likes: 67,
    preview: (
      <div className="w-8 h-8 border-2 border-muted border-t-foreground rounded-full animate-spin" />
    ),
  },
  {
    id: 6,
    title: "Checkbox Set",
    category: "Input",
    author: "Spacious74",
    likes: 15,
    preview: (
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border border-border rounded bg-primary" />
          <span className="text-sm">Option 1</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border border-border rounded" />
          <span className="text-sm">Option 2</span>
        </div>
      </div>
    ),
  },
];

const ComponentGrid = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Components</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover beautifully crafted UI components created by our community. 
            Copy the code and use them in your projects.
          </p>
        </div>

        {/* Component Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {sampleComponents.map((component, index) => (
            <div
              key={component.id}
              className="fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ComponentCard {...component} />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Components
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ComponentGrid;
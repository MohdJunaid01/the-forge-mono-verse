import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ComponentGrid from "@/components/ComponentGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ComponentGrid />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border bg-surface py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="h-6 w-6 bg-gradient-bold rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">UI</span>
            </div>
            <span className="text-lg font-bold">The Forge</span>
          </div>
          <p className="text-muted-foreground text-sm">
            Built with ❤️ by the community. Open source UI library.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

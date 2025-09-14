import Header from "@/components/Header";

const Spotlight = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-12 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-bold bg-clip-text text-transparent">
                  Creator Spotlight
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Featuring the most talented UI creators in our community.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card p-6 text-center hover:shadow-elegant transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-bold rounded-full mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Creator {i}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Creating beautiful UI components for the community.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    {Math.floor(Math.random() * 50) + 10} components
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Spotlight;
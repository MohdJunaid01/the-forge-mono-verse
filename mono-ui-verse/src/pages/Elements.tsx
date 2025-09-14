import Header from "@/components/Header";
import ComponentGrid from "@/components/ComponentGrid";

const Elements = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-12 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-bold bg-clip-text text-transparent">
                  UI Elements
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover and copy beautiful UI components crafted by the community.
              </p>
            </div>
            <ComponentGrid />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Elements;
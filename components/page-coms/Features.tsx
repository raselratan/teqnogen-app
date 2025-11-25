import { BarChart3, Shield, Zap } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="bg-secondary/5 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Teqnogen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our innovative solutions are built for modern businesses seeking
            competitive advantage.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Experience blazing-fast performance with our optimized
              infrastructure and advanced caching systems.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Enterprise Security</h3>
            <p className="text-muted-foreground">
              Bank-level security protocols ensure your data is protected with
              military-grade encryption.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-background rounded-xl p-8 border border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Advanced Analytics</h3>
            <p className="text-muted-foreground">
              Gain actionable insights with real-time analytics and
              comprehensive reporting dashboards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

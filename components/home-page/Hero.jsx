import { Button } from "../ui/button";
import { ArrowRight, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6 leading-tight">
            Where Technology Meets{" "}
            <span className="text-primary">Innovation</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Teqnogen delivers cutting-edge technology solutions that transform
            businesses and drive growth. Experience the future of digital
            transformation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
            >
              Explore Solutions <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border cursor-pointer"
            >
              Learn More
            </Button>
          </div>
        </div>
        <div className="bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl p-8 border border-primary/20">
          <div className="aspect-square bg-primary/20 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Zap className="h-16 w-16 text-primary mx-auto mb-4" />
              <p className="text-primary font-semibold">Powering Tomorrow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

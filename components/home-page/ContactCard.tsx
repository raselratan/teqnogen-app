import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

const ContactCard = () => {
  return (
    <section className="bg-linear-to-r from-secondary to-secondary/80 text-white py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-lg mb-8 text-white/90">
          Join thousands of companies already leveraging Teqnogen's innovative
          solutions.
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
};

export default ContactCard;

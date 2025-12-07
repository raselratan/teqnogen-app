"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart3, Code2, Shield } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Expert Development",
    description: "Cutting-edge solutions built with the latest technologies",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level security protocols ensure your data is protected with military-grade encryption.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Gain actionable insights with real-time analytics and comprehensive reporting dashboards.",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-32 relative overflow-hidden bg-secondary/5"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl mb-6">
            Why Choose <span className="text-primary">Teqnogen</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We combine technical excellence with creative innovation to deliver
            software solutions that drive real business results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-background rounded-2xl p-8 border border-border hover:border-primary/50 transition-colors h-full transition-smooth">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-glo"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;

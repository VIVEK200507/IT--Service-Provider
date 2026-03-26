import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const plans = [
  {
    name: "Starter",
    price: "$2,499",
    period: "/project",
    desc: "Perfect for small businesses and MVPs.",
    features: [
      "Single web application",
      "Responsive design",
      "3 months post-launch support",
      "Basic analytics integration",
      "SSL certificate",
      "Source code ownership",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$5,999",
    period: "/project",
    desc: "For growing companies needing robust solutions.",
    features: [
      "Full-stack application",
      "Cloud deployment (AWS/GCP)",
      "6 months support",
      "Advanced analytics & monitoring",
      "CI/CD pipeline setup",
      "Performance optimization",
      "API integrations",
      "Database design & optimization",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations requiring dedicated teams.",
    features: [
      "Multi-platform solution",
      "Dedicated development team",
      "24/7 priority support",
      "Custom third-party integrations",
      "SLA guarantee (99.9%)",
      "Security audits & compliance",
      "On-premise or hybrid deployment",
      "Ongoing maintenance & scaling",
    ],
    highlighted: false,
  },
];

const PricingPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-32 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          tag="Pricing"
          title="Plans for Every Scale"
          description="Transparent pricing with no hidden fees. Choose the plan that fits your needs."
        />
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard
                gradient={plan.highlighted}
                hover
                className={`flex flex-col h-full ${plan.highlighted ? "ring-1 ring-primary/30 scale-[1.02]" : ""}`}
              >
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
                <div className="mt-6 mb-8">
                  <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check size={16} className="text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <GradientButton to="/contact" variant={plan.highlighted ? "primary" : "secondary"} className="w-full justify-center">
                    Get Started
                  </GradientButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default PricingPage;

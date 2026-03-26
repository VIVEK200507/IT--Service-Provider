import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";

import FinTech from "@/assests/FinTech.png";
import ECommerce from "@/assests/E-Commerce.png";
import Healthcare from "@/assests/Healthcare.png";
import Logistics from "@/assests/Logistics.png";
import Banking from "@/assests/Banking.png";
import SaaS from "@/assests/SaaS.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const categories = ["All", "Web App", "Cloud", "Mobile", "DevOps"];

const projects = [
  { title: "FinTech Dashboard", category: "Web App", desc: "Real-time trading dashboard with advanced charting and analytics.", image: FinTech },
  { title: "E-Commerce Platform", category: "Web App", desc: "Full-featured marketplace with payment processing and inventory management.", image: ECommerce },
  { title: "Healthcare Portal", category: "Cloud", desc: "HIPAA-compliant patient management system on AWS.", image: Healthcare },
  { title: "Logistics System", category: "DevOps", desc: "Microservices architecture with Kubernetes orchestration.", image: Logistics },
  { title: "Banking Mobile App", category: "Mobile", desc: "Cross-platform banking app with biometric authentication.", image: Banking },
  { title: "SaaS Analytics", category: "Cloud", desc: "Multi-tenant analytics platform with real-time data processing.", image: SaaS },
];

const PortfolioPage = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading tag="Portfolio" title="Our Work Speaks" description="Explore a selection of projects we've delivered for clients across industries." />
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  filter === cat
                    ? "text-primary-foreground shadow-[var(--glow-primary)]"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
                style={filter === cat ? { background: "var(--gradient-primary)" } : undefined}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.div key={p.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <GlassCard className="group cursor-pointer overflow-hidden">
                  <div className="h-44 rounded-xl overflow-hidden mb-4">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default PortfolioPage;
import { motion } from "framer-motion";
import { Code, Cloud, Shield, Settings, Smartphone, BarChart3, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import GradientButton from "@/components/GradientButton";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const services = [
  {
    icon: Code,
    title: "Web Development",
    desc: "Custom, scalable web applications built with modern technologies.",
    features: ["React & Next.js", "Node.js backends", "REST & GraphQL APIs", "Database design", "Performance optimization"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "Enterprise cloud infrastructure that scales with your business.",
    features: ["AWS / Azure / GCP", "Cloud migration", "Auto-scaling", "Cost optimization", "Disaster recovery"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    desc: "Comprehensive security to protect your digital assets.",
    features: ["Penetration testing", "Security audits", "Compliance (SOC2, HIPAA)", "24/7 monitoring", "Incident response"],
  },
  {
    icon: Settings,
    title: "DevOps & CI/CD",
    desc: "Streamlined development pipelines for faster delivery.",
    features: ["Docker & Kubernetes", "CI/CD pipelines", "Infrastructure as Code", "Monitoring & logging", "GitOps workflows"],
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    desc: "Cross-platform mobile apps with native-level performance.",
    features: ["React Native", "iOS & Android", "Push notifications", "Offline support", "App Store deployment"],
  },
  {
    icon: BarChart3,
    title: "IT Consulting",
    desc: "Strategic technology planning aligned with business objectives.",
    features: ["Tech stack assessment", "Digital transformation", "Architecture review", "Team augmentation", "Process optimization"],
  },
];

const ServicesPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-32 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Our Services" title="End-to-End IT Solutions" description="We provide comprehensive technology services to help your business thrive in the digital landscape." />
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard className="h-full">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    <s.icon size={22} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{s.desc}</p>
                    <ul className="space-y-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check size={14} className="text-primary shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-16">
          <GradientButton to="/contact">Discuss Your Project <ArrowRight size={16} /></GradientButton>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default ServicesPage;

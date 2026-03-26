import { motion } from "framer-motion";
import {
  Code, Cloud, Shield, Smartphone, Settings, BarChart3,
  Zap, Users, Award, Clock,
  Search, Paintbrush, Rocket, Headphones,
  ArrowRight, Check
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlassCard from "@/components/GlassCard";
import GradientButton from "@/components/GradientButton";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const services = [
  { icon: Code, title: "Web Development", desc: "Custom web apps built with modern frameworks for performance and scale." },
  { icon: Cloud, title: "Cloud Solutions", desc: "AWS, Azure & GCP infrastructure design, migration, and management." },
  { icon: Shield, title: "Cybersecurity", desc: "Penetration testing, audits, and 24/7 monitoring to keep you safe." },
  { icon: Settings, title: "DevOps & CI/CD", desc: "Automated pipelines, containerization, and infrastructure as code." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Cross-platform mobile applications with native performance." },
  { icon: BarChart3, title: "IT Consulting", desc: "Strategic technology roadmaps aligned with your business goals." },
];

const whyUs = [
  { icon: Zap, stat: "99.9%", label: "Uptime SLA" },
  { icon: Users, stat: "200+", label: "Clients Served" },
  { icon: Award, stat: "15+", label: "Years Experience" },
  { icon: Clock, stat: "24/7", label: "Support Available" },
];

const process = [
  { icon: Search, title: "Discovery", desc: "We analyze your needs and goals" },
  { icon: Paintbrush, title: "Design", desc: "We craft the perfect solution" },
  { icon: Rocket, title: "Development", desc: "We build and iterate rapidly" },
  { icon: Headphones, title: "Support", desc: "We maintain and scale with you" },
];

const portfolio = [
  { title: "FinTech Dashboard", category: "Web App", image: "/src/assests/FinTech.png" },
  { title: "E-Commerce Platform", category: "Full Stack", image: "/src/assests/E-Commerce.png" },
  { title: "Healthcare Portal", category: "Cloud", image: "/src/assests/Healthcare.png" },
  { title: "Logistics System", category: "DevOps", image: "/src/assests/Logistics.png" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$2,499",
    period: "/project",
    features: ["Single web application", "Responsive design", "3 months support", "Basic analytics", "SSL certificate"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$5,999",
    period: "/project",
    features: ["Full-stack application", "Cloud deployment", "6 months support", "Advanced analytics", "CI/CD pipeline", "Performance optimization"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Multi-platform solution", "Dedicated team", "24/7 priority support", "Custom integrations", "SLA guarantee", "Security audits"],
    highlighted: false,
  },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(244_95%_69%/0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(190_100%_42%/0.08),transparent_60%)]" />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-primary">
              Premium IT Solutions
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-foreground">
              Build. Scale.{" "}
              <span className="gradient-text">Dominate.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
              We engineer enterprise-grade digital solutions that transform businesses. From cloud infrastructure to custom applications — we deliver excellence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <GradientButton to="/contact">
                Get Started <ArrowRight size={16} />
              </GradientButton>
              <GradientButton to="/portfolio" variant="secondary">
                View Our Work
              </GradientButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            {/* Abstract dashboard mockup */}
            <div className="relative">
              <div className="glass rounded-2xl p-6 animate-float">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-accent/60" />
                  <div className="w-3 h-3 rounded-full bg-primary/60" />
                </div>
                <div className="space-y-3">
                  {/* Stat Cards */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Uptime", value: "99.9%", color: "#6C63FF" },
                      { label: "Clients", value: "200+", color: "#00D4FF" },
                      { label: "Projects", value: "150+", color: "#00C48C" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl p-2.5"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        <div className="text-xs font-bold mb-0.5" style={{ color: stat.color }}>
                          {stat.value}
                        </div>
                        <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bar Chart */}
                  <div
                    className="rounded-xl p-3"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
                        Performance
                      </span>
                      <span className="text-xs font-bold" style={{ color: "#6C63FF" }}>
                        +24%
                      </span>
                    </div>
                    <div className="flex items-end gap-1.5 h-12">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm"
                          style={{
                            height: `${h}%`,
                            background: i === 9
                              ? "linear-gradient(135deg, #6C63FF, #00D4FF)"
                              : i % 2 === 0
                              ? "rgba(108,99,255,0.4)"
                              : "rgba(0,212,255,0.3)",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-2">
                    {[
                      { label: "Web Development", value: 92, color: "#6C63FF" },
                      { label: "Cloud Solutions", value: 78, color: "#00D4FF" },
                      { label: "Cybersecurity", value: 85, color: "#00C48C" },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                            {item.label}
                          </span>
                          <span className="text-xs font-bold" style={{ color: item.color }}>
                            {item.value}%
                          </span>
                        </div>
                        <div
                          className="w-full rounded-full overflow-hidden"
                          style={{ height: "4px", background: "rgba(255,255,255,0.08)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.value}%`,
                              background: `linear-gradient(135deg, ${item.color}, #00D4FF)`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl glow-primary animate-glow-pulse" style={{ background: "var(--gradient-primary)", opacity: 0.2 }} />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full glow-accent" style={{ background: "hsl(var(--accent) / 0.15)" }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          tag="What We Do"
          title="Services That Drive Results"
          description="From concept to deployment, we cover every aspect of your technology needs with precision and expertise."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--gradient-primary)" }}>
                  <s.icon size={22} className="text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20 lg:py-28 border-t border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Why Us" title="Built for Performance" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item, i) => (
            <motion.div key={item.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard className="text-center" hover={false}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gradient-primary)" }}>
                  <item.icon size={24} className="text-primary-foreground" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">{item.stat}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Our Process" title="How We Work" description="A proven methodology that delivers results on time, every time." />
        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-border" />
          {process.map((step, i) => (
            <motion.div key={step.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center relative">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10 border-2 border-primary bg-background">
                <span className="text-sm font-bold text-primary">{i + 1}</span>
              </div>
              <step.icon size={20} className="mx-auto mb-2 text-accent" />
              <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Portfolio */}
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Portfolio" title="Recent Projects" description="A selection of projects that showcase our capabilities." />
        <div className="grid md:grid-cols-2 gap-6">
          {portfolio.map((p, i) => (
            <motion.div key={p.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard className="group cursor-pointer overflow-hidden">
                <div className="h-48 rounded-xl overflow-hidden mb-4">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                <h3 className="text-xl font-semibold text-foreground mt-1">{p.title}</h3>
              </GlassCard>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <GradientButton to="/portfolio" variant="secondary">
            View All Projects <ArrowRight size={16} />
          </GradientButton>
        </div>
      </div>
    </section>
    {/* Pricing */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading tag="Pricing" title="Transparent Pricing" description="Simple plans designed for every stage of your business growth." />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div key={plan.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GlassCard
                gradient={plan.highlighted}
                hover
                className={`flex flex-col h-full ${plan.highlighted ? "ring-1 ring-primary/30 scale-[1.02]" : ""}`}
              >
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check size={16} className="text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <GradientButton
                    to="/contact"
                    variant={plan.highlighted ? "primary" : "secondary"}
                    className="w-full justify-center"
                  >
                    Get Started
                  </GradientButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 lg:py-28 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(244_95%_69%/0.08),transparent_70%)]" />
      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Ready to <span className="gradient-text">Transform</span> Your Business?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
            Let's discuss how GURU I Services can accelerate your digital journey.
          </p>
          <div className="mt-8">
            <GradientButton to="/contact">
              Start Your Project <ArrowRight size={16} />
            </GradientButton>
          </div>
        </motion.div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Index;

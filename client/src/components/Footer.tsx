import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-1 text-xl font-bold tracking-tight">
            <span className="text-foreground">GURU</span>
            <span className="gradient-text font-black">I</span>
            <span className="text-muted-foreground text-sm font-medium ml-1">Services</span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
            Premium IT solutions for businesses that demand excellence. We build, scale, and maintain your digital infrastructure.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {["Home", "Services", "Portfolio", "Pricing", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-foreground mb-4">Services</h4>
          <ul className="space-y-2">
            {["Web Development", "Cloud Solutions", "Cybersecurity", "DevOps", "Mobile Apps", "IT Consulting"].map(
              (item) => (
                <li key={item}>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail size={14} className="text-primary shrink-0" />
              contact@guruiservices.com
            </li>
            <li className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone size={14} className="text-primary shrink-0" />
              +91 9412957996
            </li>
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
              Dehradun, Uttarakhand, India
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} GURU I Services. All rights reserved.
        </p>
        <div className="flex gap-6">
          <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
            Privacy Policy
          </span>
          <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
            Terms of Service
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

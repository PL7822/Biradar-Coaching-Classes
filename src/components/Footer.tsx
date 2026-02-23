import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">

              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                <img
                  src="/logo.png"
                  alt="BNW Classes Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <span className="font-heading font-bold block">BNW Classes</span>
                <span className="text-xs text-primary-foreground/60">Palam</span>
              </div>

            </div>

            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Expert coaching for 11th & 12th Science students in Biology, Physics, Chemistry & Mathematics.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Courses", "Results", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Phone className="w-4 h-4" />
                +91 9665618457
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4" />
                Palam, maharashra
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} BNW Biology, Physics, Chemistry & Mathematics Classes. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

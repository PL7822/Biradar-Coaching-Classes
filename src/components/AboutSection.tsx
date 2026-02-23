import { motion } from "framer-motion";
import { BookOpen, Users, Target, Award } from "lucide-react";

const highlights = [
  { icon: BookOpen, text: "Comprehensive study material & notes" },
  { icon: Users, text: "Small batch sizes for personal attention" },
  { icon: Target, text: "Regular tests & performance tracking" },
  { icon: Award, text: "Board & NEET focused methodology" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-6">
              Dedicated to Student Success Since 2009
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded by <strong className="text-foreground">Mr. Biradar</strong>, a passionate educator with over 15 years of teaching experience in Science, Biradar Classes has been a trusted name in Palam for quality coaching in Biology, Physics, Chemistry, and Mathematics.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our teaching methodology combines conceptual clarity with exam-oriented practice. We believe every student can excel with the right guidance, and our track record of producing Board exam toppers and NEET qualifiers speaks for itself.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.text}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                    <h.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <span className="text-sm text-foreground font-medium mt-2">{h.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-primary rounded-2xl p-8 md:p-10 text-primary-foreground">
              <h3 className="font-heading font-bold text-2xl mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                {[
                  "Experienced & qualified faculty",
                  "Proven track record of excellent results",
                  "Individual attention to every student",
                  "Regular parent-teacher interaction",
                  "Doubt-clearing sessions & extra classes",
                  "Affordable fee structure",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-primary-foreground/90">
                    <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
